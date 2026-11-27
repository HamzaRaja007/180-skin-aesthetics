import {
  CATEGORIES,
  CLINIC_INFO,
  getAllAppointments,
  getAppointmentById,
  getCategoryBySlug
} from './catalogue.js';

const main = document.getElementById('main-content');
const menuToggle = document.getElementById('menu-toggle');
const mobileDrawer = document.getElementById('mobile-drawer');
const bookingModal = document.getElementById('booking-modal');

const TIME_SLOTS = ['10:00', '11:15', '12:30', '14:00', '15:30', '17:00', '18:15'];

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function parsePriceNumber(priceStr = '£0') {
  const num = Number(String(priceStr).replace(/[^0-9.]/g, ''));
  return Number.isFinite(num) ? num : 0;
}

function parseAddonOption(addonStr) {
  // Format e.g. "Neck Add-on (+15 mins): £30" or "+ BioRePeel: +£40"
  const parts = addonStr.split(':');
  const label = parts[0].replace(/^\+\s*/, '').trim();
  const priceMatch = addonStr.match(/£(\d+(?:\.\d+)?)/);
  const price = priceMatch ? Number(priceMatch[1]) : 0;
  return { label, price, raw: addonStr };
}

function getUpcomingDates(count = 14) {
  const dates = [];
  const fmt = new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
  const base = new Date();
  for (let i = 1; i <= count; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    dates.push({
      iso: d.toISOString().slice(0, 10),
      label: fmt.format(d)
    });
  }
  return dates;
}

function renderEditorialPhoto({ src, alt, caption, variant = 'hero', eager = false }) {
  const loadingAttr = eager ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"';
  return `
    <figure class="editorial-photo editorial-photo--${escapeHtml(variant)}">
      <img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" ${loadingAttr}>
      ${caption ? `<figcaption>${escapeHtml(caption)}</figcaption>` : ''}
    </figure>
  `;
}

function formatButtonLabel(item) {
  if (item.bookingLabel.includes('consultation')) return item.bookingLabel;
  if (item.priceType.toLowerCase().includes('deposit')) return 'Book £50 deposit';
  if (item.bookingLabel.toLowerCase().includes('course')) return 'Book course';
  return 'Book appointment';
}

function renderTreatmentCard(item) {
  const isSoon = Boolean(item.comingSoon);
  return `
    <article class="treatment-card" id="appt-${escapeHtml(item.id)}">
      <div>
        <div class="treatment-card-head">
          <h4 class="treatment-card-title">${escapeHtml(item.name)}</h4>
          ${isSoon ? '<span class="badge badge-soon">Coming Soon</span>' : ''}
          ${!isSoon && item.priceType.toLowerCase().includes('deposit') ? '<span class="badge badge-deposit">Deposit Only</span>' : ''}
        </div>

        <div class="treatment-meta-row">
          <span><strong>Duration:</strong> ${escapeHtml(item.duration)}</span>
          <span><strong>Sessions:</strong> ${escapeHtml(item.sessions)}</span>
        </div>

        <p class="treatment-desc">${escapeHtml(item.description)}</p>

        ${item.eligibility ? `<p class="treatment-prereq"><strong>Eligibility &amp; prep:</strong> ${escapeHtml(item.eligibility)}</p>` : ''}
        ${item.addons && item.addons.length ? `<p class="treatment-addons"><strong>Optional add-ons:</strong> ${escapeHtml(item.addons.join(' · '))}</p>` : ''}
      </div>

      <div class="treatment-card-aside">
        <div>
          <div class="price-figure">${escapeHtml(item.price)}</div>
          <div class="price-label">${escapeHtml(item.priceType)}</div>
        </div>

        ${
          isSoon
            ? `<span class="badge badge-soon" aria-label="Coming soon — booking unavailable">Booking paused — Coming Soon</span>`
            : `<button type="button" class="btn btn-primary btn-sm" data-book-id="${escapeHtml(item.id)}">
                ${escapeHtml(formatButtonLabel(item))}
              </button>`
        }
        <span class="handoff-note">${escapeHtml(item.depositTerms)}</span>
      </div>
    </article>
  `;
}

function renderHome() {
  const consultCat = getCategoryBySlug('01-consultations');
  const consultItems = consultCat ? consultCat.families[0].items : [];

  main.innerHTML = `
    <!-- 1. Header & Hero -->
    <section class="hero-section" id="top" aria-labelledby="hero-heading">
      <div class="container hero-grid">
        <div>
          <div class="hero-locations">
            <span>King’s Cross</span>
            <span aria-hidden="true">&middot;</span>
            <span>Baker Street, London</span>
          </div>
          <h1 id="hero-heading" class="hero-title">Specialist skin treatments in London.</h1>
          <p class="hero-lead">
            Evidence-led care with Rachel for scars, stretch marks, pigmentation and skin texture — tailored in person or online.
          </p>
          <div class="hero-actions">
            <a href="#explore-treatments" class="btn btn-secondary">Explore treatments</a>
            <a href="#find-consultation" class="btn btn-primary">Book a consultation</a>
          </div>
        </div>

        <div>
          ${renderEditorialPhoto({
            src: 'assets/images/hero-cryo-facial.jpg',
            alt: 'Practitioner performing a soothing cryoglobe facial treatment at 180 Skin & Aesthetics',
            caption: '180 Skin & Aesthetics — King’s Cross & Baker Street, London.',
            variant: 'hero',
            eager: true
          })}
        </div>
      </div>
    </section>

    <!-- 2. Explore Treatments -->
    <section class="section" id="explore-treatments" aria-labelledby="explore-heading">
      <div class="container">
        <div class="section-header-row">
          <div>
            <p class="eyebrow">Treatment Menu</p>
            <h2 id="explore-heading" class="section-title">Explore treatments</h2>
          </div>
          <a href="#treatments" class="btn btn-ghost btn-sm">View all appointments</a>
        </div>

        <div class="explore-layout">
          <ol class="treatment-index-list">
            ${CATEGORIES.map((cat) => {
              const count = cat.families.reduce((sum, f) => sum + f.items.length, 0);
              return `
                <li class="treatment-index-item">
                  <a href="#category/${escapeHtml(cat.slug)}" class="treatment-index-link">
                    <span class="index-num">${escapeHtml(cat.index)}</span>
                    <span>
                      <span class="index-title">${escapeHtml(cat.title)}</span>
                      <span class="index-desc">${escapeHtml(cat.shortDesc)}</span>
                    </span>
                    <span class="index-arrow">${count} options &rarr;</span>
                  </a>
                </li>
              `;
            }).join('')}
          </ol>

          <div>
            ${renderEditorialPhoto({
              src: 'assets/images/treatment-peel-mask.jpg',
              alt: 'Gloved practitioner applying a calming facial mask following corrective skin treatment',
              caption: 'Browse by concern or compare all 40 appointments directly.',
              variant: 'treatment'
            })}
          </div>
        </div>
      </div>
    </section>

    <!-- 3. Scar & Stretch Mark Camouflage (Dark Specialty Feature) -->
    <section class="section dark-section" id="camouflage-feature" aria-labelledby="camouflage-heading">
      <div class="container">
        <div class="camouflage-header" style="display: grid; grid-template-columns: 1fr; gap: 1.75rem; max-width: none;">
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem; align-items: center;">
            <div>
              <p class="eyebrow">Signature Specialty</p>
              <h2 id="camouflage-heading" class="section-title">Scar and stretch mark camouflage</h2>
              <p class="camouflage-lead">
                Restorative paramedical treatments for injury scars, surgical scars, stretch marks, burn scars, acne scars and pigment loss.
              </p>
            </div>
            <div>
              ${renderEditorialPhoto({
                src: 'assets/images/camouflage-mca.jpg',
                alt: 'Practitioner performing precision MCA needling for scar and stretch mark revision',
                caption: 'In-clinic Inkless MCA Needling & colour-matched camouflage.',
                variant: 'camouflage'
              })}
            </div>
          </div>
        </div>

        <div class="camouflage-split">
          <article class="camouflage-card">
            <h3>Inkless MCA Needling</h3>
            <p>
              Uses a repairing serum without ink to stimulate natural collagen remodelling and improve the texture and tone of damaged skin.
            </p>
            <span class="deposit-callout">Treatment entry: £50 booking deposit (remainder quoted at consultation)</span>
          </article>

          <article class="camouflage-card">
            <h3>Ink Camouflage Tattoo</h3>
            <p>
              Uses custom colour-matched pigments to soften visual contrast and disguise scars, stretch marks or areas of pigment loss.
            </p>
            <span class="deposit-callout">Treatment entry: £50 booking deposit (remainder quoted at consultation)</span>
          </article>
        </div>

        <ol class="journey-steps" aria-label="Camouflage booking journey">
          <li>
            <span class="journey-step-num">01</span>
            <span class="journey-step-text"><strong>In-person consultation:</strong> All new clients attend a 1-hour assessment (£50).</span>
          </li>
          <li>
            <span class="journey-step-num">02</span>
            <span class="journey-step-text"><strong>Colour match &amp; test patch:</strong> Included during consultation for ink camouflage.</span>
          </li>
          <li>
            <span class="journey-step-num">03</span>
            <span class="journey-step-text"><strong>Bespoke quote:</strong> Rachel quotes based on area, size and hours required.</span>
          </li>
          <li>
            <span class="journey-step-num">04</span>
            <span class="journey-step-text"><strong>Treatment day:</strong> Scheduled on another day (never the same day as consultation).</span>
          </li>
        </ol>

        <div class="camouflage-actions">
          <button type="button" class="btn btn-on-dark" data-book-id="81158393">
            Book a camouflage consultation
          </button>
          <a href="#category/02-camouflage" class="btn btn-secondary" style="border-color: var(--ink-on-dark-muted); color: var(--ink-on-dark);">
            View camouflage details
          </a>
          <span class="camouflage-note">
            Note: The £50 shown on treatment entries is a booking deposit, not the full treatment price.
          </span>
        </div>
      </div>
    </section>

    <!-- 4. Find the Right Consultation -->
    <section class="section" id="find-consultation" aria-labelledby="consultations-heading">
      <div class="container">
        <div class="section-header-row">
          <div>
            <p class="eyebrow">Start Here</p>
            <h2 id="consultations-heading" class="section-title">Find the right consultation</h2>
          </div>
          <a href="#category/01-consultations" class="btn btn-ghost btn-sm">Compare in full</a>
        </div>

        <div class="consultation-rows">
          ${consultItems
            .map(
              (item) => `
              <article class="consultation-row">
                <div>
                  <h3 class="consultation-name">${escapeHtml(item.name)}</h3>
                  <p class="consultation-desc">${escapeHtml(item.description)} ${escapeHtml(item.eligibility)}</p>
                </div>
                <div class="consultation-meta">
                  <span class="consultation-price">${escapeHtml(item.duration)} &mdash; ${escapeHtml(item.price)}</span>
                  <span class="consultation-terms">${escapeHtml(item.depositTerms)}</span>
                </div>
                <div>
                  <button type="button" class="btn btn-primary btn-sm" data-book-id="${escapeHtml(item.id)}">
                    ${escapeHtml(item.bookingLabel)}
                  </button>
                </div>
              </article>
            `
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- 5. Meet Rachel -->
    <section class="section section-alt" id="meet-rachel" aria-labelledby="rachel-heading">
      <div class="container rachel-grid">
        <div>
          ${renderEditorialPhoto({
            src: 'assets/images/rachel-portrait.jpg',
            alt: 'Portrait of Rachel, practitioner at 180 Skin & Aesthetics, wearing clinical attire',
            caption: 'Rachel — Practitioner at 180 Skin & Aesthetics.',
            variant: 'portrait'
          })}
        </div>

        <div>
          <p class="eyebrow">Meet Rachel</p>
          <h2 id="rachel-heading" class="section-title" style="margin-bottom: 1.25rem;">Personal, UK-trained clinical care</h2>
          <blockquote class="rachel-quote">
            “Hi, I’m Rachel. I’ve trained in the UK and am fully licensed and qualified to carry out the treatments I offer.”
          </blockquote>
          <p class="rachel-bio">
            Whether you are visiting for scar and stretch mark revision, targeted skin correction, hair restoration or anti-wrinkle care, every plan begins with an honest assessment of your skin history and goals.
          </p>
          <p class="rachel-bio" style="margin-bottom: 0;">
            I hope to see you soon in King’s Cross or Baker Street.
          </p>
        </div>
      </div>
    </section>

    <!-- 6. Before Your Visit -->
    <section class="section" id="before-your-visit" aria-labelledby="prep-heading">
      <div class="container">
        <p class="eyebrow">Preparation Guide</p>
        <h2 id="prep-heading" class="section-title">Before your visit</h2>

        <div class="accordion-list" id="prep-accordions">
          <div class="accordion-item">
            <button type="button" class="accordion-trigger" aria-expanded="true" aria-controls="prep-panel-1" id="prep-btn-1">
              <span>What should I bring to my appointment?</span>
              <span class="accordion-icon" aria-hidden="true">&minus;</span>
            </button>
            <div class="accordion-panel" id="prep-panel-1" role="region" aria-labelledby="prep-btn-1">
              <p>If you are attending an in-clinic consultation, please bring the current skincare products you are using so Rachel can review your routine.</p>
              <ul class="prep-list">
                <li>Please arrive on time — a 10-minute late grace period is allowed before the appointment is cancelled and the booking fee forfeited.</li>
                <li>Clients must be 18 years or over for all treatments.</li>
                <li>In-clinic balances can be settled by bank transfer or contactless payment.</li>
              </ul>
            </div>
          </div>

          <div class="accordion-item">
            <button type="button" class="accordion-trigger" aria-expanded="false" aria-controls="prep-panel-2" id="prep-btn-2">
              <span>Where can I find treatment-specific preparation guidance?</span>
              <span class="accordion-icon" aria-hidden="true">+</span>
            </button>
            <div class="accordion-panel" id="prep-panel-2" role="region" aria-labelledby="prep-btn-2" hidden>
              <p><strong>Skin prepping (2–4 weeks prior, especially for Level 3 peels or hyperpigmentation-prone skin):</strong></p>
              <ul class="prep-list">
                <li>Use a broad-spectrum UVA/UVB SPF (Factor 30 or 50) daily.</li>
                <li>When advised, prep with gentle AHAs/BHAs/PHAs (e.g. lactic, mandelic, glycolic, azelaic, gluconolactone or salicylic acid) and pigment regulators (such as arbutin, kojic acid, vitamin C 10%+ or tranexamic acid) to optimise results and reduce post-inflammatory hyperpigmentation risk.</li>
              </ul>
              <p style="margin-top: 0.75rem;"><strong>PRP / PRF Hair Treatments (24 hours prior):</strong> Avoid smoking, anti-inflammatories, caffeine and alcohol for 24 hours before your session. Wash your hair 24 hours prior, eat well and drink plenty of water.</p>
            </div>
          </div>

          <div class="accordion-item">
            <button type="button" class="accordion-trigger" aria-expanded="false" aria-controls="prep-panel-3" id="prep-btn-3">
              <span>Which skincare actives or medications need to be paused? (Draft)</span>
              <span class="accordion-icon" aria-hidden="true">+</span>
            </button>
            <div class="accordion-panel" id="prep-panel-3" role="region" aria-labelledby="prep-btn-3" hidden>
              <div class="draft-banner">
                <strong>Draft guidance — pending Rachel’s sign-off:</strong> Do not stop any prescribed medication without confirming with Rachel and your prescriber.
              </div>
              <ul class="prep-list">
                <li><strong>Actives (e.g. Glycolic Acid, Retinol/Retinal):</strong> 1 week prior (Skin Prep guide also notes 1–2 weeks)</li>
                <li><strong>Tretinoin &amp; topical prescriptions:</strong> 2 weeks prior</li>
                <li><strong>Antibiotics:</strong> 2 weeks prior</li>
                <li><strong>Topical steroids, sun exposure/tanning, waxing, IPL, laser or threading:</strong> 4 weeks prior</li>
                <li><strong>Accutane / Roaccutane:</strong> 6 months prior</li>
              </ul>
            </div>
          </div>

          <div class="accordion-item">
            <button type="button" class="accordion-trigger" aria-expanded="false" aria-controls="prep-panel-4" id="prep-btn-4">
              <span>How do I contact the clinic with a question?</span>
              <span class="accordion-icon" aria-hidden="true">+</span>
            </button>
            <div class="accordion-panel" id="prep-panel-4" role="region" aria-labelledby="prep-btn-4" hidden>
              <p>
                Email <a href="mailto:${CLINIC_INFO.email}">${CLINIC_INFO.email}</a> or message on WhatsApp at
                <a href="${CLINIC_INFO.whatsappHref}" target="_blank" rel="noopener noreferrer">${CLINIC_INFO.whatsappDisplay}</a>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 7. Clinic Locations & Booking Policies -->
    <section class="section section-alt" id="clinic-info" aria-labelledby="clinic-info-heading">
      <div class="container">
        <p class="eyebrow">Clinic Information</p>
        <h2 id="clinic-info-heading" class="section-title">Locations &amp; booking policies</h2>

        <div class="policy-grid">
          <article class="policy-card">
            <h3>King’s Cross &amp; Baker Street</h3>
            <p>Appointments take place in London, within walking distance of King’s Cross and Baker Street stations.</p>
            <p><strong>The full clinic address is provided upon booking.</strong></p>
          </article>

          <article class="policy-card">
            <h3>Booking Fees &amp; Deposits</h3>
            <p>A £50 non-refundable booking fee secures appointments. For Scar &amp; Stretch Mark Camouflage treatments, the £50 shown is a booking deposit with the remainder due on the day.</p>
            <p>Consultation redemption terms are shown clearly during your in-site booking step.</p>
          </article>

          <article class="policy-card">
            <h3>48-Hour Notice &amp; No-Shows</h3>
            <p>Please give at least <strong>48 hours’ notice</strong> to cancel or reschedule.</p>
            <p><strong>Late cancellation (&lt;48 hours):</strong> loss of deposit or 50% service charge. <strong>No-shows without communication:</strong> charged the full treatment cost. A 10-minute late arrival grace period applies.</p>
          </article>
        </div>
      </div>
    </section>

    <!-- 8. Closing Booking Section -->
    <section class="section closing-cta" aria-labelledby="closing-heading">
      <div class="container">
        <p class="eyebrow">180 Skin &amp; Aesthetics</p>
        <h2 id="closing-heading">Ready to book?</h2>
        <p>Start with an in-clinic or virtual consultation, or go straight to the full treatment directory.</p>
        <div class="closing-actions">
          <a href="#find-consultation" class="btn btn-primary">Book a consultation</a>
          <a href="#treatments" class="btn btn-secondary">View all appointments</a>
        </div>
      </div>
    </section>
  `;

  bindAccordions();
}

function renderDirectory(activeSlug = 'all') {
  const filtered =
    activeSlug === 'all' ? CATEGORIES : CATEGORIES.filter((c) => c.slug === activeSlug);

  main.innerHTML = `
    <section class="page-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="#top">Home</a>
          <span aria-hidden="true">/</span>
          <span>Treatments</span>
        </nav>
        <h1 class="section-title">Treatment directory</h1>
        <p class="hero-lead" style="margin-top: 0.75rem; margin-bottom: 0;">
          All 40 verified services grouped by treatment family so you can compare sessions, durations and fees side by side, and book directly on this site.
        </p>

        <div class="filter-bar" role="navigation" aria-label="Filter treatments by category">
          <a href="#treatments" class="filter-pill ${activeSlug === 'all' ? 'is-active' : ''}">All (7)</a>
          ${CATEGORIES.map(
            (cat) => `
            <a href="#category/${escapeHtml(cat.slug)}" class="filter-pill ${activeSlug === cat.slug ? 'is-active' : ''}">
              ${escapeHtml(cat.index)} ${escapeHtml(cat.title.split(' — ')[0])}
            </a>
          `
          ).join('')}
        </div>
      </div>
    </section>

    <div class="container">
      ${filtered
        .map(
          (cat) => `
          <section class="family-section" aria-labelledby="cat-${escapeHtml(cat.slug)}">
            <div class="family-header">
              <div>
                <p class="eyebrow">${escapeHtml(cat.index)} &mdash; ${escapeHtml(cat.acuityTitle)}</p>
                <h2 id="cat-${escapeHtml(cat.slug)}" class="family-title">${escapeHtml(cat.title)}</h2>
                <p class="family-subtitle">${escapeHtml(cat.intro)}</p>
              </div>
              ${
                cat.prepLink
                  ? `<a href="#before-your-visit" class="btn btn-ghost btn-sm">Before your visit &rarr;</a>`
                  : ''
              }
            </div>

            ${cat.families
              .map(
                (fam) => `
                <div style="margin-top: 1.75rem;">
                  <h3 style="font-size: 1.35rem; margin-bottom: 0.25rem;">${escapeHtml(fam.title)}</h3>
                  <p style="margin: 0 0 1rem; font-size: 0.9rem; color: var(--ink-secondary);">${escapeHtml(fam.subtitle)}</p>
                  <div class="treatment-list">
                    ${fam.items.map(renderTreatmentCard).join('')}
                  </div>
                </div>
              `
              )
              .join('')}
          </section>
        `
        )
        .join('')}
    </div>

    <section class="section closing-cta">
      <div class="container">
        <h2>Not sure which option fits?</h2>
        <p>Book a 30-minute virtual consultation (£25) or a 45-minute in-clinic consultation (£50) with Rachel.</p>
        <div class="closing-actions">
          <a href="#category/01-consultations" class="btn btn-primary">Compare consultations</a>
          <button type="button" class="btn btn-secondary" data-book-open>Book an appointment</button>
        </div>
      </div>
    </section>
  `;
}

function renderCategoryDetail(slug) {
  const cat = getCategoryBySlug(slug);
  if (!cat) {
    renderDirectory('all');
    return;
  }

  main.innerHTML = `
    <section class="page-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="#top">Home</a>
          <span aria-hidden="true">/</span>
          <a href="#treatments">Treatments</a>
          <span aria-hidden="true">/</span>
          <span>${escapeHtml(cat.index)} ${escapeHtml(cat.title)}</span>
        </nav>
        <p class="eyebrow">${escapeHtml(cat.index)} &mdash; ${escapeHtml(cat.acuityTitle)}</p>
        <h1 class="section-title">${escapeHtml(cat.title)}</h1>
        <p class="hero-lead" style="margin-top: 0.75rem; margin-bottom: 1.25rem;">${escapeHtml(cat.intro)}</p>
        <div class="hero-actions">
          ${cat.prepLink ? `<a href="#before-your-visit" class="btn btn-ghost btn-sm">Before your visit guide</a>` : ''}
          <a href="#treatments" class="btn btn-ghost btn-sm">All treatments</a>
        </div>
      </div>
    </section>

    <div class="container">
      ${cat.families
        .map(
          (fam) => `
          <section class="family-section">
            <h2 class="family-title" style="margin-bottom: 0.35rem;">${escapeHtml(fam.title)}</h2>
            <p class="family-subtitle" style="margin-bottom: 1.25rem;">${escapeHtml(fam.subtitle)}</p>
            <div class="treatment-list">
              ${fam.items.map(renderTreatmentCard).join('')}
            </div>
          </section>
        `
        )
        .join('')}
    </div>
  `;
}

/* ==========================================================================
   In-Site Appointment Booking Modal
   ========================================================================== */

let activeBookingItem = null;
let selectedTimeSlot = TIME_SLOTS[1];

function openBookingModal(itemId = null) {
  const activeAppointments = getAllAppointments().filter((a) => !a.comingSoon);
  activeBookingItem = (itemId && getAppointmentById(itemId)) || activeAppointments[0];
  if (activeBookingItem.comingSoon) {
    activeBookingItem = activeAppointments[0];
  }
  selectedTimeSlot = TIME_SLOTS[1];
  renderBookingForm();
  bookingModal.hidden = false;
  document.body.style.overflow = 'hidden';
  const closeBtn = bookingModal.querySelector('.modal-close-btn');
  if (closeBtn) closeBtn.focus();
}

function closeBookingModal() {
  bookingModal.hidden = true;
  document.body.style.overflow = '';
}

function renderBookingForm() {
  const allActive = getAllAppointments().filter((a) => !a.comingSoon);
  const item = activeBookingItem;
  const dates = getUpcomingDates(14);
  const isVirtual = item.id === '81157902';
  const requiresCamoConsult = item.id === '81249995' || item.id === '81250016';
  const requiresAntiWrinkleConsult = item.categorySlug === '06-anti-wrinkle';
  const addons = (item.addons || []).map(parseAddonOption);

  bookingModal.innerHTML = `
    <div class="booking-modal">
      <div class="booking-modal-header">
        <div>
          <p class="eyebrow" style="margin-bottom: 0.25rem;">180 Skin &amp; Aesthetics &mdash; Direct Booking</p>
          <h2 id="booking-modal-title" class="booking-modal-title">Book your appointment</h2>
        </div>
        <button type="button" class="modal-close-btn" aria-label="Close booking dialog" data-modal-close>&times;</button>
      </div>

      <div class="booking-modal-body">
        <form id="in-site-booking-form">
          <div class="form-group">
            <label for="booking-service-select" class="form-label">Selected treatment or consultation</label>
            <select id="booking-service-select" class="form-select">
              ${CATEGORIES.map((cat) => {
                const catItems = allActive.filter((a) => a.categorySlug === cat.slug);
                if (!catItems.length) return '';
                return `
                  <optgroup label="${escapeHtml(cat.index)} ${escapeHtml(cat.title)}">
                    ${catItems
                      .map(
                        (a) => `
                      <option value="${escapeHtml(a.id)}" ${a.id === item.id ? 'selected' : ''}>
                        ${escapeHtml(a.name)} — ${escapeHtml(a.duration)} (${escapeHtml(a.price)})
                      </option>
                    `
                      )
                      .join('')}
                  </optgroup>
                `;
              }).join('')}
            </select>
          </div>

          <div class="booking-summary-box">
            <div class="booking-summary-top">
              <span class="booking-summary-name">${escapeHtml(item.name)}</span>
              <span class="booking-summary-price" id="booking-live-total">${escapeHtml(item.price)}</span>
            </div>
            <div class="booking-summary-meta">
              ${escapeHtml(item.duration)} &middot; ${escapeHtml(item.sessions)} &middot; ${escapeHtml(item.priceType)}
            </div>
            <div class="booking-summary-meta" style="margin-top: 0.35rem; color: var(--ink-secondary);">
              ${escapeHtml(item.depositTerms)}
            </div>
          </div>

          ${
            addons.length
              ? `
            <div class="form-group">
              <span class="form-label">Optional add-ons</span>
              <div class="addon-list">
                ${addons
                  .map(
                    (ad, idx) => `
                  <label class="checkbox-row">
                    <input type="checkbox" name="addon" value="${ad.price}" data-addon-label="${escapeHtml(ad.label)}" id="addon-${idx}">
                    <span>${escapeHtml(ad.raw)}</span>
                  </label>
                `
                  )
                  .join('')}
              </div>
            </div>
          `
              : ''
          }

          <div class="form-row-2">
            <div class="form-group">
              <label for="booking-location" class="form-label">Clinic location</label>
              <select id="booking-location" class="form-select" ${isVirtual ? 'disabled' : ''}>
                ${
                  isVirtual
                    ? '<option value="Virtual Video Consultation" selected>Virtual Video Consultation (link sent within 24h)</option>'
                    : `
                      <option value="King’s Cross">King’s Cross, London (full address sent on confirmation)</option>
                      <option value="Baker Street">Baker Street, London (full address sent on confirmation)</option>
                    `
                }
              </select>
            </div>

            <div class="form-group">
              <label for="booking-date" class="form-label">Preferred date</label>
              <select id="booking-date" class="form-select">
                ${dates.map((d) => `<option value="${escapeHtml(d.label)}">${escapeHtml(d.label)}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="form-group">
            <span class="form-label">Preferred time (London GMT)</span>
            <div class="slot-grid" role="group" aria-label="Available time slots">
              ${TIME_SLOTS.map(
                (t) => `
                <button type="button" class="slot-btn ${t === selectedTimeSlot ? 'is-selected' : ''}" data-slot="${t}">
                  ${t}
                </button>
              `
              ).join('')}
            </div>
          </div>

          ${
            requiresCamoConsult
              ? `
            <div class="form-group">
              <label class="checkbox-row">
                <input type="checkbox" required id="prereq-camo">
                <span>I confirm I have already completed an in-person Scar &amp; Stretch Mark Consultation (or prior treatment) with Rachel.</span>
              </label>
            </div>
          `
              : ''
          }

          ${
            requiresAntiWrinkleConsult
              ? `
            <div class="form-group">
              <label class="checkbox-row">
                <input type="checkbox" required id="prereq-aw">
                <span>I confirm I am a returning anti-wrinkle client or have completed the mandatory In-Clinic Anti-Wrinkle Consultation (£50).</span>
              </label>
            </div>
          `
              : ''
          }

          <div class="form-row-2">
            <div class="form-group">
              <label for="client-name" class="form-label">Full name *</label>
              <input type="text" id="client-name" class="form-input" required placeholder="e.g. Amelia Patel">
            </div>
            <div class="form-group">
              <label for="client-phone" class="form-label">Mobile / WhatsApp *</label>
              <input type="tel" id="client-phone" class="form-input" required placeholder="e.g. 07700 900123">
            </div>
          </div>

          <div class="form-group">
            <label for="client-email" class="form-label">Email address *</label>
            <input type="email" id="client-email" class="form-input" required placeholder="you@example.com">
          </div>

          <div class="form-group">
            <label for="client-notes" class="form-label">Skin concerns or notes (optional)</label>
            <textarea id="client-notes" class="form-textarea" rows="2" placeholder="Any allergies (e.g. fish allergy for polynucleotides), current skincare or questions..."></textarea>
          </div>

          <div class="form-group">
            <label class="checkbox-row">
              <input type="checkbox" required id="terms-consent">
              <span>
                I confirm I am aged 18 or over and agree to the 48-hour cancellation/rescheduling policy, 10-minute grace period, and booking fee terms.
              </span>
            </label>
          </div>

          <button type="submit" class="btn btn-primary btn-block">
            Confirm booking request
          </button>
        </form>
      </div>
    </div>
  `;

  const serviceSelect = document.getElementById('booking-service-select');
  serviceSelect.addEventListener('change', (e) => {
    activeBookingItem = getAppointmentById(e.target.value);
    renderBookingForm();
  });

  bookingModal.querySelectorAll('[data-slot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedTimeSlot = btn.getAttribute('data-slot');
      bookingModal.querySelectorAll('[data-slot]').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
    });
  });

  const basePrice = parsePriceNumber(item.price);
  const totalEl = document.getElementById('booking-live-total');
  bookingModal.querySelectorAll('input[name="addon"]').forEach((cb) => {
    cb.addEventListener('change', () => {
      let extra = 0;
      bookingModal.querySelectorAll('input[name="addon"]:checked').forEach((checked) => {
        extra += Number(checked.value) || 0;
      });
      totalEl.textContent = `£${basePrice + extra}`;
    });
  });

  const form = document.getElementById('in-site-booking-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const chosenAddons = [];
    let extra = 0;
    bookingModal.querySelectorAll('input[name="addon"]:checked').forEach((checked) => {
      chosenAddons.push(checked.getAttribute('data-addon-label'));
      extra += Number(checked.value) || 0;
    });

    const booking = {
      ref: `180-${Math.floor(100000 + Math.random() * 900000)}`,
      serviceId: item.id,
      serviceName: item.name,
      duration: item.duration,
      sessions: item.sessions,
      priceType: item.priceType,
      total: `£${basePrice + extra}`,
      addons: chosenAddons,
      location: document.getElementById('booking-location').value,
      date: document.getElementById('booking-date').value,
      time: selectedTimeSlot,
      clientName: document.getElementById('client-name').value.trim(),
      clientEmail: document.getElementById('client-email').value.trim(),
      clientPhone: document.getElementById('client-phone').value.trim(),
      notes: document.getElementById('client-notes').value.trim(),
      createdAt: new Date().toISOString()
    };

    try {
      const existing = JSON.parse(localStorage.getItem('180_bookings') || '[]');
      existing.unshift(booking);
      localStorage.setItem('180_bookings', JSON.stringify(existing));
    } catch (_) {
      // Ignore storage errors in restricted modes
    }

    renderBookingConfirmation(booking);
  });
}

function renderBookingConfirmation(booking) {
  bookingModal.innerHTML = `
    <div class="booking-modal">
      <div class="booking-modal-header">
        <div>
          <p class="eyebrow" style="margin-bottom: 0.25rem;">180 Skin &amp; Aesthetics</p>
          <h2 id="booking-modal-title" class="booking-modal-title">Appointment requested</h2>
        </div>
        <button type="button" class="modal-close-btn" aria-label="Close booking dialog" data-modal-close>&times;</button>
      </div>

      <div class="booking-modal-body">
        <div class="booking-confirmed-card">
          <span class="booking-ref">Ref: ${escapeHtml(booking.ref)}</span>
          <h3 style="font-size: 1.5rem; margin-bottom: 0.35rem;">Thank you, ${escapeHtml(booking.clientName)}</h3>
          <p style="margin: 0; color: var(--ink-secondary); font-size: 0.9375rem;">
            Your booking details have been recorded on 180 Skin &amp; Aesthetics. Full clinic address details and confirmation will be sent to <strong>${escapeHtml(booking.clientEmail)}</strong>.
          </p>

          <ul class="booking-detail-list">
            <li><span>Service</span><strong>${escapeHtml(booking.serviceName)}</strong></li>
            ${booking.addons.length ? `<li><span>Add-ons</span><strong>${escapeHtml(booking.addons.join(', '))}</strong></li>` : ''}
            <li><span>Date &amp; time</span><strong>${escapeHtml(booking.date)} at ${escapeHtml(booking.time)} GMT</strong></li>
            <li><span>Location</span><strong>${escapeHtml(booking.location)}</strong></li>
            <li><span>Duration</span><strong>${escapeHtml(booking.duration)}</strong></li>
            <li><span>Fee / Deposit</span><strong>${escapeHtml(booking.total)} (${escapeHtml(booking.priceType)})</strong></li>
          </ul>

          <p style="font-size: 0.85rem; color: var(--ink-muted); margin-bottom: 1.25rem;">
            Need to adjust your booking? Give at least 48 hours’ notice via
            <a href="mailto:${CLINIC_INFO.email}">${CLINIC_INFO.email}</a> or WhatsApp
            <a href="${CLINIC_INFO.whatsappHref}" target="_blank" rel="noopener noreferrer">${CLINIC_INFO.whatsappDisplay}</a>.
          </p>

          <div class="hero-actions">
            <a href="#before-your-visit" class="btn btn-secondary btn-sm" data-modal-close>Read Before Your Visit</a>
            <button type="button" class="btn btn-primary btn-sm" data-modal-close>Done</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

document.addEventListener('click', (e) => {
  const bookIdBtn = e.target.closest('[data-book-id]');
  if (bookIdBtn) {
    e.preventDefault();
    openBookingModal(bookIdBtn.getAttribute('data-book-id'));
    return;
  }

  const bookOpenBtn = e.target.closest('[data-book-open]');
  if (bookOpenBtn) {
    e.preventDefault();
    openBookingModal();
    return;
  }

  if (e.target.closest('[data-modal-close]') || e.target === bookingModal) {
    closeBookingModal();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeDrawer();
    if (!bookingModal.hidden) closeBookingModal();
  }
});

function bindAccordions() {
  const triggers = document.querySelectorAll('.accordion-trigger');
  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      const icon = btn.querySelector('.accordion-icon');
      btn.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.hidden = expanded;
      if (icon) icon.textContent = expanded ? '+' : '\u2212';
    });
  });
}

function closeDrawer() {
  if (!mobileDrawer || !menuToggle) return;
  mobileDrawer.hidden = true;
  menuToggle.setAttribute('aria-expanded', 'false');
}

if (menuToggle && mobileDrawer) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    mobileDrawer.hidden = isOpen;
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
  });

  mobileDrawer.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('click', closeDrawer);
  });
}

function route() {
  const hash = window.location.hash || '#top';
  closeDrawer();

  if (hash === '#treatments') {
    renderDirectory('all');
    window.scrollTo({ top: 0, behavior: 'auto' });
    return;
  }

  if (hash.startsWith('#category/')) {
    const slug = hash.replace('#category/', '');
    renderCategoryDetail(slug);
    window.scrollTo({ top: 0, behavior: 'auto' });
    return;
  }

  renderHome();

  if (hash && hash !== '#top') {
    const target = document.querySelector(hash);
    if (target) {
      requestAnimationFrame(() => target.scrollIntoView({ behavior: 'auto' }));
      return;
    }
  }
  window.scrollTo({ top: 0, behavior: 'auto' });
}

window.addEventListener('hashchange', route);
route();
