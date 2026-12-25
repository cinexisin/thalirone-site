// Thalir Innovations — thalirone.com
// Everything a visitor reads lives here. To add a business category, append one
// object to CATEGORIES (copy an existing one) and run `node build.mjs`.
// Every claim must pass ~/ThalirInnovations/docs/CLAIMS_RULEBOOK.md.

// Verified by Claude Code 2026-09-30: the API is EKANI's payment-validation
// backend (deployed, production credentials in its server env), and the only
// checkout origin is the one PhonePe's production Create Payment API actually
// returned. Never put merchant credentials or access codes in this file.
// Set `enabled` back to false once the validation payment is verified.
export const PAYMENT = {
  // Off since 5 Oct 2026: PhonePe's ₹1,000 gateway validation is complete
  // (THALIRVAL-20261005-39MFTENE2R, txn OM2610051052475645588629W) and the
  // backend no longer creates orders (PAYMENT_VALIDATION_CREATE_ENABLED=false).
  enabled: false,
  apiBase: "https://api.ekanicrm.com/v1/public/payment-validation",
  checkoutOrigins: ["https://mercury-t2.phonepe.com"],
  amountPaise: 100000,
  currency: "INR",
  merchant: "THALIR INNOVATIONS",
  copy: {
    eyebrow: "Payment verification",
    title: "One payment. Clearly confirmed.",
    description: "A restricted, one-time payment verification for THALIR INNOVATIONS.",
    intro: "A dedicated checkout for the agreed payment gateway verification. Review the details before continuing.",
    amountLabel: "Total payment",
    amountDisplay: "₹1,000",
    currencyLabel: "INR · one-time payment",
    purposeLabel: "Payment purpose",
    purpose: "PhonePe gateway verification",
    purposeNote: "This is a real payment for gateway verification. It does not purchase a service, start a subscription or activate software.",
    merchantLabel: "Paid to",
    contactLabel: "Business contact",
    contactName: "Jawahar E",
    steps: [
      ["Review", "Confirm the purpose, seller and ₹1,000 total."],
      ["Pay", "Complete your payment on PhonePe’s checkout."],
      ["Verify", "Return here to check the confirmed payment record."],
    ],
    consent: "I understand that this is a real, one-time ₹1,000 payment for gateway verification.",
    payLabel: "Continue to pay ₹1,000",
    refreshLabel: "Check payment status",
    forgetLabel: "Clear this payment session",
    privacyLabel: "Privacy",
    termsLabel: "Terms",
    refundsLabel: "Refund policy",
    contactLinkLabel: "Contact us about this payment",
    policiesLabel: "Payment policies and support",
    processLabel: "How this payment works",
    noscript: "JavaScript is required to verify and start this payment. No payment is taken by this page without it. You can still review the details and contact us.",
    disabledTitle: "This checkout is closed",
    disabledBody: "The one-time gateway verification payment has been completed, so this page no longer takes payments. Please don't pay anything here — contact us if you have a question about a payment.",
    readyTitle: "Ready for your confirmation",
    readyBody: "Your payment access has been verified. Confirm the details and continue when you are ready.",
    accessLabel: "Payment access code",
    accessHelp: "Enter the temporary code supplied for this verification. This is not your PhonePe password, API secret, PIN or OTP.",
    accessButton: "Verify payment access",
    accessTitle: "For the invited payer",
    accessBody: "Use your temporary payment access code to open this one-time verification.",
    accessErrorTitle: "Check your payment access",
    accessErrorBody: "The code is invalid, expired or unavailable. Contact us for the correct payment access code.",
    checkingTitle: "Checking with our payment server",
    checkingBody: "Please wait while we verify this payment session.",
    startingTitle: "Preparing your payment",
    startingBody: "Please wait. Do not open another payment while this request is being checked.",
    pendingTitle: "Payment is not confirmed yet",
    pendingBody: "If money has been debited, do not pay again. Check the status here or contact us with your payment reference.",
    completedTitle: "Payment confirmed",
    completedBody: "Our server has verified your ₹1,000 payment with PhonePe. Keep the references below for your records.",
    failedTitle: "Payment was not completed",
    failedBody: "Contact us before starting another payment. If money was debited, share the payment reference so we can check it.",
    expiredTitle: "This payment session has expired",
    expiredBody: "No new payment can be started with this access code. If money was debited, contact us before trying again.",
    unknownTitle: "We could not confirm the payment status",
    unknownBody: "Do not pay again if you have already attempted payment. Check the status again or contact us; a connection error does not mean a payment failed.",
    storageTitle: "Payment session could not be saved",
    storageBody: "Your browser must allow temporary storage for this tab so we can check the payment when you return. No payment has been started here.",
    consentErrorTitle: "Confirm the payment details",
    consentErrorBody: "Select the confirmation before continuing to the real ₹1,000 payment.",
    orderLabel: "Order reference",
    referenceLabel: "Transaction reference",
    privacyNote: "This page keeps a temporary payment access code in this browser tab to retrieve your payment status. Clearing the session removes this access from the tab; it does not cancel or refund a payment. Card details, UPI PINs and OTPs are entered only with the payment provider.",
  },
};

export const SITE = {
  name: "Thalir Innovations",
  domain: "thalirone.com",
  url: "https://thalirone.com",
  tagline: "Technology that grows with you.",
  city: "Bengaluru",
  // Where we take projects (owner, 24 Sep 2026). Based in Bengaluru.
  states: ["Karnataka", "Tamil Nadu", "Andhra Pradesh", "Telangana"],
  serviceArea: "Karnataka, Tamil Nadu, Andhra Pradesh and Telangana",
  whatsapp: "919513636646", // owner-selected public WhatsApp contact, aligned with Facebook and Instagram
  whatsappDisplay: "+91 95136 36646",
  phone: "+919513636646", // public calls and WhatsApp contact
  phoneDisplay: "+91 95136 36646",
  email: "info@thalirone.com", // owner, 9 Nov 2026: the working Microsoft 365 mailbox
  hours: "Mon–Fri 9:30 am – 6:30 pm · Sat 9:30 am – 2 pm",
  indexNowKey: "f04e9b12d1b3443596378761fff7280a", // public by design: served at /<key>.txt for IndexNow
  description:
    "Thalir Innovations designs smart homes, home cinemas, commercial audio, PA, acoustics and building automation across Karnataka, Tamil Nadu, Andhra Pradesh and Telangana, and builds EKANI, the WhatsApp-first CRM for Indian businesses.",
  social: [
    ["Instagram", "https://www.instagram.com/thalirone/"],
    ["Facebook", "https://www.facebook.com/thalironeofficial"],
    ["YouTube", "https://www.youtube.com/@thalirone"],
    ["Threads", "https://www.threads.com/@thalirone"],
    ["X", "https://x.com/thalir_one"],
  ],
};

export const CATEGORIES = [
  {
    slug: "smart-home-cinema",
    name: "Smart Home & Cinema",
    label: "For your home",
    illustration: "floorplan",
    card: {
      pitch:
        "KNX homes you control by chatting on WhatsApp: lights, AC, curtains, scenes, gate and camera alerts. Plus home cinemas calibrated for your room.",
      bullets: [
        "Control from WhatsApp in plain English",
        "Designed and programmed in ETS6",
        "Each person gets only the devices you allow",
        "Site survey first, written quote after",
      ],
    },
    composerHint: "e.g. 4-bedroom villa, new build, lights + AC + curtains",
    cta: {
      shortLabel: "Site survey",
      label: "Request a site survey",
      wa: "Hi Thalir Innovations! I'd like a smart home site survey.\nMy area: \nHome type (villa / apartment): \nWhat I'd like to automate: ",
    },
    page: {
      title:
        "Smart Home & Cinema in Karnataka, Tamil Nadu, Andhra Pradesh & Telangana",
      metaDescription:
        "KNX smart home design and programming across Karnataka, Tamil Nadu, Andhra Pradesh and Telangana: lighting, air-conditioning, curtains and scenes, plus home cinemas measured and calibrated with REW. Request a site survey.",
      eyebrow: "Smart Home & Cinema",
      h1: "A home that answers to you.",
      lede: "We design, install and program smart homes on KNX, and you run them by simply messaging your home on WhatsApp: lighting, air-conditioning, curtains, scenes, gate and cameras. And we build home cinemas that are measured and calibrated for the room they sit in.",
      usp: {
        eyebrow: "What makes us different",
        title: "Run your home from WhatsApp",
        lede: "No new app to learn. Message your home the way you'd message a person: \u201cliving room lights on\u201d, \u201cac cool 22\u201d, \u201con geyser for 30m\u201d. It replies to confirm, and alerts with camera photos come back to the same chat.",
        points: [
          "Works on WhatsApp, the app your family already uses",
          "Plain-English commands, plus quick numbered replies like \u201c2 on\u201d",
          "Each person can use only the rooms and devices you allow",
          "Runs on a controller inside your home, on Home Assistant",
        ],
        chatTitle: "Home",
        chatSub: "example chat",
        chatLabel:
          "Example WhatsApp chat: switching lights and AC, a geyser timer, a gate alert with camera photos",
        chat: [
          ["me", "living room lights on"],
          ["home", "\u2705 Living room: 3 lights on"],
          ["me", "ac cool 22"],
          ["home", "\u2744\ufe0f Bedroom AC: cool, 22\u00b0C"],
          ["me", "on geyser for 30m"],
          ["home", "\u23f1\ufe0f Geyser on. Turns off at 7:45 pm"],
          [
            "home",
            "\ud83d\udea8 Gate opened, 7:31 pm\n\ud83d\udcf7 4 camera photos",
          ],
          ["me", "which lights are on"],
          ["home", "\ud83d\udca1 On: Kitchen, Porch"],
        ],
        chatNote:
          "Example chat. Replies are shortened; what you see depends on your devices.",
        groupsTitle: "Everything you can do from a chat",
        groups: [
          [
            "Lights",
            [
              "On, off and dimming",
              "One light, a whole room or the entire house",
              "\u201cwhich lights are on\u201d in one message",
            ],
          ],
          [
            "Climate & fans",
            [
              "AC on or off, mode, temperature and fan speed",
              "Current temperature, where the AC reports it",
              "Fans on and off",
            ],
          ],
          [
            "Curtains, blinds & gates",
            [
              "Open, close and stop",
              "Set a position where the motor supports it",
              "Gate commands limited by person, time and live location",
            ],
          ],
          [
            "Scenes, timers & schedules",
            [
              "Run a scene such as Movie or Good night",
              "Timers: \u201con geyser for 30m\u201d, \u201coff porch at 9pm\u201d",
              "Pause or remove schedules; holiday mode plays the lights in the evening",
            ],
          ],
          [
            "Cameras & alerts",
            [
              "Ask for a camera photo any time",
              "Photo alerts when the gate opens or the doorbell rings",
              "Door, gate and motion alerts to the people you choose",
            ],
          ],
          [
            "People & access",
            [
              "Per device: allow, ask me first, only when at home, or block",
              "Allowed hours and days for each person",
              "Time-limited guest invite codes; staff \u201con leave\u201d mode",
            ],
          ],
          [
            "TV & music",
            [
              "Play, pause, volume and input on supported TVs, speakers and receivers",
            ],
          ],
          [
            "Reports & history",
            [
              "Today's activity and what changed",
              "A daily morning summary",
              "Undo the last change (admin)",
            ],
          ],
        ],
        footnote:
          "What each device can do depends on the equipment in your home, and we confirm it on the site survey. Commands are in English today; Tamil, Kannada and Hindi, free-form requests and voice notes are on the way.",
      },
      featuresTitle: "What we automate",
      features: [
        [
          "bulb",
          "Lighting",
          "On, off and dimming by room and floor, with scenes that set the whole house in one press.",
        ],
        [
          "snow",
          "Air-conditioning",
          "Mode, set-point and fan control, including VRV systems through KNX gateways.",
        ],
        [
          "curtain",
          "Curtains & blinds",
          "Open, close and stop, and exact position where the motor supports it.",
        ],
        [
          "spark",
          "Scenes & schedules",
          "Welcome, Away, Bedtime and Movie, plus timed routines for lights, AC and curtains.",
        ],
        [
          "globe",
          "Phone & remote access",
          "Check and control your home when you're away, over a secure connection.",
        ],
        [
          "gate",
          "Gates, doors & cameras",
          "Brought into the same system where the hardware allows. We confirm what's possible on the site survey.",
        ],
      ],
      spotlight: {
        eyebrow: "Why KNX",
        title: "Built on the open standard for buildings",
        body: [
          "KNX is a worldwide standard for building control. Keypads, dimmers, actuators and sensors from many manufacturers share one bus, so your home isn't locked to a single brand.",
          "Switches, scenes and schedules run locally on that bus and don't depend on the internet. Remote access and phone control do need a connection, and we tell you exactly which is which.",
        ],
      },
      cinema: {
        eyebrow: "Home cinema",
        title: "Measured, not guessed",
        body: "A great room is designed before it's bought. We plan the seating and speaker layout, including Dolby Atmos height channels, then install and measure the finished room with a calibrated microphone and REW. Speaker levels, distances and crossovers are set from those measurements, not by ear.",
        points: [
          "Room and seating plan",
          "Speaker layout, including Atmos",
          "Supply and installation",
          "REW measurement and calibration",
        ],
        link: [
          "/cinema-revival/",
          "Already have a theatre? See Cinema Revival",
        ],
      },
      process: [
        [
          "Site survey",
          "We visit, understand how your family lives and check the wiring and rooms.",
        ],
        [
          "Written quote",
          "Scope, devices and timeline in writing before any work starts.",
        ],
        [
          "Installation & programming",
          "We install and program every keypad, scene and schedule.",
        ],
        [
          "Handover",
          "We walk your family through the system and support you after handover.",
        ],
      ],
      brands: {
        title: "Brands used in our projects",
        groups: [
          [
            "KNX",
            [
              "ABB",
              "Theben",
              "Zennio",
              "MDT",
              "Intesis",
              "Ekinex",
              "EAE",
              "Blumotix",
              "SATION",
              "INSTA",
            ],
          ],
          [
            "Audio & video",
            ["Denon", "Klipsch", "Jamo", "Epson", "Pure Acoustics"],
          ],
        ],
      },
      faq: [
        [
          "Do you work on existing homes, or only new builds?",
          "Both. KNX is easiest to plan during construction or a renovation. For a finished home, we check the wiring on the site survey and tell you honestly what's practical.",
        ],
        [
          "Which areas do you serve?",
          "Karnataka, Tamil Nadu, Andhra Pradesh and Telangana. We're based in Bengaluru; for sites outside Bengaluru, any travel charges are agreed with you before the visit.",
        ],
        [
          "How much does a smart home cost?",
          "It depends on the number of rooms, the devices and the brands you choose. After the site survey you get a written quote with every item listed.",
        ],
        [
          "Can I control it from my phone?",
          "Yes, by simply messaging your home on WhatsApp, alongside the wall keypads. Chat control needs the internet; everyday switching from the keypads runs locally on KNX.",
        ],
        [
          "Do I need to install a new app?",
          "No. You use WhatsApp, which your family already has. The system replies to each command and sends alerts to the same chat.",
        ],
        [
          "Can I stop family, staff or guests from using certain things?",
          "Yes. You choose, device by device, what each person may use and at what hours. Anything you don't allow stays off-limits, and guests get time-limited invite codes.",
        ],
      ],
    },
  },
  {
    slug: "cinema-revival",
    name: "Cinema Revival",
    label: "For existing home theatres",
    illustration: "revival",
    card: {
      pitch:
        "Get more from the home theatre you already own: consultation, odour removal, acoustic corrections where needed, theatre enhancement and advanced calibration.",
      bullets: [
        "Consultation on your room and equipment",
        "Enhancement plan around your budget",
        "Advanced calibration scoped to your system",
        "Odour removal and room comfort",
        "Acoustic corrections where needed",
      ],
    },
    composerHint:
      "e.g. 12×16 ft theatre, unclear dialogue, echo or unwanted odours",
    cta: {
      shortLabel: "Revival consultation",
      label: "Book a revival consultation",
      wa: "Hi Thalir Innovations! I'd like a Home Cinema Revival consultation.\nMy location: \nWhat I want to improve (odours / acoustics / sound / picture / controls / room comfort): ",
    },
    page: {
      title:
        "Home Cinema Revival in Karnataka, Tamil Nadu, Andhra Pradesh & Telangana",
      metaDescription:
        "Home Cinema Revival across Karnataka, Tamil Nadu, Andhra Pradesh and Telangana: consultation, odour removal, acoustic corrections where needed, theatre enhancement and calibration. Book on WhatsApp.",
      eyebrow: "Home Cinema Revival",
      h1: "Rediscover your home theatre.",
      lede: "Revive the whole theatre: odour removal, acoustic corrections where needed, better sound and picture, and simpler controls. We assess your room and equipment, then agree the improvements that suit your setup and budget.",
      featuresTitle: "What Cinema Revival covers",
      features: [
        [
          "chat",
          "Consultation",
          "We review your room, your current equipment and how you watch, and focus on the changes that matter most to you.",
        ],
        [
          "spark",
          "Theatre enhancement",
          "Hard-to-follow dialogue, uneven bass, a disappointing picture or awkward controls: we plan improvements around your equipment and budget.",
        ],
        [
          "dial",
          "Advanced calibration",
          "Calibration scoped to your receiver or processor, your speakers and your display, and to how you like to watch.",
        ],
        [
          "air",
          "Odour removal & room comfort",
          "We help identify and address the causes of unwanted odours and eye irritation within the theatre room, with the work agreed after assessment.",
        ],
        [
          "plan",
          "Acoustic corrections",
          "We assess how sound behaves in the room and recommend acoustic corrections where needed. The treatment and work are scoped to your theatre.",
        ],
        [
          "remote",
          "Controls & automation",
          "Simpler everyday controls, with automation that works with the equipment you have.",
        ],
        [
          "plan",
          "New home theatres",
          "Planning a new room? Consultation, design and installation all start with a plan.",
        ],
      ],
      processTitle: "How a revival works",
      process: [
        [
          "Share your setup",
          "Send your location, room size, equipment and a few photos of the room on WhatsApp.",
        ],
        [
          "Consultation",
          "We discuss what you want to improve and what's practical for your room.",
        ],
        [
          "Scope & charges agreed",
          "We confirm the work, the charges and a visit date with you before anything is scheduled.",
        ],
        ["Visit & service", "Our team visits and carries out the agreed work."],
      ],
      faq: [
        [
          "Do you only work on theatres you installed?",
          "No. Cinema Revival is for any existing home theatre. Tell us what equipment you have and we'll discuss what's possible.",
        ],
        [
          "What does advanced calibration include?",
          "It's scoped to your system. Share your receiver or processor model, speaker setup and display, and we'll explain the calibration that suits it.",
        ],
        [
          "Can you help with smells and eye irritation?",
          "We look for causes within the theatre room itself and discuss the work needed to put them right. We don't diagnose health conditions; if irritation continues, please see a doctor.",
        ],
        [
          "Which areas do you cover?",
          "Karnataka, Tamil Nadu, Andhra Pradesh and Telangana. We're based in Bengaluru; for visits outside Bengaluru, travel charges depend on the location and are agreed with you before anything is scheduled.",
        ],
        [
          "How much does it cost?",
          "It depends on the room and the work involved. We agree the scope and charges with you before any visit is booked.",
        ],
      ],
    },
  },
  {
    // Commercial sectors and building automation confirmed by the owner, 25 Sep 2026.
    slug: "commercial-audio",
    name: "Commercial Spaces",
    label: "For organisations and institutions",
    illustration: "zones",
    card: {
      pitch:
        "Audio, PA systems, acoustics and building automation for corporate offices, hospitals, colleges, auditoriums and halls. Planned around the building and the people who use it.",
      bullets: [
        "Commercial audio and PA systems",
        "Acoustic consultation and treatment",
        "Building automation and everyday controls",
        "Design, supply, installation and handover",
      ],
    },
    composerHint:
      "e.g. college auditorium; location, hall dimensions, seating layout, audio and automation needs",
    cta: {
      shortLabel: "Commercial project",
      label: "Discuss a commercial project",
      wa: "Hi Thalir Innovations! I'd like to discuss a commercial project.\nOrganisation / type of space: \nLocation: \nProject stage (new build / renovation / existing space): \nWhat I need (audio / PA / acoustics / building automation): ",
    },
    page: {
      title: "Commercial Audio, PA, Acoustics & Building Automation",
      metaDescription:
        "Audio, PA, acoustics and building automation for corporate offices, hospitals, colleges, auditoriums and marriage halls across Karnataka, Tamil Nadu, Andhra Pradesh and Telangana.",
      eyebrow: "Commercial spaces",
      h1: "A considered system. For the whole space.",
      lede: "Audio, PA, acoustics and building automation for the places where people work, learn and come together. We plan around your building, its users and the way your team needs to operate it.",
      sectorsTitle: "Different spaces. Different requirements.",
      sectorsIntro: "Start with how the building is used. The system follows.",
      sectors: [
        ["Corporate offices", "Meeting rooms, workplaces and shared areas."],
        ["Hospitals", "Public areas, administration and shared spaces."],
        [
          "Colleges & campuses",
          "Classrooms, lecture halls and gathering spaces.",
        ],
        ["Auditoriums", "Speech, presentations and performances."],
        [
          "Marriage & event halls",
          "Ceremonies, speeches, music and everyday operation.",
        ],
        [
          "Hospitality & other spaces",
          "Hotels, restaurants, retail and places of worship.",
        ],
      ],
      featuresTitle: "One brief. A coordinated system.",
      features: [
        [
          "wave",
          "Acoustic consultation",
          "We assess echo, noise and how sound behaves in the room, and recommend treatment and a layout suited to its use.",
        ],
        [
          "plan",
          "Acoustic treatment",
          "Absorber and diffuser layouts planned for the room, then supplied and fitted.",
        ],
        [
          "speaker",
          "Commercial audio",
          "Music and sound systems planned by space and zone, with source and volume control for the way the building is used.",
        ],
        [
          "mic",
          "PA & speech",
          "Paging, announcements and live speech, with microphones and speaker layouts planned around your rooms and halls.",
        ],
        [
          "remote",
          "Building automation",
          "Automation and controls planned around the building's systems and daily operation. Equipment compatibility and the scope are confirmed during consultation.",
        ],
        [
          "dial",
          "On-site setup & handover",
          "We check levels, coverage, settings and agreed controls on site, then show your team how to use the system.",
        ],
      ],
      processTitle: "From the project brief to handover",
      process: [
        [
          "Share the brief",
          "Send your organisation, location, project stage, plans or dimensions, and the systems you need.",
        ],
        [
          "Site consultation",
          "We review the space, how it is used, the existing equipment and the requirements of your team.",
        ],
        [
          "Design & written quote",
          "The proposed layout, equipment, scope and charges are agreed in writing before work starts.",
        ],
        [
          "Installation & handover",
          "We supply, install and set up the agreed system, then demonstrate its operation to your team.",
        ],
      ],
      faq: [
        [
          "What kinds of spaces do you work on?",
          "Corporate offices, hospitals, colleges and campuses, auditoriums, marriage halls and other large halls, along with hospitality, retail and places of worship. We confirm the proposed system and its suitability during consultation.",
        ],
        [
          "Can audio and building automation be planned together?",
          "Yes. Tell us which audio, PA, acoustic and automation requirements belong to the project. We confirm the compatible equipment, controls and scope in the proposal.",
        ],
        [
          "Can you work with an existing building or system?",
          "We can review an existing space and its equipment, then explain what can be retained and what needs to change. The recommendation follows a consultation.",
        ],
        [
          "What should we share before a consultation?",
          "Your organisation and location, the type and size of the space, whether this is a new build or an upgrade, and your audio, acoustic and automation requirements. Plans, dimensions and equipment details help us understand the brief.",
        ],
        [
          "Which areas do you cover?",
          "Karnataka, Tamil Nadu, Andhra Pradesh and Telangana. We're based in Bengaluru; for sites outside Bengaluru, any travel charges are agreed before the visit.",
        ],
        [
          "How is the project priced?",
          "Pricing depends on the space, systems and agreed scope. We provide a written quote following consultation; no project is priced from a generic package.",
        ],
      ],
    },
  },
  {
    slug: "business-software",
    name: "Business Software",
    label: "For your business",
    illustration: "ekaniflow",
    card: {
      pitch:
        "EKANI, the WhatsApp-first CRM for Indian businesses: WhatsApp enquiries become leads, GST quotes, projects, service jobs and invoices.",
      bullets: [
        "Shared WhatsApp inbox, leads created automatically",
        "GST quotes and invoices with UPI QR",
        "Projects, service & AMC, inventory, finance",
        "Pay only for the modules you use",
      ],
    },
    composerHint: "e.g. interior firm, 6 people, leads come on WhatsApp",
    cta: {
      shortLabel: "EKANI demo",
      label: "Get an EKANI demo",
      wa: "Hi Thalir Innovations! I'd like a demo of EKANI CRM.\nMy business: \nTeam size: ",
    },
    page: {
      title: "EKANI — WhatsApp-first CRM for Indian businesses",
      metaDescription:
        "EKANI is a WhatsApp-first CRM for Indian SMBs: shared WhatsApp inbox, leads, GST quotes and invoices, projects, service and AMC. Modules from ₹199/month. Get a demo on WhatsApp.",
      eyebrow: "Business Software · EKANI",
      h1: "Run your business from WhatsApp.",
      lede: "Your customers already message you on WhatsApp. EKANI turns every enquiry into a lead, then a GST quote, a project or service job, an invoice and a recorded payment, all in one workspace your whole team shares.",
      productUrl: "https://ekanicrm.com",
      pricingUrl: "https://ekanicrm.com/pricing",
      signInUrl: "https://app.ekanicrm.com/login",
      featuresTitle: "Modules: buy only what you need",
      audience: [
        "Interior & turnkey",
        "AC & cold-room",
        "Electrical & solar",
        "Plumbing",
        "Glass & UPVC",
        "Civil contractors",
        "Brokers",
        "Home automation",
      ],
      languages: [
        "English",
        "Hindi",
        "Bengali",
        "Punjabi",
        "Gujarati",
        "Odia",
        "Tamil",
        "Telugu",
        "Kannada",
        "Malayalam",
      ],
      trust: [
        [
          "Each business's data is kept separate by the database itself (row-level security).",
        ],
        [
          "Two-step sign-in for workspace owners, with a fresh code for sensitive actions.",
        ],
        ["Roles, permissions and an audit log of who changed what."],
        ["Available payment methods are shown before you pay."],
      ],
      faq: [
        [
          "Is there a free trial?",
          "No. EKANI is paid, module by module. Ask for a demo on WhatsApp and we'll walk through it using your own kind of business.",
        ],
        [
          "Does it work in my language?",
          "The WhatsApp bot, reminders and voice notes work in English and nine Indian languages. The web screens are in English.",
        ],
        [
          "Is there a mobile app?",
          "EKANI runs in the browser on any phone or laptop. Native iPhone and Android apps are in beta.",
        ],
        [
          "Can I file GST from EKANI?",
          "EKANI prepares your GSTR-1 as JSON and CSV for you to upload on the GST portal. Direct filing isn't part of EKANI today.",
        ],
      ],
    },
  },
];

// Fallback EKANI pricing used only if the live feed can't be reached at build time.
export const EKANI_PRICING_FALLBACK = {
  bundleFrom: 2099,
  moduleFrom: 199,
  modules: [
    [
      "Leads & CRM",
      "Capture, track and close leads: pipeline, contacts, referrers",
      299,
    ],
    [
      "WhatsApp",
      "Shared inbox, campaigns and bot on the official WhatsApp API",
      599,
    ],
    ["Books", "Quotes, invoices, payments and GST billing", 449],
    ["Projects", "Stages, stage payments and project P&L", 399],
    ["Service & AMC", "Tickets, engineers, AMC renewals and warranty", 349],
    ["Inventory", "Stock, movements and low-stock alerts", 349],
    ["Purchasing", "Purchase orders, vendors and goods receipt", 249],
    ["Finance", "Expenses, accounts, ledger and statements", 349],
    ["Planner", "Reminders and your day on WhatsApp", 199],
    ["AI Suite", "Receipt reading, reply drafts and catalogue extraction", 599],
  ],
};

// Interface copy. New functional labels are listed for approval in the PR.
export const UI = {
  generalEnquiry: "Hi Thalir Innovations! I have an enquiry.",
  whatsapp: "WhatsApp us",
  menu: "Menu",
  closeMenu: "Close menu",
  mainNav: "Main",
  mobileNav: "Mobile navigation",
  pageNav: "On this page",
  features: "Features",
  how: "How it works",
  faq: "FAQ",
  pricing: "Pricing",
  contact: "Contact",
  explore: "Explore",
  example: "Example",
  exampleRoom: "Example room: living room lights respond to the chat command",
  examplePlan: "Example floor plan",
  exampleCinema: "Example speaker layout",
  room: "Living room",
  roomState: "3 lights on",
  roomStateOff: "Lights off",
  demoLabel: "WhatsApp",
  replay: "Replay example",
  heroEyebrow: "Homes · Commercial spaces · Software",
  heroTitle: ["Intelligent spaces.", "Connected business."],
  heroDetail: "See everything your home can do",
  heroLede:
    "Smart homes, cinema, commercial audio and building automation. Thoughtfully designed for the way you live, work and gather.",
  homeLede:
    "From the room you come home to, to the buildings your organisation depends on. Explore our home, commercial and software services.",
  survey: "Site survey",
  consultation: "Revival consultation",
  demo: "EKANI demo",
  nameError: "Please enter your name to prepare your message.",
  handoff: "Your message is ready. Review it in WhatsApp, then press send.",
  openMessage: "Open prepared message",
  noScript:
    "To enquire without JavaScript, use the WhatsApp link. The message composer needs JavaScript.",
  formGreeting: "Hi Thalir Innovations!",
  namePrefix: "Name: ",
  areaPrefix: "Area: ",
  topicPrefix: "Interested in: ",
  nameLabel: "Your name",
  areaLabel: "Area / city",
  areaPlaceholder: "e.g. Whitefield, Bengaluru or Coimbatore",
  topicLabel: "I'm interested in",
  otherTopic: "Something else",
  messageLabel: "Tell us a little",
  continue: "Continue on WhatsApp",
  formNote: "This opens WhatsApp with your message ready to send to",
  formNoteEnd: ". Nothing is sent until you press send.",
  privacyFormWhatsApp:
    "The contact form doesn't send anything to us by itself. It prepares a WhatsApp message on your device, and nothing is sent unless you press send in WhatsApp.",
  privacyWebsite:
    "thalirone.com doesn't use cookies, analytics or advertising trackers. Fonts are hosted on this website; no font requests are sent to Google Fonts." + (PAYMENT.enabled ? " The restricted payment verification page uses this browser tab’s session storage for its temporary access code and request reference so you can check the payment when you return. You can clear that session on the payment page; it is not used for advertising or analytics." : ""),
  moduleEyebrow: "EKANI modules",
  moduleNote:
    "Each module includes up to 3 users. Or get every module with EKANI One.",
  bundleTitle: "EKANI One",
  bundleNote: "Every module",
  from: "from",
  month: "/month",
  pricingSource: "Prices as listed on",
  pricingSourceLabel: "ekanicrm.com/pricing",
  annualNote: "Yearly plans cost 10× the monthly price.",
};

// Existing shared copy moved from templates without rewriting its claims.
export const COPY = {
  call: "Call",
  skip: "Skip to content",
  contact: "Contact",
  whatWeDo: "What we do",
  talk: "Talk to us",
  privacy: "Privacy",
  reachTitle: "Tell us what you're planning.",
  reachIntro:
    "Message us on WhatsApp and our team replies. No call centre, no forms that vanish.",
  whatsapp: "WhatsApp",
  email: "Email",
  hours: "Hours",
  cover: "We cover",
  based: "Based in",
  categoriesTitle: "The right technology. In the right place.",
  why: "Why Thalir",
  whyTitle: "Engineered properly, explained plainly",
  why1: "Programmed, not just installed",
  why1Body:
    "We design and program KNX systems in ETS6, and we measure cinema rooms with REW before we tune them.",
  why2: "We build our own software",
  why2Body:
    "EKANI is built by our team in Bengaluru, so you talk to the people who make it, not a reseller.",
  why3: "Reach us on WhatsApp",
  why3Body:
    "Enquiries, quotes and support all happen where you already are, with no call-centre queue.",
  seePricing: "See pricing",
  signIn: "Sign in to EKANI",
  builtFor: "Built for",
  audienceTitle: "Businesses that sell on WhatsApp",
  audienceBody:
    "Trades and service businesses that quote, install and maintain, with a team in the field.",
  languages: "Languages",
  languagesTitle: "The bot, reminders and voice notes work in ten languages",
  webLanguage: "Web screens are in English.",
  data: "Your data",
  dataTitle: "Kept separate and protected",
  how: "How it works",
  questions: "Questions",
  questionsTitle: "What people ask us",
  contactTitle: "Let's talk.",
  contactIntro:
    "The fastest way to reach us is WhatsApp. Tell us about your home, commercial space or software needs and we'll take it from there.",
  privacyTitle: "How we handle your information",
  privacySite: "This website",
  privacyMessage: "When you message us",
  privacyShare: "Sharing",
  privacySharing:
    "We don't sell your information. We share it only with the service providers we need to run our business, such as WhatsApp and our messaging provider, or when the law requires it.",
  privacyChoices: "Your choices",
  notFoundTitle: "This page isn't here.",
  notFoundBody: "The link may be old. Here's where to go instead:",
  home: "Home",
  notFoundNumber: "404",
  alreadyTheatre: "Already have a home theatre?",
  alreadyCustomer: "Already a customer?",
  serving: "Serving",
  lastUpdated: "Last updated",
  processTitle: "From first visit to handover",
  notFoundMeta: "Page not found",
  privacyMessagePrefix: "Messages you send to",
  privacyMessageBody:
    "reach us through WhatsApp (Meta) and our messaging provider, and are recorded in our customer system so our team can reply and follow up. We use your name, number, area and what you tell us only to answer your enquiry, prepare quotes and serve you as a customer.",
  privacyChoicesPrefix:
    "To see, correct or delete what we hold about you, email",
  privacyChoicesBody:
    "or message us on WhatsApp. If you ask us to stop messaging you, we will.",
  footerBased: "Based in",
  footerServing: "serving",
  location: "Karnataka, India",
  homeMetaSuffix:
    "smart homes, commercial systems & EKANI CRM · Karnataka, Tamil Nadu, AP & Telangana",
};

// Seller details and all-service scope supplied by the owner, 25 September 2026.
// Cancellation/refund terms drafted at the owner's request; see the PR for review.
// TODO(owner): name the grievance officer before gateway submission.
// TODO(Claude Code): align the actual billing and fulfilment workflows with these terms.
export const BUSINESS_INFO = {
  registeredName: "THALIR INNOVATIONS",
  postalAddress: [
    "65, 5th Cross, Amruthnagar, B Sector",
    "Byatarayanyapura, Bangalore",
    "Karnataka 560092, India",
  ],
  structuredAddress: {
    streetAddress: "65, 5th Cross, Amruthnagar, B Sector, Byatarayanyapura",
    addressLocality: "Bangalore",
    addressRegion: "Karnataka",
    postalCode: "560092",
    addressCountry: "IN",
  },
  grievanceName: "",
  grievanceRole: "Grievance Officer",
  grievanceTitle: "Complaints & grievance redressal",
  grievanceBody:
    `Send a complaint to ${SITE.email} with the subject 'Grievance' or message our WhatsApp number. Include your order reference and the outcome you are requesting. We acknowledge complaints within 48 hours and resolve them within one month of receipt.`,
  grievanceEscalation:
    "You may also use the National Consumer Helpline or other remedies available under applicable law. Contacting us does not restrict those rights.",
  grievanceLink: "National Consumer Helpline",
  scope:
    "These policies cover payments collected by THALIR INNOVATIONS for Smart Home & Cinema, Cinema Revival, Commercial Spaces (audio, PA, acoustics and building automation), equipment supplied with those services, and EKANI subscriptions and related services.",
  updated: "2026-09-25",
  updatedLabel: "25 September 2026",
  nav: "Business information and policies",
  onPage: "On this page",
  about: "About us",
  policies: "Customer policies",
  seller: "Registered seller",
  address: "Registered address",
  helpTitle: "Questions about an order or payment?",
  helpBody:
    "Email us or message us on WhatsApp with your quote, invoice or transaction reference, payment date and a short description of the issue. Please do not share a card number, CVV, PIN, password or one-time password.",
  emailLabel: "Email customer support",
  emailSupport: "Email support",
  paymentTitle: "Order & payment support",
  paymentBody:
    "For any Smart Home & Cinema, Cinema Revival, Commercial Spaces or EKANI order, contact us about cancellations, refunds, delivery or payment issues. Include your quote, invoice or transaction reference so we can identify it.",
  privacyPaymentsTitle: "Order and payment enquiries",
  privacyPaymentsBody:
    PAYMENT.enabled
      ? "If you send us an invoice, transaction reference or payment issue, we use those details to identify your order and respond to your request. The invited payment verification page contacts our server to create a payment request and retrieve its status. We use the payment amount, order and transaction references, and verified status to reconcile the payment. Card details, CVVs, PINs and one-time passwords are entered only with the payment provider, never in our enquiry form. Do not send those credentials by email or WhatsApp."
      : "If you send us an invoice, transaction reference or payment issue, we use those details to identify your order and respond to your request. Please do not send full card details, CVVs, PINs, passwords or one-time passwords through the contact form, email or WhatsApp. This website has no payment form and does not collect payment credentials.",
  privacyExternalTitle: "Other websites and payment services",
  privacyExternalBody:
    "Links to EKANI and messaging or payment services take you to separate websites or apps. Their privacy notices explain how they handle information you provide there. This notice describes thalirone.com and the enquiries you send to Thalir Innovations.",
  aboutIntro: SITE.description,
  aboutProcessTitle: "A clear scope before work begins",
  aboutProcess:
    "For a smart home, cinema or commercial project, we start with a site survey and a written quote. For an existing theatre, share your setup with us; the scope, charges and visit date are agreed before scheduling. EKANI features and current module prices are listed on our Business Software page.",
  aboutLocationTitle: "Based in Bengaluru",
  aboutLocation:
    "We take home, cinema and commercial projects across Karnataka, Tamil Nadu, Andhra Pradesh and Telangana. Travel charges outside Bengaluru are agreed before the visit.",
};

// The owner asked us to propose basic Cinema Revival/consultation pricing.
// These newly designed starter packages are for review in the unmerged PR,
// not a historical rate card. Null prices require a project-specific quote.
export const SHOP = {
  nav: "Shop",
  title: "Shop services & software",
  description:
    "Shop Cinema Revival consultations from ₹999, theatre assessments, calibration and EKANI business software from THALIR INNOVATIONS. View service scope and INR prices.",
  eyebrow: "Services & software",
  heading: "Shop services & software.",
  intro:
    "Start with a consultation, plan your theatre's revival or choose software for your business. Clear starting prices, with the scope agreed before you pay.",
  startingLabel: "Cinema Revival phone consultation",
  startingNote: "30 minutes · INR · applicable GST extra",
  servicesLabel: "Consultations & services",
  softwareLabel: "Software subscriptions",
  orderLabel: "Ordering & support",
  servicesHeading: "Start with your space.",
  servicesIntro:
    "Cinema Revival includes odour removal, acoustic corrections where needed, theatre enhancement and calibration. Start with the assessment that suits your room; corrective work is scoped separately.",
  serviceTaxNote:
    "Service prices are in INR. Applicable GST is extra. Any travel, materials, equipment or work beyond the stated package is separately quoted and agreed before payment.",
  quotePrice: "Priced by written quote",
  quoteNote: "Scope and total in INR confirmed before payment.",
  serviceCta: "Request a quote",
  bookingCta: "Request booking",
  detailsCta: "Explore the service",
  services: [
    {
      id: "revival-consultation",
      icon: "chat",
      label: "30-minute phone session",
      title: "Cinema Revival consultation",
      description:
        "Discuss your theatre, unwanted odours, acoustic issues, sound, picture and controls. Share room photos and equipment details beforehand so we can plan the next step.",
      priceInr: 999,
      priceUnit: "/session",
      priceNote:
        "One 30-minute phone consultation. No site visit or corrective work included.",
      includes: [
        "Review of one existing home theatre",
        "Your priorities, room concerns and equipment",
        "Recommended next steps",
      ],
      href: "/cinema-revival/",
      wa: "Hi Thalir Innovations! I'd like to book the 30-minute Cinema Revival phone consultation listed on your shop.\nMy location: \nRoom size and equipment: \nConcerns (odours / acoustics / sound / picture / controls): \nPlease confirm the total including applicable tax and a suitable time.",
    },
    {
      id: "theatre-assessment",
      icon: "plan",
      label: "On-site · Bengaluru",
      title: "Theatre assessment & revival plan",
      description:
        "An on-site assessment of your existing theatre, including unwanted odours, room acoustics, equipment and controls. Agree what needs correcting before committing to improvement work.",
      priceInr: 2999,
      priceUnit: "/visit",
      priceNote:
        "One theatre, up to 90 minutes. Repairs, treatment and calibration are separately quoted.",
      includes: [
        "Review of one room and its existing system",
        "Odour and acoustic concerns assessed",
        "Written improvement scope and next steps",
      ],
      href: "/cinema-revival/",
      wa: "Hi Thalir Innovations! I'd like to book the Theatre assessment & revival plan listed on your shop.\nSite location: \nRoom size and equipment: \nMain concerns: \nPlease confirm availability, travel charges if any, applicable tax and the total.",
    },
    {
      id: "basic-audio-calibration",
      icon: "dial",
      label: "Existing systems · up to 5.1",
      title: "Basic audio calibration",
      description:
        "Review and adjust the speaker setup in one working home theatre system. This package covers basic audio setup; advanced processors, larger systems and picture calibration are quoted separately.",
      priceInr: 4999,
      priceUnit: "/system",
      priceNote:
        "Up to 5.1 speakers with one compatible receiver. Equipment must be installed and working.",
      includes: [
        "Speaker levels and distances",
        "Crossover settings and subwoofer integration",
        "Listening check and setting handover",
      ],
      href: "/cinema-revival/#features",
      wa: "Hi Thalir Innovations! I'd like to book the Basic audio calibration package listed on your shop.\nMy location: \nReceiver model: \nSpeaker setup: \nPlease confirm compatibility, travel charges if any, applicable tax and the total.",
    },
    {
      id: "revival-improvements",
      icon: "air",
      label: "Cinema Revival",
      title: "Odour removal & acoustic corrections",
      description:
        "Address the causes of unwanted odours and correct acoustic issues where needed. The treatment, materials and work are agreed after assessing your theatre; these are not included in consultation or calibration fees.",
      includes: [
        "Work based on your room assessment",
        "Treatment and materials identified in the quote",
        "Agreed scope before work begins",
      ],
      priceInr: null,
      href: "/cinema-revival/#features",
      wa: "Hi Thalir Innovations! I'd like a quote for Cinema Revival improvements.\nMy location: \nRoom size and equipment: \nWork needed (odour removal / acoustic corrections / calibration / other improvements): ",
    },
    {
      id: "acoustic-consultation",
      icon: "plan",
      label: "Homes & commercial spaces",
      title: "Acoustic consultation",
      description:
        "Review echo, noise and how sound behaves in your room, hall or commercial space. Discuss acoustic treatment and a layout suited to its use.",
      priceInr: null,
      href: "/commercial-audio/",
      wa: "Hi Thalir Innovations! I'd like a quote for acoustic consultation.\nMy location: \nSpace type and size: \nSound or noise concern: ",
    },
    {
      id: "wabot",
      icon: "chat",
      label: "Home automation",
      title: "WABot",
      description:
        "Discuss messaging control for your home. We confirm equipment compatibility, setup requirements and the applicable subscription before you order.",
      priceInr: null,
      href: "/smart-home-cinema/#features",
      wa: "Hi Thalir Innovations! I'd like details and a quote for WABot.\nMy location: \nCurrent home automation equipment: \nWhat I want to control: ",
    },
  ],
  softwareHeading: "Software that fits your business.",
  softwareIntro:
    "Choose individual EKANI modules or the EKANI One bundle. Prices below are monthly subscription prices in Indian rupees (INR).",
  taxNote:
    "GST is extra on the listed software prices. Your selected plan, billing cycle, user limits, any usage or setup charges, applicable tax and total are confirmed before payment.",
  softwareCta: "Request subscription",
  softwareMessage:
    "Hi Thalir Innovations! I'm interested in the EKANI {product} subscription listed on your shop.\nPlease confirm the plan, user limits, applicable charges, GST and total before payment.\nBusiness name: ",
  bundleMessage:
    "Hi Thalir Innovations! I'm interested in EKANI One listed on your shop.\nTeam size: \nPreferred billing cycle: \nPlease confirm the plan, applicable charges, GST and total before payment.",
  sourceNote: "Software prices as listed on",
  sourceLabel: "EKANI pricing",
  sourceUrl: "https://ekanicrm.com/pricing",
  monthly: "/month",
  from: "From",
  bundleTitle: "EKANI One",
  bundleDescription:
    "Every module in one subscription. Price depends on team size.",
  otherServices:
    "For smart home installations, new cinemas, audio, PA, acoustic treatment or building automation projects, contact us for a site-specific written quote.",
  projectCta: "Discuss a project",
  sellerHeading: "Your seller, clearly identified.",
  sellerIntro:
    "Services and subscriptions on this page are offered by THALIR INNOVATIONS.",
  orderHeading: "From enquiry to order.",
  steps: [
    [
      "Choose your service or plan",
      "Use its enquiry button to share your requirements with our team on WhatsApp.",
    ],
    [
      "Confirm the scope and total",
      "Review the written quote or selected plan, total in INR, tax, any extra charges and service or activation arrangements.",
    ],
    [
      "Pay for the agreed order",
      "Use the payment method provided for your confirmed order. An enquiry alone does not take payment or reserve a visit.",
    ],
  ],
  fulfilment:
    "Consultations and on-site work are scheduled after the scope and charges are agreed. Software activation and access follow the selected plan and the agreed activation arrangements. See our Shipping & Service Delivery Policy for details.",
  paymentNote:
    "This shop currently accepts enquiries. It has no online checkout and does not ask for card details, CVV, PIN or one-time passwords.",
  policiesHeading: "Before you order",
};

// Commercial policy choices drafted under the owner's express instruction.
// No gateway approval or legal certification is implied.
export const POLICIES = [
  {
    slug: "terms",
    title: "Terms & Conditions",
    description:
      "Terms for Thalir Innovations home, cinema and commercial projects, equipment supply and EKANI subscriptions.",
    intro:
      "These terms apply to orders and payments for all our services. Read them with your written quote or selected subscription plan before paying.",
    sections: [
      {
        id: "scope",
        title: "Who you are buying from",
        paragraphs: [
          "THALIR INNOVATIONS is the seller for the services covered by these terms. Our registered address and support contacts appear on this page and on Contact.",
          "Business contact: Jawahar E.",
          "These policies cover Smart Home & Cinema, Cinema Revival, Commercial Spaces (audio, PA, acoustics and building automation), equipment we supply with those services, and EKANI subscriptions and related services. They apply whether you pay by a payment link, within EKANI or through another payment method we offer.",
          PAYMENT.enabled
            ? "thalirone.com provides service information and enquiries. Its contact form prepares a WhatsApp message. A separate, invited payment verification page starts an agreed one-time ₹1,000 PhonePe payment; it does not purchase a service, start a subscription or activate software. Payment credentials are entered on the provider’s checkout. Sending an enquiry does not confirm an order or reserve a visit."
            : "thalirone.com is an information and enquiry website. Its contact form prepares a WhatsApp message; it has no checkout or payment-credential form. Sending an enquiry does not confirm an order or reserve a visit.",
        ],
      },
      {
        id: "project-orders",
        title: "Quotes, prices and orders",
        paragraphs: [
          "Smart Home & Cinema and Commercial Spaces projects begin with a site survey and a written quote. For Cinema Revival, the scope, charges and visit date are agreed before scheduling. Equipment compatibility and the capabilities of your system are confirmed for your project.",
          "Before payment, your quote or checkout must show the total payable in Indian rupees, including any applicable taxes and separately identified delivery, travel or other charges. Project milestones, equipment specifications and delivery or service dates are agreed in writing. We do not add unapproved work or charges.",
          "An advance is credited towards the order and is subject to our Cancellation & Refund Policy. A quote cannot remove the protections in that policy or your rights under applicable law. Any more favourable written terms agreed for your order will be honoured.",
        ],
      },
      {
        id: "software",
        title: "EKANI subscriptions and renewal",
        paragraphs: [
          "EKANI plan prices, included modules, user limits and billing cycle are shown before purchase. Review the total for a monthly or annual plan in EKANI before paying. Enquiring about a demo does not activate a paid subscription.",
          "Any recurring payment requires your consent. Where auto-renewal is enabled, you may cancel future renewal through the available billing controls or by emailing support before the renewal is processed. Access continues until the paid period ends unless you request a refund and cancellation of access.",
          "Deleting an app, logging out or no longer using the service does not itself cancel an authorised recurring payment. Our refund policy explains first-purchase refunds, renewals and billing errors.",
        ],
        links: [
          ["/business-software/#pricing", "Explore EKANI pricing"],
          ["/refunds/#subscriptions", "EKANI cancellation and refund terms"],
        ],
      },
      {
        id: "payment-records",
        title: "Payments and billing problems",
        paragraphs: [
          "Pay only against the agreed quote, invoice or subscription selection. Payment methods and the provider processing your payment are shown when you pay; providers may change. Keep your receipt and transaction reference.",
          "If a payment is pending, duplicated, debited without confirmation or for an incorrect amount, contact us before retrying. We verify the payment record and refund confirmed duplicate or excess amounts under our refund process. Failed-payment reversals are handled by the bank or payment provider and do not confirm an order.",
        ],
      },
      {
        id: "responsibilities",
        title: "Service scope and customer information",
        paragraphs: [
          "Provide accurate billing, delivery and site-access information and tell us about changes that affect the agreed work. We confirm any resulting changes to scope, dates or charges with you before proceeding.",
          "Equipment warranty coverage and exclusions are stated with the relevant product or order. A manufacturer warranty does not replace our responsibility for goods or services that are defective, not as agreed or not delivered. No statement on this website removes a remedy available under applicable law.",
        ],
      },
      {
        id: "related-policies",
        title: "Policies, changes and applicable law",
        paragraphs: [
          "The policy version supplied or displayed when you place an order applies to that order. Later changes do not retrospectively reduce your agreed rights. Indian law applies, without limiting your right to approach a consumer forum or other authority having jurisdiction.",
          "Use our Contact page for order support or to raise a grievance. The linked policies explain cancellation, returns, refunds, delivery and privacy.",
        ],
        links: [
          ["/refunds/", "Cancellation & Refund Policy"],
          ["/shipping/", "Shipping & Service Delivery Policy"],
          ["/privacy/", "Privacy Policy"],
          ["/contact/#grievance", "Complaints and grievance contact"],
        ],
      },
    ],
  },
  {
    slug: "refunds",
    title: "Cancellation & Refund Policy",
    description:
      "Cancellation, returns and refund terms for all Thalir Innovations services, equipment and EKANI subscriptions.",
    intro:
      "Clear terms for changing an order, returning eligible equipment or requesting a refund. This policy covers all payments collected by THALIR INNOVATIONS for our home, cinema, commercial and EKANI services.",
    sections: [
      {
        id: "request",
        title: "How to make a request",
        paragraphs: [
          `Email ${SITE.email} or message our WhatsApp number with your name, quote or invoice reference, payment date, transaction reference and the reason for the request. Include your account email for EKANI, or the agreed date for a service visit. The time we receive your message is the request time.`,
          "We acknowledge requests within 48 hours and normally confirm eligibility and the refund calculation within 7 business days of receiving the information needed to assess them. If inspection is required, we explain the steps and expected date. Complaints are resolved within one month of receipt.",
          "A business day in this policy means Monday to Friday, excluding public holidays in Karnataka. The time limits for making a request are calendar days unless stated otherwise.",
        ],
      },
      {
        id: "projects",
        title: "Cancelling project work",
        paragraphs: [
          "Before we begin any agreed work or place an equipment order with your approval, you may cancel for a full refund of the amount paid. We do not charge a separate cancellation or payment-processing fee.",
          "If work has started, you pay only for satisfactorily completed work at the agreed rates and equipment you have received or choose to retain. We provide an itemised statement and refund the unused balance of your advance.",
          "Customised, made-to-order or specially procured equipment may not be cancellable for a change of mind once production or an irrevocable supplier order has begun. Any such restriction and maximum non-recoverable commitment must be disclosed and accepted in writing before procurement. We first seek cancellation or recovery from the supplier, credit any recovered amount to you and provide supporting records. Equipment you pay for remains available for delivery to you. A generic statement that every advance is non-refundable is not part of this policy.",
          "These provisions do not allow deductions for defective or incorrect goods, deficient work or our failure to deliver. No cancellation charge is imposed contrary to applicable law.",
        ],
      },
      {
        id: "visits",
        title: "Rescheduling surveys and service visits",
        paragraphs: [
          "Please give at least 24 hours notice when possible. We reschedule subject to availability and do not charge a separate rescheduling fee. Only services or travel already carried out at previously agreed rates may be payable; we explain any such amount before collecting it.",
          "If we cancel a visit or cannot carry out the agreed service for reasons within our control, you may choose a new date or a full refund for the undelivered service. We bear the costs of our cancellation.",
        ],
      },
      {
        id: "returns",
        title: "Equipment returns and faults",
        paragraphs: [
          "For standard equipment, request a change-of-mind return within 7 days of delivery. It must be unused, uninstalled and complete with its original packaging and accessories. Contact us for return instructions; you pay only the actual return transport cost agreed with you in advance. There is no separate restocking fee.",
          "Change-of-mind returns do not apply to equipment that has been installed, used, customised or specially ordered under a restriction you accepted before purchase. This does not exclude returns or refunds for faults, damage, incorrect supply, misdescription or non-delivery.",
          "Report damaged, missing or incorrect items promptly, preferably within 7 days, with the invoice and photographs where practical. This reporting request does not shorten your statutory or warranty rights. An unboxing video is not a condition for a valid claim.",
          "Where goods or services are defective, deficient, not as agreed or not delivered as promised, you may request the applicable return, refund or other remedy. Repair or replacement is available with your agreement and does not remove a right to a refund. We bear reasonable return or collection costs for our incorrect or defective supply and refund the affected amount, including taxes and delivery charges paid for it where applicable.",
        ],
      },
      {
        id: "subscriptions",
        title: "EKANI subscriptions",
        paragraphs: [
          "Your first paid EKANI subscription, whether monthly or annual, has a 7-day refund window starting when paid access is first made available. Request cancellation within that period for a full refund of that first subscription charge. This is a paid-purchase refund policy, not a free trial.",
          "Separately agreed setup, migration or training work already completed, and separately billed usage or third-party charges already consumed, are excluded from a change-of-mind subscription refund only if disclosed and accepted before payment. Unused refundable balances are returned, and any deduction is itemised.",
          "After the first-purchase refund window, and for subsequent renewals, subscription fees are not refunded solely because you change your mind or stop using the service. Cancel future renewal before it is processed; access remains available until the end of the paid period. This applies to both monthly and annual billing. Refunds for non-provision, defects, incorrect billing or other legal entitlements remain available.",
          "A renewal processed after we received your cancellation request, a duplicate charge or an unauthorised excess charge is refunded in full once verified. If we discontinue paid access without a breach by you, we refund the unused prepaid period. If paid access cannot be provided, you may request a refund for the undelivered subscription.",
        ],
      },
      {
        id: "refund-status",
        title: "Refund method and timing",
        paragraphs: [
          "We initiate an approved refund within 5 business days of approval and send the amount and refund reference to you. Refunds go back to the original payment method; we do not substitute store credit unless you choose it. We do not deduct a payment-gateway or refund-processing fee from the refundable amount.",
          "Banks and payment providers commonly take a further 5–10 business days to display the credit after initiation. This is an estimate, not a guaranteed bank settlement time. Any shorter timeline required by applicable law or payment rules takes precedence. Contact us with the refund reference if the credit has not appeared after 10 business days.",
          "If the original method cannot receive the refund, we verify the issue with the provider and agree an alternative payment to the verified original payer. We never ask for a PIN, CVV, password or one-time password to issue a refund.",
          "For a failed or pending payment, a bank reversal may follow a different schedule. We help trace the transaction and refund any confirmed duplicate or excess payment we received; a pending transaction is not treated as a completed order.",
        ],
      },
      {
        id: "rights",
        title: "Your rights and complaints",
        paragraphs: [
          "This policy does not limit rights or remedies under applicable consumer law. More favourable terms expressly agreed for your order continue to apply. Contact us if you disagree with a refund decision; we provide the reason and calculation in writing.",
        ],
        links: [
          ["/contact/#grievance", "Complaints and grievance contact"],
          ["/shipping/", "Shipping & Service Delivery Policy"],
        ],
      },
    ],
  },
  {
    slug: "shipping",
    title: "Shipping & Service Delivery Policy",
    description:
      "Equipment delivery, installation schedules and EKANI digital activation for Thalir Innovations customers.",
    intro:
      "We confirm the delivery or service schedule and any associated charges before payment. Project work, equipment supply and digital subscriptions each have a different fulfilment process.",
    sections: [
      {
        id: "service-area",
        title: "Where we work",
        paragraphs: [
          "We are based in Bengaluru and take home, cinema and commercial projects across Karnataka, Tamil Nadu, Andhra Pradesh and Telangana. Visits outside Bengaluru are by prior confirmation, with travel charges agreed before the visit. Equipment delivery is arranged to the address agreed for your project.",
        ],
      },
      {
        id: "equipment",
        title: "Equipment delivery and installation",
        paragraphs: [
          "Before you pay, the written quote or order specifies the equipment, delivery address, estimated dispatch date, expected delivery date or latest delivery window, installation milestones and any transport or handling charges. Equipment lead times depend on availability and any custom work; there is no single dispatch period for every project.",
          "We confirm readiness, site access and installation requirements with you. Delivery of equipment and completion of installation may take place on different dates. Where a carrier is used, we provide tracking or delivery coordination details when dispatched.",
          "If availability or a delay changes the promised schedule, we inform you and seek your agreement to a revised date. You do not have to accept an indefinite extension. Cancellation and refund remedies for an undelivered order are described in our refund policy.",
        ],
      },
      {
        id: "visits",
        title: "Surveys, installation and service visits",
        paragraphs: [
          "Smart Home & Cinema and Commercial Spaces work follows a site survey, written quote, installation and programming, then handover. Cinema Revival scope, charges and the visit date are agreed before scheduling. Sending an enquiry does not reserve a date.",
          "Tell us promptly if site access, readiness or your availability changes. Any revised work, dates or charges must be agreed with you. Our cancellation policy explains rescheduling and refunds for services not delivered.",
        ],
      },
      {
        id: "digital-delivery",
        title: "EKANI digital access",
        paragraphs: [
          "EKANI is supplied digitally; there is no physical shipment for a software subscription. Standard paid access is provided within 2 business days after successful payment confirmation and receipt of the account details needed for activation. Business days are Monday to Friday, excluding public holidays in Karnataka.",
          "Any separately purchased setup, migration, training or integration work has its own delivery schedule stated before payment and does not silently extend the subscription activation period. The paid subscription period begins when the purchased access is available.",
          "If access is not available within that period, contact us with your account email and payment reference. You may accept a revised activation date or request a full refund of the undelivered subscription. Do not send passwords or one-time passwords.",
        ],
      },
      {
        id: "delivery-issues",
        title: "Missing, damaged or delayed deliveries",
        paragraphs: [
          "Contact us with your order reference if the agreed date has passed, equipment is damaged or missing, or the service differs from the agreed scope. Preserve packaging and photographs where practical so we can investigate and arrange the applicable remedy.",
          "Return and collection arrangements depend on the reason for the return. We cover reasonable return costs for incorrect or defective supply; change-of-mind returns follow the conditions in our refund policy. These arrangements do not limit your statutory rights.",
        ],
        links: [
          ["/refunds/", "Cancellation & Refund Policy"],
          ["/contact/#grievance", "Order support and complaints"],
        ],
      },
    ],
  },
];

// Existing illustrative example text, centralized unchanged.
export const DRAWING = {
  floorplanTitle: "Example floor plan with KNX devices and group addresses",
  speakersTitle: "Top view of a 7.2.4 home cinema speaker layout",
  living: "LIVING",
  kitchen: "KITCHEN · DINING",
  bedroom: "BEDROOM",
  cinema: "HOME THEATRE",
  livingLight: "1/0/1 · Living ceiling",
  livingAC: "2/0/1 · Living AC",
  bedroomCurtain: "3/1/0 · Bedroom curtain",
  movie: "0/0/4 · Scene: Movie",
  ac: "AC",
  knx: "KNX",
  screen: "SCREEN",
  sub: "SUB",
  speakerLegend: "7.2.4 · seven ear-level, two subs, four heights",
  zonesTitle:
    "Example plan: a restaurant with three music zones, a PA for announcements and acoustic panels",
  zoneDining: "DINING · ZONE 1",
  zoneBar: "BAR · ZONE 2",
  zoneOutdoor: "OUTDOOR · ZONE 3",
  zoneRack: "AMP",
  zoneMic: "MIC",
  zonePanels: "Acoustic panels",
  zonePaging: "Paging: all zones",
  zoneLegend:
    "Example · ceiling speakers by zone, one amplifier, one paging mic",
  flowLabel:
    "Example: a WhatsApp enquiry becomes a lead, a GST quote, an invoice and a recorded payment in EKANI",
  flowChat: "WhatsApp",
  flowEnquiry: "Hi, need a quote for 3 split ACs in Whitefield",
  flowLead: "Lead created",
  flowName: "Priya S.",
  flowArea: "Whitefield",
  flowSource: "Source: WhatsApp · follow up today",
  flowQuote: "GST quote",
  flowItem: "3 × split AC installation",
  flowSubtotal: "Subtotal",
  flowSubtotalAmount: "₹42,000",
  flowTax: "CGST 9% ₹3,780 · SGST 9% ₹3,780",
  flowTotal: "Total",
  flowTotalAmount: "₹49,560",
  flowInvoice: "Invoice",
  flowInvoiceSent: "INV-0142 sent on WhatsApp",
  flowUPI: "with a UPI QR to pay",
  flowPaid: "Paid",
  flowReceived: "received by UPI",
  flowRecorded: "recorded against the job",
  flowNote: "Example only: the name and amounts are made up.",
  revivalLabel:
    "Example Cinema Revival checklist: dialogue, bass, acoustics, picture, controls, odours, room comfort and equipment",
  revivalTitle: "Revival checklist",
  example: "Example",
  revivalNote: "What we look at on a revival consultation.",
  revivalRows: [
    ["Dialogue clarity", "Hard to follow at normal volume"],
    ["Bass", "Boomy at the sofa, thin at the back"],
    ["Acoustics", "Echo and room reflections"],
    ["Picture", "Brightness, colour, screen fit"],
    ["Controls", "Too many remotes"],
    ["Odours & room comfort", "Unwanted smells, stuffiness, eye irritation"],
    ["Equipment", "Receiver, speakers, display, wiring"],
  ],
};

// The owner requested natural photographic imagery on 24 September 2026.
// These are generated concepts, never customers or completed project evidence.
// Owner decision, 25 December 2026: the photographs carry no visible label.
// They stay ambient: never captioned or described as Thalir's own work.
export const ART_COPY = {
  homeAlt:
    "AI-generated concept: a couple using a phone together in a naturally lit living room",
  cinemaAlt:
    "AI-generated concept: two people watching a film in a home cinema",
  businessAlt:
    "AI-generated concept: two business owners working with a phone and laptop",
};

// Presentation copy for the architectural design refresh. Claims are scoped to
// existing services and the owner's confirmed commercial offering.
export const DESIGN = {
  // Design refresh, 9 Nov 2026: new labels only, no new claims (listed in the PR).
  topbarLabel: "Contact details",
  reachWays: "Ways to reach us",
  reachActions: {
    whatsapp: "Open WhatsApp",
    call: "Call us",
    email: "Write to us",
  },
  company: "Company",
  follow: "Follow us",
  project: "Discuss your project",
  projectShort: "Project enquiry",
  projectMessage:
    "Hi Thalir Innovations! I'd like to discuss a project.\nType of space: \nLocation: \nWhat I need: ",
  explore: "Explore our services",
  services: "Our services",
  introduction: "Technology, with purpose",
  location: "Bengaluru, India",
  homeDemoTitle: "Your home. One conversation.",
  homeDemoIntro: "Run your home from WhatsApp.",
  homeDemoNote:
    "No new app to learn. Message your home the way you'd message a person.",
  commercialEyebrow: "For organisations & institutions",
  commercialTitle: "Think beyond the room.",
  commercialBody:
    "From corporate offices and hospitals to colleges, auditoriums and marriage halls. Plan audio, PA, acoustics and building automation around the whole space.",
  sectors: "Spaces we work with",
  brandsIntro:
    "Selected manufacturers used in our projects. Equipment is specified around the requirements of each space.",
  systemNote:
    "Illustrative layout. The final system is designed for your space.",
  commercialPlan: {
    label: "Example system plan",
    alt: "Example auditorium plan with a main hall, stage, foyer, adjoining room, audio speakers, acoustic treatment and building automation controls.",
    mainHall: "Main hall",
    stage: "Stage",
    foyer: "Foyer",
    adjoiningRoom: ["Adjoining", "room"],
    control: ["Control", "point"],
    legend: {
      audio: "Audio & PA",
      acoustics: "Acoustics",
      automation: "Building automation",
    },
    markers: ["01", "02", "03"],
  },
  product: {
    brand: "EKANI",
    label: "Example workflow",
    enquiry: { label: "WhatsApp enquiry", message: "I'd like a quote." },
    steps: [
      { kind: "lead", title: "Lead", detail: "Capture the enquiry." },
      {
        kind: "quote",
        title: "GST quote",
        detail: "Prepare and share a quote.",
      },
      { kind: "invoice", title: "Invoice", detail: "Bill the agreed work." },
      {
        kind: "payment",
        title: "Recorded payment",
        detail: "Keep the payment record.",
      },
    ],
    summary: "From the first enquiry to a recorded payment.",
  },
};

// ===== Premium rebuild, December 2026 =====
// Built from the owner's eight-step website brief (plan, homepage, copy, art direction,
// about/services/contact pages, search, launch, growth). Every sentence here restates a fact
// already approved elsewhere in this file or in docs/CLAIMS_RULEBOOK.md; the pull request
// lists each new string under "Copy changes" for the owner.
// The enquiry form. "Send enquiry" files the form in EKANI, our own CRM, through its public
// website-enquiry entry, which accepts this site only (no key in the page). "Continue on
// WhatsApp" stays beside it and is what the page falls back to if sending fails.
// Set enabled to false to go back to a WhatsApp-only form; the privacy page follows.
export const FORMS = {
  enabled: true,
  endpoint: "https://api.ekanicrm.com/v1/public/website-enquiry/thalir",
  phoneLabel: "Phone / WhatsApp number",
  phonePlaceholder: "10-digit mobile number",
  phoneError: "Please enter a phone number we can reach you on.",
  send: "Send enquiry",
  sending: "Sending",
  note: "Send enquiry saves your name, number, area and message in our customer system so our team can reply. Continue on WhatsApp sends nothing from this page: it opens WhatsApp with your message ready.",
  sent: "Thank you. Your enquiry has reached our team.",
  sentLink: "Send it on WhatsApp as well",
  failed:
    "We could not send this from the page. Please send it on WhatsApp instead; your message is ready.",
  failedPhone:
    "That phone number does not look right. Please check it and send again.",
  honeypotLabel: "Leave this field empty",
  privacyForm:
    "The enquiry form has two buttons. Send enquiry sends your name, phone number, area and message to our customer system (EKANI, our own software) so our team can reply and follow up. Continue on WhatsApp sends nothing from this website: it prepares a WhatsApp message on your device, and nothing is sent unless you press send in WhatsApp.",
  privacyUpdated: "2026-12-08",
  privacyUpdatedLabel: "8 December 2026",
};

export const PREMIUM = {
  // The four service pages. heroBreak says after how many words of the page's own headline
  // the gold line starts. The rest is the wording of the tick list on Cinema Revival and of
  // the module picker on Business Software.
  servicePage: {
    heroBreak: {
      "smart-home-cinema": 3,
      "cinema-revival": 2,
      "commercial-audio": 3,
      "business-software": 3,
    },
    glanceLabel: "At a glance",
    fixedLabel: "Fixed-price starting points",
    check: {
      title: "What is bothering you?",
      prompt: "Tick what applies. Your ticks go into the WhatsApp message.",
      none: "Nothing ticked yet",
      one: "1 ticked",
      many: "{n} ticked",
      messageLine: "From the checklist: ",
    },
    picker: {
      prompt: "Tap the modules you need.",
      none: "No modules picked yet",
      one: "1 module picked",
      many: "{n} modules picked",
      total: "Listed prices added up",
      cta: "Ask about these modules",
      message:
        "Hi Thalir Innovations! I'd like to ask about these EKANI modules:",
      messageEnd:
        "Please confirm the plan, user limits, applicable charges, GST and total before payment.\nBusiness name: ",
    },
  },
  nav: {
    services: "Services",
    servicesAll: "All services & prices",
    about: "About",
  },
  home: {
    title: "KNX smart homes & home cinema · Thalir Innovations, Bengaluru",
    metaDescription:
      "KNX smart homes you run by WhatsApp message, and home cinemas calibrated with REW. Bengaluru team serving Karnataka, Tamil Nadu, Andhra Pradesh & Telangana.",
    // The owner's own line, from the Facebook cover and profile bios (7 Nov 2026).
    eyebrow: "Smart Spaces. Better Living.",
    h1: ["A smart home you run", "by simply messaging it."],
    lede:
      "We design, program and install KNX smart homes, home cinemas and commercial audio across Karnataka, Tamil Nadu, Andhra Pradesh and Telangana. At home, your lights, AC, curtains and scenes answer to a WhatsApp message in plain English.",
    cta: "Request a site survey",
    ctaMessage:
      "Hi Thalir Innovations! I'd like to request a site survey.\nType of space (home / cinema / commercial): \nLocation: \nStage (new build / renovation / existing): \nWhat I need: ",
    ctaNote:
      "Opens WhatsApp with your message ready. Nothing is sent until you press send.",
    // The opening lets a visitor tap real commands and watch the example room respond.
    // "say" phrasings are ones the system accepts; the on/AC/geyser replies are taken from
    // the approved example chat above. Everything is labelled as an example.
    demo: {
      tryLabel: "Try it. Tap a message:",
      offSay: "turn off living light",
      offReply: "\u2705 Living room: lights off",
      acChip: "AC \u00b7 cool, 22\u00b0C",
      geyserChip: "Geyser \u00b7 on for 30 min",
    },
    trustLabel: "How we work",
    trust: [
      ["pin", "Based in Bengaluru", "Projects across Karnataka, Tamil Nadu, Andhra Pradesh and Telangana"],
      ["plan", "Site survey first", "A written quote with every item listed, before any work starts"],
      ["dial", "Programmed by us", "KNX systems designed and programmed in ETS6"],
      ["wave", "Measured, not guessed", "Cinema rooms calibrated from REW measurements"],
      ["chat", "Our own software", "EKANI is built by our team in Bengaluru"],
    ],
    pathsLabel: "Choose where to start",
    chatEyebrow: "At home",
    cinemaEyebrow: "Home cinema",
    cinemaExplore: "Explore Smart Home & Cinema",
    revivalFrom: "Cinema Revival consultations from",
    delivery: {
      eyebrow: "Homes and commercial spaces",
      title: "Planned on site. Quoted in writing. Handed over properly.",
      body: "Whether it is a villa, a cinema room, an office floor or an auditorium, the scope and the charges are agreed in writing before work starts.",
      spacesLabel: "Commercial spaces we plan for",
      pricesLink: "See services & prices",
    },
    // Real customer words only. Leave empty until the owner supplies quotes with written
    // permission; an empty list renders nothing. Each item: { quote, name, place, project }.
    testimonials: {
      eyebrow: "In their words",
      title: "What customers say",
      items: [],
    },
    story: {
      eyebrow: "Who you'll be dealing with",
      title: "A Bengaluru team that programs what it installs.",
      body: [
        "We design and program KNX systems ourselves in ETS6, we measure cinema rooms with REW before we tune them, and we build our own business software, EKANI. So when you ask how something works, you are talking to the people who made it work.",
        "Every project starts with a site survey and a written quote.",
      ],
      statement: ["We would rather tell you what is practical", "than sell you what is not."],
      link: "Read our story",
      facts: [
        ["Based in", "Bengaluru, Karnataka"],
        ["We cover", "Karnataka, Tamil Nadu, Andhra Pradesh, Telangana"],
        ["First step", "A site survey, then a written quote"],
      ],
    },
    // [category slug, index into that category's approved FAQ]. No new answers are written here.
    faq: [
      ["smart-home-cinema", 0],
      ["smart-home-cinema", 2],
      ["smart-home-cinema", 4],
      ["cinema-revival", 0],
      ["commercial-audio", 5],
    ],
    faqMore: "More questions, answered on the contact page",
  },
  services: {
    slug: "services",
    title: "Services & prices",
    eyebrow: "Services & prices",
    h1: "What we do, and how each job is priced.",
    lede: "Four services, one rule: the scope and the charges are agreed with you before any work begins or any payment is made.",
    whatYouGet: "What you get",
    howPriced: "How it's priced",
    howStarts: "How it starts",
    explore: "Full details",
    quoted: "Priced by written quote",
    projects: {
      "smart-home-cinema": ["Projects", "Smart home or home cinema project", "New builds, renovations and finished homes."],
      "commercial-audio": ["Projects", "Commercial audio, PA, acoustics or automation", "New buildings, upgrades and existing systems."],
    },
    // Where each service's "how it starts" and "how it's priced" sentences come from:
    // [process step index, FAQ index] in that category's approved copy.
    sources: {
      "smart-home-cinema": { start: 0, priced: 2 },
      "cinema-revival": { start: 0, priced: 4 },
      "commercial-audio": { start: 0, priced: 5 },
      "business-software": { startFaq: 0 },
    },
    softwareStart: "Ask for a demo on WhatsApp and we'll walk through it using your own kind of business.",
    softwarePriced: "EKANI is paid, module by module.",
    softwareBundle: "Every module in one subscription. Price depends on team size.",
    softwareModules: "Individual modules",
    softwareModulesNote: "Buy only the modules your business uses.",
    softwareAll: "See every module and its price",
    orderEyebrow: "Ordering",
    orderTitle: "From enquiry to order",
    orderLink: "Ordering, payment and policies",
    faqTitle: "Questions about prices",
    faq: [
      ["smart-home-cinema", 2],
      ["cinema-revival", 4],
      ["commercial-audio", 5],
      ["business-software", 0],
      ["smart-home-cinema", 1],
    ],
  },
  about: {
    metaDescription:
      "A Bengaluru team that designs and programs KNX smart homes, home cinemas and commercial audio, and builds the EKANI CRM. How we work and what we promise.",
    eyebrow: "About us",
    h1: "Technology that grows with you.",
    lede: "Thalir Innovations is a Bengaluru team that designs, programs and installs the technology in homes, cinemas and workplaces across Karnataka, Tamil Nadu, Andhra Pradesh and Telangana.",
    storyEyebrow: "Our story",
    storyTitle: "We do the engineering ourselves.",
    story: [
      "Thalir is the Tamil word for a tender new shoot. It is the leaf in our logo, and it is how we think about the systems we build: they should keep growing with the people who use them.",
      "Our KNX systems are designed and programmed by us in ETS6. Our cinema rooms are measured with a calibrated microphone and REW before we tune them. And EKANI, the software we run our own enquiries on, is built by our team here in Bengaluru.",
      "That is why we can explain things plainly. Before any work starts you get a written quote with every item listed, and if something is not practical in your space, we tell you so on the site survey.",
    ],
    signature: "", // The owner may add a name here to sign the story.
    promisesEyebrow: "Our promises",
    promisesTitle: "What you can hold us to",
    promises: [
      ["plan", "A site survey before a quote", "We visit, understand how the space is used and check the wiring and rooms."],
      ["check", "Everything in writing", "Scope, devices and timeline in writing before any work starts."],
      ["pin", "Charges agreed first", "For sites outside Bengaluru, any travel charges are agreed with you before the visit."],
      ["globe", "Open standards", "KNX devices from many manufacturers share one bus, so your home isn't locked to a single brand."],
      ["bulb", "Honest pictures", "The photographs on this site are there for atmosphere. They do not show our customers or our completed projects. Example chats and plans are marked as examples."],
      ["shield", "No tracking on this site", "thalirone.com doesn't use cookies, analytics or advertising trackers."],
    ],
    workEyebrow: "How it works",
    workTitle: "How a project runs",
    servicesEyebrow: "Services",
    servicesTitle: "What we do",
    companyEyebrow: "The company",
    companyTitle: "Registered details",
    hoursLabel: "Working hours",
  },
  // Search titles and descriptions (step six of the brief). Titles stay near 60 characters and
  // descriptions near 155 so results are not cut short. {from} and {revival} are filled with
  // the live EKANI module price and the lowest Cinema Revival package price at build time, so
  // no price is ever typed here.
  seo: {
    "smart-home-cinema": {
      title: "KNX smart home & home cinema design",
      description: "KNX smart home design and programming: lights, AC, curtains and scenes you can also run by WhatsApp message, plus home cinemas calibrated with REW.",
    },
    "cinema-revival": {
      title: "Home theatre calibration & Cinema Revival",
      description: "Cinema Revival for the home theatre you already own: consultation, calibration, acoustic corrections and odour removal. Phone consultations from {revival}.",
    },
    "commercial-audio": {
      title: "Commercial audio, PA & acoustics",
      description: "Audio, PA, acoustics and building automation for offices, hospitals, colleges, auditoriums and halls in Karnataka, Tamil Nadu, Andhra Pradesh and Telangana.",
    },
    "business-software": {
      title: "EKANI: WhatsApp CRM for Indian businesses",
      description: "EKANI is a WhatsApp-first CRM for Indian businesses: shared inbox, leads, GST quotes and invoices, projects, service and AMC. Modules from {from}/month.",
    },
    services: {
      description: "What we do and how each job is priced: smart homes and commercial projects by written quote, Cinema Revival from {revival}, EKANI software by monthly module.",
    },
  },
  contact: {
    nextEyebrow: "What happens next",
    nextTitle: "After you message us",
    next: [
      ["You press send", "The form opens WhatsApp with your message ready. Nothing reaches us until you press send."],
      ["Our team replies", "On WhatsApp, in working hours:"],
      ["We agree the first step", "A site survey, a consultation or a demo. The scope and any charges are agreed with you before anything is scheduled."],
    ],
    faqEyebrow: "Before you message us",
    faqTitle: "Questions people ask first",
    faq: [
      ["smart-home-cinema", 1],
      ["smart-home-cinema", 0],
      ["smart-home-cinema", 2],
      ["cinema-revival", 0],
      ["commercial-audio", 3],
      ["business-software", 0],
    ],
  },
};
