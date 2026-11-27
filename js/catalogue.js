export const ACUITY_BASE_URL = 'https://180skinandaesthetics.as.me/schedule/2f191ede';
export const ACUITY_ALL_URL = 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/X19hbGxfXw%3D%3D';

export const CLINIC_INFO = {
  name: '180 Skin & Aesthetics',
  practitioner: 'Rachel',
  locations: ['King’s Cross', 'Baker Street'],
  locationNote: 'Walking distance from King’s Cross and Baker Street stations. The full clinic address is provided upon booking.',
  email: 'info@180skinaesthetics.com',
  whatsappDisplay: '07526276238',
  whatsappHref: 'https://wa.me/447526276238',
  ageRequirement: 'You must be 18 years and over to have a treatment.',
  paymentMethods: 'Bank transfer or contactless accepted for in-clinic payments.',
  camouflageEstimateUrl: 'https://bit.ly/ink-inkless'
};

export const CATEGORIES = [
  {
    index: '01',
    slug: '01-consultations',
    title: 'Consultations',
    acuityTitle: '01 - CONSULTATIONS',
    acuityUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/01%2520-%2520CONSULTATIONS',
    shortDesc: 'In-clinic skin assessments, £25 virtual skin reviews and mandatory new-client anti-wrinkle consultations.',
    intro: 'Start with a dedicated consultation to review your skin history, current routine and treatment suitability before booking clinical procedures.',
    prepLink: true,
    families: [
      {
        id: 'consultations-all',
        title: 'Consultation Options',
        subtitle: 'Choose between an in-clinic skin assessment, a video consultation, or the mandatory in-clinic anti-wrinkle assessment for new clients.',
        items: [
          {
            id: '82905856',
            name: 'In-Clinic Consultation',
            duration: '45 minutes',
            sessions: '1 session',
            price: '£50',
            priceType: 'Consultation fee / deposit',
            description: 'An in-person consultation at King’s Cross or Baker Street to assess your skin concerns and plan your treatment.',
            eligibility: 'Please bring the current skincare products you are using.',
            depositTerms: 'Deposit is redeemed towards a future treatment.',
            addons: [],
            comingSoon: false,
            bookingLabel: 'Book in-clinic consultation',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/01%2520-%2520CONSULTATIONS/appointment/82905856/calendar/12394679'
          },
          {
            id: '81157902',
            name: 'Virtual Consultation',
            duration: '30 minutes',
            sessions: '1 session',
            price: '£25',
            priceType: 'Consultation fee (non-refundable)',
            description: 'Chat with Rachel via video for an in-depth consultation covering your skin history, routine and a tailored plan. Video link is sent within 24 hours (please check your junk/spam folder).',
            eligibility: 'Open to new and returning clients seeking a tailored skincare and treatment plan.',
            depositTerms: 'Consultation fee is non-refundable but can be used towards a future treatment.',
            addons: [],
            comingSoon: false,
            bookingLabel: 'Book virtual consultation',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/01%2520-%2520CONSULTATIONS/appointment/81157902/calendar/12394679'
          },
          {
            id: '80509791',
            name: 'In-Clinic Anti-Wrinkle Consultation (New Clients)',
            duration: '30 minutes',
            sessions: '1 session',
            price: '£50',
            priceType: 'Consultation fee (non-refundable)',
            description: 'In-person clinical assessment required before any anti-wrinkle injections for new clients.',
            eligibility: 'Mandatory for all new clients receiving anti-wrinkle injections.',
            depositTerms: 'Consultation fee is non-refundable but redeemable towards your future treatment.',
            addons: [],
            comingSoon: false,
            bookingLabel: 'Book anti-wrinkle consultation',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/01%2520-%2520CONSULTATIONS/appointment/80509791/calendar/12394679'
          }
        ]
      }
    ]
  },
  {
    index: '02',
    slug: '02-camouflage',
    title: 'Scar & Stretch Mark Camouflage',
    acuityTitle: '02 - SCARS & STRETCH MARKS CAMOUFLAGE',
    acuityUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/02%2520-%2520SCARS%2520%2526%2520STRETCH%2520MARKS%2520CAMOUFLAGE',
    shortDesc: 'Inkless MCA needling and colour-matched ink camouflage tattoo for scars, stretch marks and pigment loss.',
    intro: 'All new clients require an in-person consultation first. Treatment cannot take place on the same day as the consultation and is scheduled for another day. Total treatment pricing depends on area, size and hours taken, quoted at consultation (estimate price list: https://bit.ly/ink-inkless).',
    prepLink: true,
    families: [
      {
        id: 'camouflage-consultation',
        title: 'Step 1 — New Client Consultation',
        subtitle: 'Required before booking Inkless MCA Needling or Ink Camouflage Tattoo. Includes assessment, and colour matching with a test patch for ink camouflage.',
        items: [
          {
            id: '81158393',
            name: 'Scar & Stretch Mark Camouflage Consultation',
            duration: '1 hour',
            sessions: '1 session',
            price: '£50',
            priceType: 'Non-refundable booking fee',
            description: 'Assessment for injury scars, surgical scars, stretch marks, burn scars, pigment loss, acne scars, toe corns and facial scars. Covers Inkless MCA Needling (repairing serum, no ink) and Ink Camouflage (colour-matched pigments + test patch).',
            eligibility: 'Mandatory for all new clients prior to treatment. Estimated price list: https://bit.ly/ink-inkless',
            depositTerms: '£50 non-refundable booking fee (clinic poster notes this cannot be transferred to any future booking).',
            addons: [],
            comingSoon: false,
            bookingLabel: 'Book a camouflage consultation',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/02%2520-%2520SCARS%2520%2526%2520STRETCH%2520MARKS%2520CAMOUFLAGE/appointment/81158393/calendar/12394679'
          }
        ]
      },
      {
        id: 'camouflage-treatments',
        title: 'Step 2 — Camouflage Treatments (Consultation Required)',
        subtitle: 'The £50 shown on treatment entries is a booking deposit to secure your appointment. The remainder of the fee, as quoted at consultation, is due on the day.',
        items: [
          {
            id: '81250016',
            name: 'Inkless MCA Needling for Scars & Stretch Marks',
            duration: '1 hour',
            sessions: 'Per session (quoted at consultation)',
            price: '£50',
            priceType: 'Booking deposit (balance due on the day)',
            description: 'Uses a repairing serum without ink to stimulate collagen and improve the appearance and texture of scarred or stretch-marked skin.',
            eligibility: 'Only book if you have already completed a consultation or prior treatment.',
            depositTerms: '£50 booking deposit required to secure your appointment; remainder of the quoted fee is due on the day.',
            addons: [],
            comingSoon: false,
            bookingLabel: 'Book £50 deposit in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/02%2520-%2520SCARS%2520%2526%2520STRETCH%2520MARKS%2520CAMOUFLAGE/appointment/81250016/calendar/12394679'
          },
          {
            id: '81249995',
            name: 'Ink Camouflage Tattoo for Scars & Stretch Marks',
            duration: '1 hour',
            sessions: 'Per session (quoted at consultation)',
            price: '£50',
            priceType: 'Booking deposit (balance due on the day)',
            description: 'Uses colour-matched pigments to reduce visual contrast and disguise scars, stretch marks or pigment loss.',
            eligibility: 'Only book if you have already completed a consultation (with colour matching & test patch) or prior treatment.',
            depositTerms: '£50 booking deposit required to secure your appointment; remainder of the quoted fee is due on the day.',
            addons: [],
            comingSoon: false,
            bookingLabel: 'Book £50 deposit in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/02%2520-%2520SCARS%2520%2526%2520STRETCH%2520MARKS%2520CAMOUFLAGE/appointment/81249995/calendar/12394679'
          }
        ]
      }
    ]
  },
  {
    index: '03',
    slug: '03-skin-boosters',
    title: 'Skin Boosters',
    acuityTitle: '03 - SKIN BOOSTERS',
    acuityUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/03%2520-%2520SKIN%2520BOOSTERS',
    shortDesc: 'Profhilo, face & neck polynucleotides, and targeted under-eye boosters for hydration, elasticity and texture.',
    intro: 'Injectable bio-remodelling and regenerative treatments grouped by product family so you can compare single sessions and multi-session courses.',
    prepLink: true,
    families: [
      {
        id: 'profhilo',
        title: 'Profhilo (Face, Neck & Hands)',
        subtitle: 'Pure hyaluronic acid injectable for dehydrated, crepey or lax skin. Under 24 hours typical downtime; 2 sessions spaced 4 weeks apart are recommended (results up to 6 months).',
        items: [
          {
            id: '81250757',
            name: 'Profhilo (1 Session)',
            duration: '20 minutes',
            sessions: '1 session',
            price: '£220',
            priceType: 'Single session',
            description: 'Intense hydration for face, neck or hands. Effects can be seen within 4 weeks; mild redness, swelling or bruising is common.',
            eligibility: 'Suitable for face, neck and hands.',
            depositTerms: 'Standard clinic booking terms apply (48-hour notice for changes).',
            addons: [],
            comingSoon: false,
            bookingLabel: 'Book in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/03%2520-%2520SKIN%2520BOOSTERS/appointment/81250757/calendar/12394679'
          },
          {
            id: '81250651',
            name: 'Profhilo (2 Sessions)',
            duration: '20 minutes',
            sessions: '2 sessions (4 weeks apart)',
            price: '£400',
            priceType: '2-session course',
            description: 'Recommended two-session Profhilo course for face, neck or hands, spaced 4 weeks apart (saves £40 vs two single sessions).',
            eligibility: 'Suitable for face, neck and hands.',
            depositTerms: 'Standard clinic booking terms apply (48-hour notice for changes).',
            addons: [],
            comingSoon: false,
            bookingLabel: 'Book course in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/03%2520-%2520SKIN%2520BOOSTERS/appointment/81250651/calendar/12394679'
          }
        ]
      },
      {
        id: 'polynucleotides-face-neck',
        title: 'Polynucleotides — Face & Neck',
        subtitle: 'Derived from PDRN/PN (salmon/trout DNA) to support skin regeneration, elasticity, fine lines and texture. Performed at 4-week intervals.',
        items: [
          {
            id: '81250644',
            name: 'Polynucleotides (1 Session)',
            duration: '1 hour',
            sessions: '1 session',
            price: '£200',
            priceType: 'Single session',
            description: 'Face and/or neck polynucleotide treatment for regeneration, elasticity and texture. For the eye area, select Under-Eye Polynucleotides below.',
            eligibility: 'Unsuitable if you have fish allergies.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: [],
            comingSoon: false,
            bookingLabel: 'Book in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/03%2520-%2520SKIN%2520BOOSTERS/appointment/81250644/calendar/12394679'
          },
          {
            id: '88728008',
            name: 'Polynucleotides (3 Sessions)',
            duration: '1 hour',
            sessions: '3 sessions (4-week intervals)',
            price: '£540',
            priceType: '3-session course',
            description: 'Three-session polynucleotide course for face and/or neck, scheduled at 4-week intervals.',
            eligibility: 'Unsuitable if you have fish allergies.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: [],
            comingSoon: false,
            bookingLabel: 'Book course in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/03%2520-%2520SKIN%2520BOOSTERS/appointment/88728008/calendar/12394679'
          }
        ]
      },
      {
        id: 'eye-boosters',
        title: 'Under-Eye Skin Boosters & Polynucleotides',
        subtitle: 'Targeted non-filler under-eye treatments for hollowing, dark circles, pigmentation and dehydration.',
        items: [
          {
            id: '81251006',
            name: 'Polynucleotides — Under Eyes (1 Session)',
            duration: '30 minutes',
            sessions: '1 session',
            price: '£175',
            priceType: 'Single session',
            description: 'Targets moderate to severe under-eye pigmentation, dehydration and hollowness. Performed at 4-week intervals.',
            eligibility: 'Unsuitable if you have fish allergies.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: [],
            comingSoon: false,
            bookingLabel: 'Book in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/03%2520-%2520SKIN%2520BOOSTERS/appointment/81251006/calendar/12394679'
          },
          {
            id: '81250229',
            name: 'Polynucleotides — Under Eyes (3 Sessions)',
            duration: '30 minutes',
            sessions: '3 sessions (4-week intervals)',
            price: '£450',
            priceType: '3-session course',
            description: 'Three-session under-eye polynucleotide course, scheduled at 4-week intervals.',
            eligibility: 'Unsuitable if you have fish allergies.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: [],
            comingSoon: false,
            bookingLabel: 'Book course in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/03%2520-%2520SKIN%2520BOOSTERS/appointment/81250229/calendar/12394679'
          },
          {
            id: '99738075',
            name: 'Under Eye Skin Booster (2 Sessions)',
            duration: '30 minutes',
            sessions: '2 sessions (3 weeks apart)',
            price: '£250',
            priceType: '2-session course',
            description: 'Uses Jalupro or Sunekos to stimulate collagen for slight hollowing, eye bags or structural concerns without causing puffiness (not a filler).',
            eligibility: 'Minimum of 2 sessions required, spaced 3 weeks apart.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: [],
            comingSoon: false,
            bookingLabel: 'Book course in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/03%2520-%2520SKIN%2520BOOSTERS/appointment/99738075/calendar/12394679'
          }
        ]
      }
    ]
  },
  {
    index: '04',
    slug: '04-skin-correction',
    title: 'Skin Correction — Acne, Pigmentation, Rosacea & Texture',
    acuityTitle: '04 - SKIN CORRECTION (ACNE, PIGMENTATION, ROSACEA, TEXTURE)',
    acuityUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/04%2520-%2520SKIN%2520CORRECTION%2520(ACNE%252C%2520PIGMENTATION%252C%2520ROSACEA%252C%2520TEXTURE)',
    shortDesc: 'Reset Facial, Level 1–3 chemical peels and microneedling courses with optional exosomes, PRP or BioRePeel.',
    intro: 'Corrective facials, tiered chemical peels (distinguished by peel strength and session count) and collagen-inducing microneedling. Review pre-treatment skin prep guidance before booking.',
    prepLink: true,
    families: [
      {
        id: 'facials-pores',
        title: 'Reset Facial & Pore Care',
        subtitle: 'Non-peel options for hydration, dullness and enlarged pores.',
        items: [
          {
            id: '83494485',
            name: 'Reset Facial (1 Session)',
            duration: '45 minutes',
            sessions: '1 session',
            price: '£70',
            priceType: 'Single session',
            description: 'Gentle rejuvenation with no downtime, ideal if your skin is not ready for chemical peels. Includes double cleanse, enzyme exfoliation, extractions (if needed), and soothing mask or LED mask.',
            eligibility: 'Suitable for most skin types; no downtime.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: [],
            comingSoon: false,
            bookingLabel: 'Book in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/04%2520-%2520SKIN%2520CORRECTION%2520(ACNE%252C%2520PIGMENTATION%252C%2520ROSACEA%252C%2520TEXTURE)/appointment/83494485/calendar/12394679'
          },
          {
            id: '97171503',
            name: 'Pore Refiner',
            duration: '30 minutes',
            sessions: '2 treatments every 3 months',
            price: '£475',
            priceType: 'Listed fee',
            description: 'Targeted treatment for enlarged pores. Two treatments required every 3 months.',
            eligibility: 'Currently listed as Coming Soon — online booking on this site is paused pending owner confirmation.',
            depositTerms: 'Not yet open for direct site booking.',
            addons: [],
            comingSoon: true,
            bookingLabel: 'Coming Soon',
            bookingUrl: ''
          }
        ]
      },
      {
        id: 'peel-level-1',
        title: 'Chemical Peel — Level 1 (Gentle AHA/BHA)',
        subtitle: 'Peel strength: Level 1. Mild acne and hyperpigmentation without downtime, or an entry point before Level 2/3 peels. 4 sessions every 2–4 weeks recommended.',
        items: [
          {
            id: '81248818',
            name: 'Chemical Peel — Level 1 (1 Session)',
            duration: '1 hour',
            sessions: '1 session',
            price: '£120',
            priceType: 'Single session',
            description: 'Gentle AHA/BHA blend to brighten, renew and exfoliate. Includes cleanse, extractions (if needed), peel and soothing mask.',
            eligibility: 'Stop all acids and retinoids prior to treatment (see Before Your Visit).',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: ['Neck Add-on (+15 mins): £30'],
            comingSoon: false,
            bookingLabel: 'Book in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/04%2520-%2520SKIN%2520CORRECTION%2520(ACNE%252C%2520PIGMENTATION%252C%2520ROSACEA%252C%2520TEXTURE)/appointment/81248818/calendar/12394679'
          },
          {
            id: '81251563',
            name: 'Chemical Peel — Level 1 (3 Sessions)',
            duration: '1 hour',
            sessions: '3 sessions',
            price: '£320',
            priceType: '3-session course',
            description: 'Course of three Level 1 gentle AHA/BHA peels for progressive brightening and mild acne support.',
            eligibility: 'Stop all acids and retinoids prior to treatment.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: ['Neck Add-on — 3 Treatments (+15 mins): £150'],
            comingSoon: false,
            bookingLabel: 'Book course in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/04%2520-%2520SKIN%2520CORRECTION%2520(ACNE%252C%2520PIGMENTATION%252C%2520ROSACEA%252C%2520TEXTURE)/appointment/81251563/calendar/12394679'
          }
        ]
      },
      {
        id: 'peel-level-2',
        title: 'Chemical Peel — Level 2 (BioRePeel)',
        subtitle: 'Peel strength: Level 2. Two-phase BioRePeel for moderate acne, stubborn pigmentation, acne scars and enlarged pores. 4–6 sessions every 2–4 weeks recommended.',
        items: [
          {
            id: '81241902',
            name: 'Chemical Peel — Level 2 (1 Session)',
            duration: '45 minutes',
            sessions: '1 session',
            price: '£150',
            priceType: 'Single session',
            description: 'Increases cellular turnover and stimulates collagen and elastin production to reduce pigmentation, acne, scarring and enlarged pores.',
            eligibility: 'Stop all acids and retinoids prior to treatment.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: ['Neck Add-on (+15 mins): £30'],
            comingSoon: false,
            bookingLabel: 'Book in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/04%2520-%2520SKIN%2520CORRECTION%2520(ACNE%252C%2520PIGMENTATION%252C%2520ROSACEA%252C%2520TEXTURE)/appointment/81241902/calendar/12394679'
          },
          {
            id: '81251531',
            name: 'Chemical Peel — Level 2 (3 Sessions)',
            duration: '1 hour',
            sessions: '3 sessions',
            price: '£400',
            priceType: '3-session course',
            description: 'Course of three Level 2 BioRePeel treatments targeting moderate acne, pigmentation and skin texture.',
            eligibility: 'Stop all acids and retinoids prior to treatment.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: ['Neck Add-on — 3 Treatments (+15 mins): £150'],
            comingSoon: false,
            bookingLabel: 'Book course in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/04%2520-%2520SKIN%2520CORRECTION%2520(ACNE%252C%2520PIGMENTATION%252C%2520ROSACEA%252C%2520TEXTURE)/appointment/81251531/calendar/12394679'
          }
        ]
      },
      {
        id: 'peel-level-3',
        title: 'Chemical Peel — Level 3 (The Perfect Peel Superblend)',
        subtitle: 'Peel strength: Level 3. Advanced peel for acne, acne scarring, rosacea, melasma, hyperpigmentation and sun damage. Includes home care kit; mild–moderate peeling days 3–7.',
        items: [
          {
            id: '81238197',
            name: 'Chemical Peel — Level 3 (1 Session)',
            duration: '30 minutes',
            sessions: '1 session',
            price: '£210',
            priceType: 'Single session',
            description: 'The Perfect Peel Superblend. Peeling begins day 3–4, completes around day 7, with full results after 28 days. Includes home care kit; 3 sessions recommended.',
            eligibility: 'Advanced peel: only suitable for clients who have tried other peels and have prepped their skin.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: [],
            comingSoon: false,
            bookingLabel: 'Book in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/04%2520-%2520SKIN%2520CORRECTION%2520(ACNE%252C%2520PIGMENTATION%252C%2520ROSACEA%252C%2520TEXTURE)/appointment/81238197/calendar/12394679'
          },
          {
            id: '81498968',
            name: 'Chemical Peel — Level 3 (3 Sessions)',
            duration: '30 minutes',
            sessions: '3 sessions',
            price: '£580',
            priceType: '3-session course',
            description: 'Recommended three-session course of The Perfect Peel Superblend, including home care kit.',
            eligibility: 'Advanced peel: only suitable for clients who have tried other peels and have prepped their skin.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: [],
            comingSoon: false,
            bookingLabel: 'Book course in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/04%2520-%2520SKIN%2520CORRECTION%2520(ACNE%252C%2520PIGMENTATION%252C%2520ROSACEA%252C%2520TEXTURE)/appointment/81498968/calendar/12394679'
          }
        ]
      },
      {
        id: 'microneedling',
        title: 'Microneedling (Hyaluronic Acid Base + Optional Add-Ons)',
        subtitle: 'Controlled micro-injuries to stimulate collagen and elastin for acne scars, scars, fine lines, uneven tone and texture.',
        items: [
          {
            id: '81251805',
            name: 'Microneedling (1 Session)',
            duration: '1 hour',
            sessions: '1 session',
            price: '£120',
            priceType: 'Single session',
            description: 'Includes hyaluronic acid glide. Optional boosters can be selected as add-ons inside Acuity.',
            eligibility: 'Review pre-treatment skincare stop windows before booking.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: ['+ BioRePeel: +£40', '+ Exosomes: +£80', '+ PRP: +£80'],
            comingSoon: false,
            bookingLabel: 'Book in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/04%2520-%2520SKIN%2520CORRECTION%2520(ACNE%252C%2520PIGMENTATION%252C%2520ROSACEA%252C%2520TEXTURE)/appointment/81251805/calendar/12394679'
          },
          {
            id: '97171244',
            name: 'Microneedling (3 Sessions)',
            duration: '1 hour',
            sessions: '3 sessions',
            price: '£320',
            priceType: '3-session course',
            description: 'Course of three microneedling sessions with hyaluronic acid. Optional x3 add-ons available during booking.',
            eligibility: 'Review pre-treatment skincare stop windows before booking.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: ['+ Exosomes x3: +£200', '+ PRP x3: +£200', '+ BioRePeel x3: +£120', '+ Skin Booster x3: +£25'],
            comingSoon: false,
            bookingLabel: 'Book course in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/04%2520-%2520SKIN%2520CORRECTION%2520(ACNE%252C%2520PIGMENTATION%252C%2520ROSACEA%252C%2520TEXTURE)/appointment/97171244/calendar/12394679'
          },
          {
            id: '97171306',
            name: 'Microneedling (6 Sessions)',
            duration: '1 hour',
            sessions: '6 sessions',
            price: '£640',
            priceType: '6-session course',
            description: 'Course of six microneedling sessions with hyaluronic acid. Optional x6 add-ons available during booking.',
            eligibility: 'Review pre-treatment skincare stop windows before booking.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: ['+ Exosomes x6: +£200', '+ PRP x6: +£400', '+ BioRePeel x6: +£240', '+ Skin Booster x6: +£100'],
            comingSoon: false,
            bookingLabel: 'Book course in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/04%2520-%2520SKIN%2520CORRECTION%2520(ACNE%252C%2520PIGMENTATION%252C%2520ROSACEA%252C%2520TEXTURE)/appointment/97171306/calendar/12394679'
          }
        ]
      }
    ]
  },
  {
    index: '05',
    slug: '05-hair-loss',
    title: 'Hair Loss & Thinning',
    acuityTitle: '05 - HAIR LOSS/THINNING',
    acuityUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/05%2520-%2520HAIR%2520LOSS%2FTHINNING',
    shortDesc: 'Two distinct scalp restoration pathways: Exosomes scalp therapy and autologous PRP/PRF hair treatments.',
    intro: 'Exosomes and PRP/PRF are separate treatment families with different preparation requirements and add-on options. Compare 1, 3 and 6-session courses below.',
    prepLink: true,
    families: [
      {
        id: 'hair-exosomes',
        title: 'Exosomes Scalp Therapy',
        subtitle: 'Revitalises the scalp, restores follicle function and nourishes dormant follicles for men and women with early to moderate hair thinning. 6 sessions recommended for optimal results.',
        items: [
          {
            id: '82877843',
            name: 'Exosomes (1 Session)',
            duration: '45 minutes',
            sessions: '1 session',
            price: '£200',
            priceType: 'Single session',
            description: 'Single exosome scalp treatment to nourish follicles and support hair density.',
            eligibility: 'Ideal for early to moderate thinning in men and women.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: [],
            comingSoon: false,
            bookingLabel: 'Book in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/05%2520-%2520HAIR%2520LOSS%2FTHINNING/appointment/82877843/calendar/12394679'
          },
          {
            id: '97171166',
            name: 'Exosomes (3 Sessions)',
            duration: '45 minutes',
            sessions: '3 sessions',
            price: '£540',
            priceType: '3-session course',
            description: 'Three-session exosome course to support follicle reactivation and scalp health.',
            eligibility: 'Ideal for early to moderate thinning in men and women.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: [],
            comingSoon: false,
            bookingLabel: 'Book course in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/05%2520-%2520HAIR%2520LOSS%2FTHINNING/appointment/97171166/calendar/12394679'
          },
          {
            id: '97171196',
            name: 'Exosomes (6 Sessions)',
            duration: '45 minutes',
            sessions: '6 sessions',
            price: '£850',
            priceType: '6-session course',
            description: 'Recommended full six-session exosome scalp course for optimal hair density results.',
            eligibility: 'Ideal for early to moderate thinning in men and women.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: [],
            comingSoon: false,
            bookingLabel: 'Book course in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/05%2520-%2520HAIR%2520LOSS%2FTHINNING/appointment/97171196/calendar/12394679'
          }
        ]
      },
      {
        id: 'hair-prp-prf',
        title: 'PRP / PRF Scalp Therapy',
        subtitle: 'Uses a small blood sample to separate growth-factor-rich plasma and inject it into the scalp. 3–6 monthly treatments followed by twice-yearly maintenance.',
        items: [
          {
            id: '97675865',
            name: 'PRF / PRP (1 Session)',
            duration: '30 minutes',
            sessions: '1 session',
            price: '£200',
            priceType: 'Single session',
            description: 'Autologous plasma scalp treatment to speed up tissue repair, increase hair density and reduce hair loss.',
            eligibility: '24 hrs prior: avoid smoking, anti-inflammatories, caffeine and alcohol; wash hair 24 hrs prior; eat well and hydrate.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: ['Biotin: +£15'],
            comingSoon: false,
            bookingLabel: 'Book in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/05%2520-%2520HAIR%2520LOSS%2FTHINNING/appointment/97675865/calendar/12394679'
          },
          {
            id: '81249561',
            name: 'PRP / PRF (3 Sessions)',
            duration: '45 minutes',
            sessions: '3 sessions (monthly)',
            price: '£540',
            priceType: '3-session course',
            description: 'Three monthly PRP/PRF scalp sessions with optional Biotin, Hair Exosomes or Hair Vitamins add-ons.',
            eligibility: '24 hrs prior: avoid smoking, anti-inflammatories, caffeine and alcohol; wash hair 24 hrs prior; eat well and hydrate.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: ['Biotin: +£15', 'Hair Biotin: +£30', 'Hair Exosomes: +£30', 'Hair Vitamins: +£30'],
            comingSoon: false,
            bookingLabel: 'Book course in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/05%2520-%2520HAIR%2520LOSS%2FTHINNING/appointment/81249561/calendar/12394679'
          },
          {
            id: '81510677',
            name: 'PRP / PRF — 6 Treatments (6 Sessions)',
            duration: '45 minutes',
            sessions: '6 sessions (monthly)',
            price: '£850',
            priceType: '6-session course',
            description: 'Full six-session monthly PRP/PRF scalp course with optional Biotin, Hair Exosomes or Hair Vitamins add-ons.',
            eligibility: '24 hrs prior: avoid smoking, anti-inflammatories, caffeine and alcohol; wash hair 24 hrs prior; eat well and hydrate.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: ['Biotin: +£15', 'Hair Biotin: +£30', 'Hair Exosomes: +£30', 'Hair Vitamins: +£30'],
            comingSoon: false,
            bookingLabel: 'Book course in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/05%2520-%2520HAIR%2520LOSS%2FTHINNING/appointment/81510677/calendar/12394679'
          }
        ]
      }
    ]
  },
  {
    index: '06',
    slug: '06-anti-wrinkle',
    title: 'Anti-Wrinkle Injections',
    acuityTitle: '06 - ANTI-WRINKLE INJECTIONS',
    acuityUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/06%2520-%2520ANTI-WRINKLE%2520INJECTIONS',
    shortDesc: '1, 2 and 3 area facial line relaxation alongside brow lift, nose tip lift, masseter slimming and hyperhidrosis.',
    intro: 'Important for new clients: Category 01 states that all new clients receiving anti-wrinkle injections are required to attend an In-Clinic Anti-Wrinkle Consultation (£50, 30 mins) first.',
    prepLink: false,
    families: [
      {
        id: 'anti-wrinkle-areas',
        title: 'Facial Areas (1, 2 & 3 Areas)',
        subtitle: 'Uses Botulinum Toxin to relax muscle movement across forehead, glabella, crow’s feet or bunny lines.',
        items: [
          {
            id: '81168143',
            name: 'Anti-Wrinkle Injections (1 Area)',
            duration: '30 minutes',
            sessions: '1 session',
            price: '£120',
            priceType: 'Single treatment',
            description: 'Targeted muscle relaxation for one upper-face area to soften dynamic creases.',
            eligibility: 'New clients must attend an In-Clinic Anti-Wrinkle Consultation (£50) first.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: ['Bunny Lines (+5 mins): +£30', 'Jelly Roll (+5 mins): +£30'],
            comingSoon: false,
            bookingLabel: 'Book in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/06%2520-%2520ANTI-WRINKLE%2520INJECTIONS/appointment/81168143/calendar/12394679'
          },
          {
            id: '81168326',
            name: 'Anti-Wrinkle Injections (2 Areas)',
            duration: '30 minutes',
            sessions: '1 session',
            price: '£160',
            priceType: 'Single treatment',
            description: 'Covers two areas from forehead, glabella, crow’s feet or bunny lines.',
            eligibility: 'New clients must attend an In-Clinic Anti-Wrinkle Consultation (£50) first.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: ['Bunny Lines (+5 mins): +£30', 'Jelly Roll (+5 mins): +£30'],
            comingSoon: false,
            bookingLabel: 'Book in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/06%2520-%2520ANTI-WRINKLE%2520INJECTIONS/appointment/81168326/calendar/12394679'
          },
          {
            id: '97173788',
            name: 'Anti-Wrinkle Injections (3 Areas)',
            duration: '45 minutes',
            sessions: '1 session',
            price: '£200',
            priceType: 'Single treatment',
            description: 'Covers forehead, crow’s feet and glabella.',
            eligibility: 'New clients must attend an In-Clinic Anti-Wrinkle Consultation (£50) first.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: ['Bunny Lines (+5 mins): +£30', 'Jelly Roll (+5 mins): +£30'],
            comingSoon: false,
            bookingLabel: 'Book in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/06%2520-%2520ANTI-WRINKLE%2520INJECTIONS/appointment/97173788/calendar/12394679'
          }
        ]
      },
      {
        id: 'anti-wrinkle-targeted',
        title: 'Targeted & Specialist Applications',
        subtitle: 'Focused Botulinum Toxin treatments for lifting, jaw clenching and excessive underarm sweating.',
        items: [
          {
            id: '97174152',
            name: 'Brow Lift',
            duration: '20 minutes',
            sessions: '1 session',
            price: '£150',
            priceType: 'Single treatment',
            description: 'Quick procedure to soften dynamic brow wrinkles and subtly elevate the brows.',
            eligibility: 'New clients require an In-Clinic Anti-Wrinkle Consultation first.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: ['Bunny Lines (+5 mins): +£30', 'Jelly Roll (+5 mins): +£30'],
            comingSoon: false,
            bookingLabel: 'Book in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/06%2520-%2520ANTI-WRINKLE%2520INJECTIONS/appointment/97174152/calendar/12394679'
          },
          {
            id: '100343128',
            name: 'Nose Tip Lift',
            duration: '15 minutes',
            sessions: '1 session',
            price: '£150',
            priceType: 'Single treatment',
            description: 'Targets the muscles of a droopy nose tip for a more lifted appearance. Typically lasts 2–4 months.',
            eligibility: 'New clients require an In-Clinic Anti-Wrinkle Consultation first.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: [],
            comingSoon: false,
            bookingLabel: 'Book in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/06%2520-%2520ANTI-WRINKLE%2520INJECTIONS/appointment/100343128/calendar/12394679'
          },
          {
            id: '97174058',
            name: 'Masseter / Jaw Slimming',
            duration: '30 minutes',
            sessions: '1 session',
            price: '£350',
            priceType: 'Single treatment',
            description: 'Relieves teeth clenching or grinding and helps contour the jawline. Full results within 1 week; usually lasts 3–4 months.',
            eligibility: 'New clients require an In-Clinic Anti-Wrinkle Consultation first.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: ['Bunny Lines (+5 mins): +£30', 'Jelly Roll (+5 mins): +£30'],
            comingSoon: false,
            bookingLabel: 'Book in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/06%2520-%2520ANTI-WRINKLE%2520INJECTIONS/appointment/97174058/calendar/12394679'
          },
          {
            id: '81167701',
            name: 'Hyperhidrosis (Underarm Sweating)',
            duration: '30 minutes',
            sessions: '1 session',
            price: '£450',
            priceType: 'Single treatment',
            description: 'Blocks nerve signals to sweat glands to reduce excessive underarm sweating. Noticeable within 1 week; lasts several months.',
            eligibility: 'New clients require an In-Clinic Anti-Wrinkle Consultation first.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: ['Bunny Lines (+5 mins): +£30', 'Jelly Roll (+5 mins): +£30'],
            comingSoon: false,
            bookingLabel: 'Book in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/06%2520-%2520ANTI-WRINKLE%2520INJECTIONS/appointment/81167701/calendar/12394679'
          }
        ]
      }
    ]
  },
  {
    index: '07',
    slug: '07-body',
    title: 'Body Treatments',
    acuityTitle: '07 - BODY',
    acuityUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/07%2520-%2520BODY',
    shortDesc: 'BioRePeel BODY courses for uneven tone, hyperpigmentation and back acne, plus upcoming intimate lightening.',
    intro: 'Biphasic body peels suitable for all skin tones across the back, knees, underarms, inner thighs, hands, knuckles, toes and buttocks.',
    prepLink: true,
    families: [
      {
        id: 'biorepeel-body',
        title: 'BioRePeelCl3 BODY (50% TCA)',
        subtitle: 'Biostimulating, revitalising body peel for uneven tone, hyperpigmentation, dullness and back acne. 6 sessions every 2 weeks recommended.',
        items: [
          {
            id: '100305937',
            name: 'BioRePeel — BODY (3 Sessions)',
            duration: '30 minutes',
            sessions: '3 sessions (every 2 weeks)',
            price: '£475',
            priceType: '3-session course',
            description: 'Suitable for all skin tones across back, knees, underarms, inner thighs, hands, knuckles, toes and buttocks. Mild peeling, dryness and flaking may occur.',
            eligibility: 'Suitable for all skin tones.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: [],
            comingSoon: false,
            bookingLabel: 'Book course in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/07%2520-%2520BODY/appointment/100305937/calendar/12394679'
          },
          {
            id: '100305964',
            name: 'BioRePeel — BODY (6 Sessions)',
            duration: '30 minutes',
            sessions: '6 sessions (every 2 weeks)',
            price: '£800',
            priceType: '6-session course',
            description: 'Recommended six-session BioRePeel BODY course for comprehensive tone and texture improvement.',
            eligibility: 'Suitable for all skin tones.',
            depositTerms: 'Standard clinic booking terms apply.',
            addons: [],
            comingSoon: false,
            bookingLabel: 'Book course in Acuity',
            bookingUrl: 'https://180skinandaesthetics.as.me/schedule/2f191ede/category/07%2520-%2520BODY/appointment/100305964/calendar/12394679'
          }
        ]
      },
      {
        id: 'body-upcoming',
        title: 'Upcoming Body Treatments',
        subtitle: 'Treatments marked Coming Soon on the clinic schedule.',
        items: [
          {
            id: '97169525',
            name: 'Intimate Lightening',
            duration: '45 minutes',
            sessions: 'Listed service',
            price: '£600',
            priceType: 'Listed fee',
            description: 'For discoloured underarms, inner thighs and bikini areas.',
            eligibility: 'Currently listed as Coming Soon — online booking on this site is paused pending owner confirmation.',
            depositTerms: 'Not yet open for direct site booking.',
            addons: [],
            comingSoon: true,
            bookingLabel: 'Coming Soon',
            bookingUrl: ''
          }
        ]
      }
    ]
  }
];

export function getCategoryBySlug(slug) {
  return CATEGORIES.find((c) => c.slug === slug) || null;
}

export function getAllAppointments() {
  const list = [];
  for (const cat of CATEGORIES) {
    for (const fam of cat.families) {
      for (const item of fam.items) {
        list.push({
          ...item,
          categorySlug: cat.slug,
          categoryTitle: cat.title,
          categoryIndex: cat.index,
          familyTitle: fam.title
        });
      }
    }
  }
  return list;
}

export function getAppointmentById(id) {
  return getAllAppointments().find((item) => item.id === String(id)) || null;
}
