import type { Metadata } from "next";
import Image from "next/image";
import { ExpeditionForm } from "@/components/expedition/ExpeditionForm";
import { ExpeditionSteps } from "@/components/expedition/ExpeditionSteps";
import { HeroSlides } from "@/components/expedition/HeroSlides";
import { Lightbox } from "@/components/media/Lightbox";
import { ShowAfterScroll } from "@/components/olympiad/ShowAfterScroll";
import { JsonLd } from "@/components/seo/JsonLd";
import { CountUp } from "@/components/ui/CountUp";
import { FaqList } from "@/components/ui/FaqList";
import {
  ArrowDown,
  ArrowRight,
  CalendarBlank,
  Check,
  Clock,
  Envelope,
  FileText,
  MapPin,
  Mountains,
  SealCheck,
  ShieldCheck,
  Trophy,
  UsersThree,
} from "@/components/ui/icons";
import { expedition } from "@/content/expedition";
import { site } from "@/content/site";
import { getExpeditionState } from "@/lib/expedition";

// The badge and the form follow the server's clock, so the page is never served from a stale copy.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { fee } = await getExpeditionState();
  const description = expedition.seo.description(fee);
  return {
    title: { absolute: expedition.seo.title },
    description,
    keywords: expedition.seo.keywords,
    alternates: { canonical: expedition.path },
    openGraph: {
      title: expedition.seo.title,
      description,
      url: expedition.path,
      images: [{ url: expedition.hero.src, width: 1440, height: 960, alt: expedition.hero.alt }],
    },
    twitter: { card: "summary_large_image", title: expedition.seo.title, description, images: [expedition.hero.src] },
  };
}

const reasonIcons = [Mountains, UsersThree, Trophy, ShieldCheck];
/** One photo per reason, in the same order. */
const reasonPhotos = [expedition.slides[2], expedition.slides[1], expedition.slides[5], expedition.scenery[0]];

const section = "py-[clamp(56px,8vw,96px)]";

export default async function ExpeditionPage() {
  const state = await getExpeditionState();
  const { fee } = state;
  const open = state.phase !== "closed";
  const payee = `${site.trust.name}, Rajkot`;
  const faqs = expedition.faqs(fee);
  const badge = state.phase === "before" ? "Registration opens soon" : state.phase === "open" ? "Registration open" : "Registration closed";
  const register = fee ? `Register now · Rs ${fee}` : "Register now";
  const facts = [
    { Icon: Mountains, label: "Expedition", value: "21 days, Gujarat to Ladakh" },
    fee
      ? { Icon: FileText, label: "Registration fee", value: `Rs ${fee} (compulsory)` }
      : { Icon: MapPin, label: "Open to", value: "People from Gujarat only" },
    { Icon: CalendarBlank, label: "Dates", value: "To be announced soon" },
    { Icon: Envelope, label: "All details", value: "Given in the Zoom meeting" },
  ];
  const organisers = [
    { logo: "/img/logo.png", name: site.legalName, line: expedition.organisers.cnaLine },
    { logo: site.trust.logo, name: site.trust.name, line: `${expedition.organisers.trustLine} ${site.trust.registration}` },
  ];
  const [aboutMain, aboutSide, aboutSmall] = [expedition.slides[1], expedition.slides[4], expedition.scenery[1]];
  // The strip mixes the people with the places, so no two neighbours look alike.
  const strip = expedition.slides.flatMap((slide, i) => (expedition.scenery[i] ? [slide, expedition.scenery[i]] : [slide]));

  return (
    <>
      <section className="relative isolate overflow-hidden bg-dark text-light">
        <HeroSlides slides={expedition.slides} />
        <div className="wrap pt-[clamp(48px,9vw,128px)] pb-32 sm:pb-[clamp(112px,11vw,152px)]">
          <p className="exp-rise font-display text-[14px] font-bold tracking-[0.14em] text-secondary uppercase">{expedition.label}</p>
          <h1 className="exp-rise mt-3 max-w-[18ch] text-[38px] leading-[1.05] [animation-delay:90ms] md:text-[64px]">{expedition.name}</h1>
          <p className="exp-rise mt-4 max-w-[52ch] text-[18px] text-light/90 [animation-delay:180ms] md:text-[20px]">
            {expedition.tagline}
          </p>
          <div className="exp-rise mt-7 flex flex-wrap items-center gap-3.5 [animation-delay:270ms]">
            {open && (
              <a href="#register" className="btn btn-primary exp-glow">
                {register} <ArrowRight />
              </a>
            )}
            <span className="inline-flex items-center gap-2 rounded-full bg-light/12 px-4 py-2 font-display text-[13.5px] font-bold ring-1 ring-light/20 backdrop-blur-sm sm:text-[14.5px]">
              {state.phase === "open" && <span className="exp-dot h-2 w-2 rounded-full bg-success" aria-hidden="true" />}
              {badge}
            </span>
          </div>
          <a
            href="#about"
            className="exp-rise mt-9 hidden items-center gap-2 text-[14px] font-semibold text-light/80 [animation-delay:360ms] hover:text-light sm:inline-flex"
          >
            <span className="exp-bob grid h-8 w-8 place-items-center rounded-full ring-1 ring-light/40">
              <ArrowDown />
            </span>
            See what the expedition is
          </a>
        </div>
      </section>

      <div className="wrap">
        <div className="relative z-10 -mt-12 grid items-center gap-4 rounded-card border border-t-4 border-line border-t-secondary bg-light px-6 py-5 shadow-float lg:grid-cols-[auto_1fr_1.15fr] lg:gap-12 lg:px-8">
          <p className="font-display text-[15px] font-bold text-primary">{expedition.organisers.label}</p>
          {organisers.map((org, i) => (
            <div
              key={org.name}
              className={`flex min-w-0 items-center gap-3.5 ${i ? "border-line max-lg:border-t max-lg:pt-4 lg:border-l lg:pl-12" : ""}`}
            >
              <Image
                src={org.logo}
                alt={`${org.name} logo`}
                width={56}
                height={56}
                className="h-14 w-14 shrink-0 rounded-full object-contain"
              />
              <div className="min-w-0">
                <p className="font-display leading-tight font-bold">{org.name}</p>
                <p className="text-[14px] text-muted">{org.line}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <section className="py-[clamp(32px,5vw,56px)]" aria-label="Key facts">
        <dl className="wrap grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
          {facts.map(({ Icon, label, value }) => (
            <div
              key={label}
              className="group relative flex items-center gap-4 overflow-hidden rounded-card border border-line bg-light p-4 transition duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-float sm:p-5"
            >
              <span className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-primary transition-transform duration-300 group-hover:scale-y-100" />
              <span className="grid h-13 w-13 shrink-0 place-items-center rounded-card bg-primary text-[26px] text-light shadow-card transition duration-300 group-hover:scale-110 group-hover:-rotate-6">
                <Icon />
              </span>
              <div className="min-w-0">
                <dt className="font-display text-[12.5px] font-bold tracking-[0.1em] text-primary uppercase">{label}</dt>
                <dd className="mt-0.5 font-display text-[16.5px] leading-snug font-extrabold">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </section>

      <section id="about" className={`scroll-mt-24 bg-soft ${section}`}>
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="reveal relative mx-auto w-full max-w-[560px] pb-10">
            <span className="absolute -top-4 -left-4 h-24 w-24 rounded-card bg-secondary/70" aria-hidden="true" />
            <div className="group relative aspect-[4/3] overflow-hidden rounded-card shadow-float">
              <Image
                src={aboutMain.src}
                alt={aboutMain.alt}
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <div className="exp-float absolute -right-2 bottom-0 aspect-[4/3] w-[46%] overflow-hidden rounded-card border-4 border-light shadow-float sm:-right-5">
              <Image src={aboutSide.src} alt={aboutSide.alt} fill sizes="260px" className="object-cover" />
            </div>
            <div className="exp-float absolute bottom-4 -left-2 hidden aspect-square w-[26%] overflow-hidden rounded-card border-4 border-light shadow-float [animation-delay:1.2s] sm:-left-5 sm:block">
              <Image src={aboutSmall.src} alt={aboutSmall.alt} fill sizes="150px" className="object-cover" />
            </div>
          </div>
          <div className="reveal">
            <p className="eyebrow">{expedition.about.eyebrow}</p>
            <h2 className="h-section mt-1.5">{expedition.about.title}</h2>
            {expedition.about.paragraphs.map((p) => (
              <p key={p} className="mt-4 text-[17px] leading-relaxed text-muted">
                {p}
              </p>
            ))}
            {open && (
              <a href="#register" className="btn btn-primary mt-7">
                {register} <ArrowRight />
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="bg-primary py-[clamp(36px,5vw,56px)] text-light" aria-label="The expedition in numbers">
        <dl className="wrap grid gap-8 text-center sm:grid-cols-3">
          {expedition.numbers.map(([value, label]) => (
            <div key={label} className="reveal">
              <dd className="font-display text-[56px] leading-none font-extrabold md:text-[72px]">
                <CountUp value={value} />
              </dd>
              <dt className="mt-2 font-display text-[15px] font-bold tracking-[0.06em] text-light/90 uppercase">{label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className={section}>
        <div className="wrap">
          <div className="mx-auto max-w-[640px] text-center">
            <p className="eyebrow">{expedition.reasons.eyebrow}</p>
            <h2 className="h-section mt-1.5">{expedition.reasons.title}</h2>
            <p className="mt-3 text-[17px] text-muted">{expedition.reasons.lead}</p>
          </div>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {expedition.reasons.items.map(([title, text], i) => {
              const Icon = reasonIcons[i];
              const picture = reasonPhotos[i];
              return (
                <li
                  key={title}
                  className="reveal group flex flex-col overflow-hidden rounded-card border border-line bg-light shadow-card transition duration-300 hover:-translate-y-2 hover:shadow-float"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={picture.src}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-110"
                    />
                    <span className="absolute inset-0 bg-linear-to-t from-dark/70 via-dark/10 to-transparent" />
                    <span className="absolute top-3 right-4 font-display text-[40px] leading-none font-extrabold text-light/90">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="relative flex-1 px-5 pt-10 pb-6">
                    <span className="absolute -top-7 left-5 grid h-14 w-14 place-items-center rounded-card bg-primary text-[30px] text-light shadow-float ring-4 ring-light transition duration-300 group-hover:-rotate-6 group-hover:bg-dark">
                      <Icon />
                    </span>
                    <h3 className="font-display text-[19px] leading-snug font-extrabold">{title}</h3>
                    <p className="mt-2 text-[15.5px] text-muted">{text}</p>
                    <span className="mt-4 block h-1 w-10 rounded-full bg-secondary transition-all duration-300 group-hover:w-24" />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className={`relative isolate overflow-hidden bg-dark text-light ${section}`}>
        <Image src={expedition.slides[2].src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-25" />
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_minmax(0,460px)] lg:gap-16">
          <div className="reveal">
            <p className="font-display text-[14px] font-bold tracking-[0.12em] text-secondary uppercase">
              {expedition.meetingBand.eyebrow}
            </p>
            <h2 className="h-section mt-1.5">{expedition.meetingBand.title}</h2>
            <p className="mt-3 max-w-[52ch] text-[17px] text-light/85">{expedition.meetingBand.text}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {expedition.meetingBand.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 rounded-card bg-light/6 px-4 py-3 text-[16px] ring-1 ring-light/10 transition duration-300 hover:bg-light/12"
                >
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-secondary text-[14px] text-dark">
                    <Check />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal rounded-card bg-light/8 p-7 ring-1 ring-light/15 backdrop-blur-sm">
            <span className="exp-pulse grid h-16 w-16 place-items-center rounded-full bg-secondary text-[32px] text-dark">
              <Clock />
            </span>
            <p className="mt-5 font-display text-[22px] leading-snug font-extrabold">{expedition.meetingBand.when}</p>
            <p className="mt-3 flex items-start gap-2.5 text-[16px] text-light/90">
              <Envelope className="mt-0.5 shrink-0 text-[22px] text-secondary" /> {expedition.meetingBand.updates}
            </p>
          </div>
        </div>
      </section>

      <section className={section}>
        <div className="wrap grid items-start gap-10 lg:grid-cols-[1fr_minmax(0,500px)] lg:gap-14">
          <div>
            <p className="eyebrow">How it works</p>
            <h2 className="h-section mt-1.5">Four steps to the expedition</h2>
            <ExpeditionSteps steps={expedition.steps.map(([title, text]) => ({ title, text: text(fee) }))} />

            <div className="reveal mt-10 rounded-card border-[1.5px] border-primary bg-primary-soft p-6">
              <h2 className="flex items-center gap-2.5 font-display text-[19px] font-extrabold">
                <SealCheck className="shrink-0 text-[24px] text-primary" /> Please read before you register
              </h2>
              <ul className="mt-4 grid gap-2.5 text-[15.5px]">
                {expedition.pleaseRead(fee).map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary text-[12px] text-light">
                      <Check />
                    </span>
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div id="register" className="scroll-mt-28 lg:sticky lg:top-28">
            <ExpeditionForm state={state} payee={payee} />
          </div>
        </div>
      </section>

      <section className={`overflow-hidden bg-soft ${section}`} aria-labelledby="exp-gallery-title">
        <div className="wrap">
          <p className="eyebrow">{expedition.gallery.eyebrow}</p>
          <h2 id="exp-gallery-title" className="h-section mt-1.5">
            {expedition.gallery.title}
          </h2>
          <p className="mt-2 text-[15.5px] text-muted">{expedition.gallery.hint}</p>
        </div>
        <Lightbox>
          <div className="exp-strip mt-8">
            <div className="gal exp-strip-track">
              {[...strip, ...strip].map((slide, i) => (
                <button
                  key={`${slide.src}-${i}`}
                  type="button"
                  data-full={i < strip.length ? slide.src : undefined}
                  data-caption={i < strip.length ? slide.alt : undefined}
                  tabIndex={i >= strip.length ? -1 : undefined}
                  aria-hidden={i >= strip.length}
                  aria-label={`Open photo: ${slide.alt}`}
                  className="group relative aspect-[4/3] w-[280px] shrink-0 overflow-hidden rounded-card shadow-card sm:w-[380px]"
                >
                  <Image
                    src={slide.src}
                    alt={i < strip.length ? slide.alt : ""}
                    fill
                    sizes="380px"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <span className="absolute inset-0 bg-dark/0 transition duration-300 group-hover:bg-dark/25" />
                </button>
              ))}
            </div>
          </div>
        </Lightbox>
      </section>

      <section className={section}>
        <div className="wrap max-w-[860px]">
          <p className="eyebrow">Questions</p>
          <h2 className="h-section mt-1.5">Frequently asked questions</h2>
          <FaqList faqs={faqs} className="mt-7" />
        </div>
      </section>

      {open && (
        <section className="wrap pb-[clamp(56px,8vw,96px)]">
          <div className="reveal relative isolate flex flex-col items-start gap-5 overflow-hidden rounded-card bg-primary p-7 text-light sm:p-10 md:flex-row md:items-center md:justify-between">
            <Image
              src={expedition.slides[3].src}
              alt=""
              fill
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="-z-10 object-cover opacity-20"
            />
            <div>
              <h2 className="h-sub">Ready for the expedition?</h2>
              <p className="mt-2 max-w-[52ch] text-light/90">
                Register now. The Zoom meeting date will be announced soon, and a limited number of people will be selected.
              </p>
            </div>
            <a href="#register" className="btn shrink-0 bg-light text-dark hover:bg-secondary">
              {register} <ArrowRight />
            </a>
          </div>
        </section>
      )}

      {open && (
        <ShowAfterScroll label="Register" className="fixed inset-x-3 bottom-3 z-40 sm:inset-x-auto sm:right-6 sm:bottom-6 lg:hidden">
          <a href="#register" className="btn btn-primary w-full shadow-float sm:w-auto">
            {register} <ArrowRight />
          </a>
        </ShowAfterScroll>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
        }}
      />
    </>
  );
}
