import { Injectable, Logger } from '@nestjs/common';
import nodemailer, { type Transporter } from 'nodemailer';
import { config } from '../../config.js';

/** Graph API version for the WhatsApp Cloud API; Meta supports each version for about two years. */
const GRAPH_VERSION = 'v23.0';

/** Every template exists in English; other languages are optional copies. */
const DEFAULT_LANGUAGE = 'en';

/**
 * A copy in another language is either the same template with that language added, or a template
 * of its own named with the language at the end (olympiad_registration_confirmed_gujarati).
 */
const LANGUAGE_SUFFIX: Record<string, string> = { gu: 'gujarati' };

/** Meta's codes for "the values sent do not fit this template", e.g. a value for a button whose link is fixed. */
const VALUES_DO_NOT_FIT = new Set([131008, 132000, 132012, 132018]);

export type SendStatus = 'sent' | 'failed' | 'skipped';
export interface SendResult {
  status: SendStatus;
  providerId?: string;
  error?: string;
  /** Meta's error code for a failed WhatsApp message. */
  code?: number;
}

export interface TemplateMessage {
  /** E.164, e.g. +919825012345. */
  to: string;
  /** Approved template name (see OLYMPIAD-SETUP.md). */
  template: string;
  /** Body variables {{1}}, {{2}} … in order. */
  params: string[];
  /** Variable of a dynamic URL button, e.g. a token. */
  buttonParam?: string;
  /** The template's language in Meta: "en" or "gu". A Gujarati copy that is not approved yet falls back to English. */
  language?: string;
}

export interface EmailMessage {
  to: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
}

/**
 * WhatsApp (Meta Cloud API) and email (SMTP). Until a channel is configured its messages are logged
 * and reported as "skipped", so forms and flows keep working while accounts are being approved.
 */
@Injectable()
export class MessagingService {
  private readonly log = new Logger('Messaging');
  private transport: Transporter | null = null;

  get whatsappReady() {
    return Boolean(config.whatsapp.token && config.whatsapp.phoneNumberId);
  }

  async whatsapp(message: TemplateMessage): Promise<SendResult> {
    if (!this.whatsappReady) {
      this.log.log(
        `WhatsApp not configured, skipped ${message.template} to ${message.to.slice(0, 6)}…`,
      );
      return { status: 'skipped' };
    }
    const language = message.language ?? DEFAULT_LANGUAGE;
    const suffix = LANGUAGE_SUFFIX[language];
    // The copy in the person's language first; the English template is the last resort.
    const tries: [string, string][] =
      language === DEFAULT_LANGUAGE
        ? [[message.template, language]]
        : [
            ...(suffix
              ? [
                  [`${message.template}_${suffix}`, language] as [
                    string,
                    string,
                  ],
                ]
              : []),
            [message.template, language],
            [message.template, DEFAULT_LANGUAGE],
          ];
    let result: SendResult = { status: 'failed' };
    for (const [template, code] of tries) {
      result = await this.sendFitting({ ...message, template }, code);
      if (result.status !== 'failed') return result;
      if (tries.length > 1)
        this.log.warn(`${template} (${code}) failed: ${result.error}`);
    }
    return result;
  }

  /**
   * Sends the template; when Meta says the values do not fit and a button value was sent, sends it
   * once more without that value, for a template whose button has a fixed link.
   */
  private async sendFitting(
    message: TemplateMessage,
    language: string,
  ): Promise<SendResult> {
    const first = await this.sendTemplate(message, language);
    if (
      first.status !== 'failed' ||
      !message.buttonParam ||
      !VALUES_DO_NOT_FIT.has(first.code ?? 0)
    )
      return first;
    return this.sendTemplate({ ...message, buttonParam: undefined }, language);
  }

  private async sendTemplate(
    { to, template, params, buttonParam }: TemplateMessage,
    language: string,
  ): Promise<SendResult> {
    const components: Record<string, unknown>[] = [];
    if (params.length)
      components.push({
        type: 'body',
        parameters: params.map((text) => ({ type: 'text', text })),
      });
    if (buttonParam) {
      components.push({
        type: 'button',
        sub_type: 'url',
        index: '0',
        parameters: [{ type: 'text', text: buttonParam }],
      });
    }
    try {
      const res = await fetch(
        `https://graph.facebook.com/${GRAPH_VERSION}/${config.whatsapp.phoneNumberId}/messages`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${config.whatsapp.token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            messaging_product: 'whatsapp',
            to: to.replace(/^\+/, ''),
            type: 'template',
            template: {
              name: template,
              language: { code: language },
              components,
            },
          }),
          signal: AbortSignal.timeout(10_000),
        },
      );
      const data = (await res.json()) as {
        messages?: { id: string }[];
        error?: {
          message?: string;
          code?: number;
          error_data?: { details?: string };
        };
      };
      if (!res.ok || !data.messages?.[0])
        return {
          status: 'failed',
          error:
            [data.error?.message, data.error?.error_data?.details]
              .filter(Boolean)
              .join(': ') || `HTTP ${res.status}`,
          ...(data.error?.code ? { code: data.error.code } : {}),
        };
      return { status: 'sent', providerId: data.messages[0].id };
    } catch (err) {
      return {
        status: 'failed',
        error: err instanceof Error ? err.message : String(err),
      };
    }
  }

  async email(message: EmailMessage): Promise<SendResult> {
    const smtp = config.smtp;
    if (!smtp) {
      this.log.log(
        `SMTP not configured, skipped "${message.subject}" to ${message.to}`,
      );
      return { status: 'skipped' };
    }
    this.transport ??= nodemailer.createTransport({
      host: smtp.host,
      port: smtp.port,
      secure: smtp.port === 465,
      auth: { user: smtp.user, pass: smtp.pass },
    });
    try {
      const info = await this.transport.sendMail({
        from: { name: smtp.fromName, address: smtp.from },
        ...message,
      });
      return { status: 'sent', providerId: info.messageId };
    } catch (err) {
      return {
        status: 'failed',
        error: err instanceof Error ? err.message : String(err),
      };
    }
  }
}
