/**
 * Sarasvati - Sindhu Darshan Yatra: the registration page's text. The organiser's wording rule is to
 * always say "expedition"; the page never names a vehicle or a way of travelling.
 *
 * Registration is free while the fee in the admin is 0: every line about a fee is then left out.
 */
const photo = (name: string, alt: string) => ({ src: `/img/expedition/${name}.webp`, alt });

const hero = photo("sindhu-darshan-yatra-hero", "Stupas and mountains in Ladakh on the Sarasvati - Sindhu Darshan Yatra route");

export const expedition = {
  path: "/sarasvati-sindhu-darshan-yatra",
  name: "Sarasvati - Sindhu Darshan Yatra, Leh-Ladakh",
  label: "The expedition · Gujarat to Ladakh",
  tagline: "A 21 day expedition from Gujarat to Ladakh. Limited people will be selected.",
  hero,
  /** The hero's slides, in order: people on the road to Ladakh. The same photos fill the photo strip. */
  slides: [
    hero,
    photo("expedition-team-lake", "An expedition team celebrating beside a mountain lake in Ladakh"),
    photo("expedition-mountain-road", "Three members of an expedition on a mountain road in the Himalaya"),
    photo("expedition-lake-road", "Two people on an expedition waving from a winding road beside a lake"),
    photo("expedition-winding-road", "An expedition group on a winding mountain road in the Himalaya"),
    photo("expedition-pangong-stop", "An expedition halt on the shore of Pangong lake in Ladakh"),
    photo("expedition-valley-road", "An expedition group on a road through a Himalayan valley"),
  ],
  /** Ladakh itself, for the photo strip and the quieter sections. */
  scenery: [
    photo("ladakh-pangong-lake", "Turquoise Pangong lake below bare mountains in Ladakh"),
    photo("ladakh-prayer-flags", "Prayer flags above the shore of Pangong lake in Ladakh"),
    photo("ladakh-snow-peaks", "Snow-capped peaks over a high-altitude lake in Ladakh"),
    photo("ladakh-lake-shore", "Clear water over a stony lake shore in Ladakh"),
    photo("ladakh-lake-reflection", "Mountains reflected in a still lake in Ladakh"),
  ],
  seo: {
    title: "Sarasvati - Sindhu Darshan Yatra, Leh-Ladakh | Registration | CNA Camp",
    description: (fee: number) =>
      `Register for the Sarasvati - Sindhu Darshan Yatra, a 21 day expedition from Gujarat to Leh-Ladakh.${fee ? ` Registration fee Rs ${fee}.` : ""} All details are given in a Zoom meeting for registered people.`,
    keywords: [
      "Sindhu Darshan Yatra Leh-Ladakh registration",
      "Leh Ladakh expedition from Gujarat",
      "Gujarat to Ladakh 21 days",
      "Sarasvati Sindhu Darshan Yatra",
      "Ladakh expedition registration",
      "CNA Camp Rajkot",
      "સિંધુ દર્શન યાત્રા",
      "સરસ્વતી સિંધુ દર્શન યાત્રા",
      "લેહ લદ્દાખ યાત્રા",
      "ગુજરાત થી લદ્દાખ",
    ],
  },
  organisers: {
    label: "Organised by",
    cnaLine: "Rajkot · organiser of the expedition",
    trustLine: "Rajkot · backing the expedition · Reg.",
  },
  about: {
    eyebrow: "The expedition",
    title: "From Gujarat to the land of the Sindhu",
    paragraphs: [
      "The Sarasvati - Sindhu Darshan Yatra is a 21 day expedition that starts in Gujarat and goes all the way to Leh-Ladakh, where the Sindhu river flows through the high Himalaya.",
      "It is organised by Climber Nature Adventure Club, Rajkot, which has run treks, camps and outdoor programmes for 28+ years, and it is backed by Saurashtra Education & Charitable Trust, Rajkot.",
      "The team is small and selected. The first step is simple: register here, then join one Zoom meeting where the organisers explain everything.",
    ],
  },
  reasons: {
    eyebrow: "Why register",
    title: "What makes this expedition different",
    lead: "Four things set the Sarasvati - Sindhu Darshan Yatra apart.",
    items: [
      ["21 days, Gujarat to Ladakh", "Three weeks with one team, from the plains of Gujarat to the high mountains of Ladakh."],
      ["A selected team", "Only a limited number of people are chosen, so the group stays small and committed."],
      ["28+ years of experience", "Organised by Climber Nature Adventure Club, Rajkot, which has taken people outdoors for 28+ years."],
      ["Backed by a registered trust", "Saurashtra Education & Charitable Trust, Rajkot, stands behind the expedition."],
    ] as [string, string][],
  },
  steps: [
    [
      "Register",
      (fee: number) =>
        fee ? `Fill the short form and pay the registration fee of Rs ${fee}.` : "Fill the short form. It takes about a minute.",
    ],
    ["Get the updates", () => "The meeting date and link come to your email. Please check this page often too."],
    [
      "Join the Zoom meeting",
      () => "The date and time will be announced soon. All information about the expedition is given in this meeting.",
    ],
    ["Selection", () => "A limited number of people are selected for the expedition."],
  ] as [string, (fee: number) => string][],
  meetingBand: {
    eyebrow: "One meeting, every detail",
    title: "The Zoom meeting",
    text: "All information about the expedition is given in one Zoom meeting, only for registered people. Its date and time will be announced soon.",
    points: [
      "The plan of the expedition",
      "The dates and the other details",
      "How people are selected",
      "What to do next if you want to join",
    ],
    when: "Date and time: to be announced soon",
    updates: "You will receive the meeting details by email. Please check this page often.",
  },
  numbers: [
    ["21", "days on the expedition"],
    ["28+", "years of Climber Nature Adventure Club"],
    ["1", "Zoom meeting with every detail"],
  ] as [string, string][],
  gallery: { eyebrow: "Ladakh", title: "Where the expedition goes", hint: "Tap a photo to see it larger." },
  pleaseRead: (fee: number) => [
    "Only for people from Gujarat.",
    "The Zoom meeting is only for those who definitely want to join the expedition.",
    "Registration does not mean selection. A limited number of people will be selected.",
    ...(fee ? [`The registration fee of Rs ${fee} is compulsory.`] : []),
  ],
  form: {
    title: "Register for the Zoom meeting",
    lead: "It takes about 1 minute. Keep your WhatsApp number and email ready.",
    agree: (fee: number) =>
      fee
        ? `I am from Gujarat. I understand that Rs ${fee} is a registration fee, that details are shared only in the Zoom meeting, and that registration does not mean selection.`
        : "I am from Gujarat. I understand that details are shared only in the Zoom meeting, and that registration does not mean selection.",
    privacy: "We use your details only for this expedition. We do not share or sell them.",
    genders: [
      ["female", "Female"],
      ["male", "Male"],
    ] as [string, string][],
  },
  faqs: (fee: number) => [
    {
      question: "What is the Sarasvati - Sindhu Darshan Yatra?",
      answer:
        "A 21 day expedition from Gujarat to Leh-Ladakh, organised by Climber Nature Adventure Club, Rajkot, backed by Saurashtra Education & Charitable Trust, Rajkot.",
    },
    {
      question: "How do I get the details?",
      answer:
        "All information is given only in one Zoom meeting, which is only for registered people. Its date and time will be announced soon. You will receive the meeting details by email, and this page will be updated, so please check it often.",
    },
    ...(fee
      ? [
          {
            question: "What is the registration fee?",
            answer: `Rs ${fee} per person. It is compulsory. Without it you will not get the Zoom meeting link.`,
          },
          {
            question: `Is Rs ${fee} the cost of the expedition?`,
            answer: `No. Rs ${fee} is only the registration fee for the Zoom meeting and the selection process. The expedition dates and cost are shared in the meeting.`,
          },
        ]
      : []),
    {
      question: "How will I get the Zoom link?",
      answer: fee
        ? "By email and on WhatsApp, on the details you give in the form, after your payment is done and the meeting is announced."
        : "By email and on WhatsApp, on the details you give in the form, once the meeting is announced.",
    },
    {
      question: "Who can register?",
      answer: "People from Gujarat only. A limited number of people will be selected for the expedition.",
    },
    {
      question: "Does registration mean I am selected?",
      answer: "No. Registration gets you into the Zoom meeting. Selection for the expedition comes after it.",
    },
  ],
};

/** Used until the dates are saved in the admin (Sindhu Darshan Yatra → Settings). A fee of 0 means registration is free. */
export const expeditionDefaults = {
  opensAt: "2026-11-29T12:36:00.000Z",
  closesAt: "2026-12-26T09:48:00.000Z",
  fee: 0,
  minAge: 18,
};
