# Product Requirements Document
## Dr. Abdus Sahid — Personal Brand & Practice Website

**Version:** 1.0
**Last updated:** May 2026
**Owner:** Dr. Abdus Sahid
**Author:** [Project lead / agency]
**Status:** Specification — ready for build

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Subject Profile & Brand](#2-subject-profile--brand)
3. [Target Audience](#3-target-audience)
4. [Goals, Non-Goals & Success Metrics](#4-goals-non-goals--success-metrics)
5. [Information Architecture & URL Structure](#5-information-architecture--url-structure)
6. [Page-by-Page Content Blueprint](#6-page-by-page-content-blueprint)
7. [Brand & Visual Identity](#7-brand--visual-identity)
8. [Design System — Color Tokens (Light + Dark)](#8-design-system--color-tokens)
9. [Design System — Typography](#9-design-system--typography)
10. [Design System — Spacing, Radii, Shadows](#10-design-system--spacing-radii-shadows)
11. [Motion & Animation Specification](#11-motion--animation-specification)
12. [Component Inventory](#12-component-inventory)
13. [SEO Strategy](#13-seo-strategy)
14. [Local / Geo SEO Strategy (India)](#14-local-geo-seo-strategy-india)
15. [Performance & Core Web Vitals](#15-performance--core-web-vitals)
16. [Technical Architecture](#16-technical-architecture)
17. [Accessibility & Internationalization](#17-accessibility--i18n)
18. [Analytics, Privacy & DPDP Compliance](#18-analytics-privacy--dpdp-compliance)
19. [Content Workflow & Governance](#19-content-workflow--governance)
20. [Launch Checklist & 90-Day Playbook](#20-launch-checklist--90-day-playbook)
21. [Appendices](#21-appendices)

---

## 1. Executive Summary

Dr. Abdus Sahid is a Homeopathic Physician with **11+ years of clinical practice** at **Niramoy Health Care, Silchar (Assam, India)**, holding an MD in Homeopathy from Dr. B. R. Ambedkar University, Agra and a BHMS from Rajiv Gandhi University. His brand voice is **holistic, classical, and empathic** — emphasizing individualized constitutional homeopathy across pediatric care, auto-immune conditions, and obstetrics & gynaecology.

This document specifies a **Next.js 15 (App Router) + Tailwind CSS** website that:

- Establishes Dr. Sahid as the **definitive authority on classical homeopathy in the Barak Valley / Northeast India** through a credentialed, content-rich personal brand site.
- Captures **hyper-local search demand** in Silchar, Cachar, and surrounding districts ("homeopathy doctor in Silchar," "best homeopath Cachar," "classical homeopathy Assam").
- Reaches the **Bengali / Assamese / Hindi diaspora** searching for chronic-disease alternatives, with multilingual content support.
- Delivers a **stylish, editorial aesthetic** — sophisticated, calm, premium — without sacrificing medical credibility.
- Hits **top-tier Core Web Vitals** (LCP ≤ 1.8s, INP ≤ 150ms, CLS ≤ 0.05) on mid-range Indian Android devices over 4G.
- Supports **light and dark themes** with a single token system.
- Complies with India's **Digital Personal Data Protection Act (DPDP) 2023** and the **National Medical Commission / Central Council of Homoeopathy** advertising norms.

**Deliverable scope:** A new marketing/portfolio website. Online appointment scheduling is included (form-based, with WhatsApp deep-linking as a secondary channel). EHR/EMR integration, telemedicine video consults, and patient portals are out of scope for v1.

---

## 2. Subject Profile & Brand

### 2.1 Practitioner

| Field | Value |
|---|---|
| Full name (display) | Dr. Abdus Sahid |
| Full name (formal, schema) | Dr. Abdus Sahid, BHMS, MD (Hom.) |
| Specialty | Homeopathic Physician — Classical Homeopathy |
| Sub-areas | Pediatric homeopathy, Auto-immune disease, Obstetrics & Gynaecology, Chronic constitutional cases |
| Practice | Niramoy Health Care |
| Practice location | Silchar (Cachar district), Assam, India |
| Years of experience | 11+ years (since September 2014) |
| Education | MD (Hom.), Dr. B. R. Ambedkar University, Agra (2016–2019) · BHMS, Rajiv Gandhi University (2008–2014) · PGNAIH, National Academy of Homoeopathy (2015) |
| Languages | English, Hindi, Bengali, Assamese, Manipuri |
| Notable case studies | Pituitary Microadenoma — radiologically confirmed cure (38-y/o female); auto-immune chronic case work |
| Public presence | LinkedIn (3,049 followers) · Instagram @abdus.sahid (482 followers) |

> **{{OWNER_TO_CONFIRM}}** — Niramoy Health Care exact street address, pincode, phone, opening hours, registration number with Central Council of Homoeopathy (CCH) / State Homoeopathy Board, and consultation fee range.

### 2.2 Brand voice

The voice draws from his existing public writing:

- "*Healing with empathy, guided by your constitution.*"
- "*Every remedy is chosen for you, not just your disease.*"
- "*We listen to your symptoms — and the silence between them.*"

Positioning words: **classical · constitutional · individualized · empathic · patient · evidence-aware · multilingual · multigenerational.**

Anti-positioning (what we will *not* sound like): quick-fix marketing, "miracle cure" copy, sectarian anti-medicine rhetoric, generic clinic listings.

### 2.3 Brand promise (one-liner)

> **Classical homeopathy in the Barak Valley — listened to, individualized, and delivered with eleven years of clinical care.**

### 2.4 Tagline candidates (for hero)

1. *Constitutional homeopathy, in the Barak Valley.*
2. *Healing chosen for you, not just for your disease.*
3. *Classical homeopathy. Eleven years. One unhurried consultation at a time.*
4. *Where the silence between symptoms is heard.* — (more poetic, paired with smaller subtitle)

> **Recommendation:** Use **#3** as the H1, **#4** as a quieter sub-headline below the fold. Reserve **#1** for meta description / OG.

---

## 3. Target Audience

### 3.1 Primary persona — "The chronic-condition seeker"

- **Demographic:** 30–55, Indian, 60% female, household income ₹5–20 LPA, lives in Silchar / Cachar / Hailakandi / Karimganj / wider Barak Valley, or visiting from Assam diaspora abroad (UK, Gulf, US, SE Asia).
- **Languages:** Bengali (primary), Hindi, English, Assamese.
- **Trigger:** A chronic or recurring condition unresolved by conventional treatment — eczema, PCOS, infertility, migraines, auto-immune flares, paediatric asthma, hormonal imbalance.
- **Behaviour:** Mobile-first (Android, mid-range), searches Bengali + English mix, reads reviews on Practo / Justdial / Google Maps, asks WhatsApp for appointments, prefers an unhurried first consultation.
- **What they want from the site:** Proof of credentials, real case stories, plain-language explanations, location & timings, reassurance that homeopathy is individualised (not OTC remedies).

### 3.2 Secondary persona — "The pediatric parent"

- **Demographic:** 25–40, parents of children 0–12, often anxious about steroidal / antibiotic over-use.
- **Triggers:** Recurrent colds, eczema, allergies, ADHD-spectrum symptoms, behavioural concerns.
- **What they want:** Gentle, evidence-aware tone; clear expectations of timeline; safety reassurance.

### 3.3 Tertiary persona — "The diaspora referrer"

- **Demographic:** 30–60, NRI Bengali / Assamese, sends parents or relatives in India for treatment.
- **What they want:** Credibility signals (degrees, hospital affiliations, schema-rich content), online consultation possibility, WhatsApp contact, English-language depth.

### 3.4 Quaternary persona — "The fellow practitioner / referrer"

- **Demographic:** GPs, paediatricians, gynaecologists looking for referral options for cases outside their treatment scope.
- **What they want:** Case studies, methodology, professional bio.

---

## 4. Goals, Non-Goals & Success Metrics

### 4.1 Goals (v1)

1. **Local visibility** — Top-3 Google Map Pack ranking for `homeopathy doctor in Silchar` and 8 related local queries within 6 months of launch.
2. **Authority** — 25+ long-form articles (cases, conditions, philosophy) by month 12.
3. **Conversions** — 30+ appointment requests / WhatsApp clicks / phone clicks per month by month 6.
4. **Performance** — Lighthouse Mobile ≥ 95 across Performance, Accessibility, Best Practices, SEO at launch and held month-over-month.
5. **Trust** — Visible credentials (degrees, registration number, years), 50+ Google reviews, signed medical disclaimer on every clinical page.

### 4.2 Non-goals (v1)

- Online video telemedicine.
- Full e-commerce of remedies (regulatory grey area; would require pharmacy partnership and licensing review).
- A full bilingual translation of every article — instead, key landing pages in EN + BN, with article-level translation prioritized as content matures.
- Patient portal / EHR.
- Affiliate or third-party advertising.

### 4.3 Success metrics (KPIs)

| Metric | Target by Month 3 | Target by Month 6 | Target by Month 12 |
|---|---|---|---|
| Organic sessions / mo | 800 | 3,000 | 10,000 |
| Local Pack appearances / mo | 1,500 | 6,000 | 20,000 |
| Appointment leads / mo | 8 | 30 | 80 |
| Indexed pages | 20 | 35 | 60 |
| Backlinks (referring domains) | 10 | 30 | 80 |
| Google reviews | 15 | 50 | 150 |
| LCP (mobile, 75th pct) | ≤ 2.0s | ≤ 1.8s | ≤ 1.5s |
| INP (75th pct) | ≤ 200ms | ≤ 150ms | ≤ 120ms |
| CLS (75th pct) | ≤ 0.05 | ≤ 0.05 | ≤ 0.05 |

---

## 5. Information Architecture & URL Structure

### 5.1 Sitemap

```
/                                       Home
/about                                  About Dr. Sahid
/about/credentials                      Credentials & training (deep dive)
/services                               Services overview
/services/[slug]                        Individual service (constitutional consult, paediatric, etc.)
/conditions                             Conditions index
/conditions/[slug]                      Individual condition (eczema, PCOS, migraine, etc.)
/case-studies                           Case studies index
/case-studies/[slug]                    Individual anonymised case study
/journal                                Long-form articles / blog
/journal/[slug]                         Article
/journal/category/[slug]                Category index
/locations                              All locations + service areas
/locations/silchar                      Location landing — Silchar
/locations/[slug]                       Other service-area landings (Cachar, Karimganj, Hailakandi, etc.)
/book                                   Appointment request form
/contact                                Contact / map / hours
/testimonials                           Patient stories (curated, consent-given)
/press                                  Press, talks, recognitions
/faq                                    Frequently asked questions
/privacy                                Privacy policy (DPDP-compliant)
/terms                                  Terms of use
/medical-disclaimer                     Medical disclaimer
/sitemap.xml                            Auto-generated
/robots.txt                             Auto-generated
/llms.txt                               LLM crawler manifest (AEO/GEO)
```

### 5.2 URL conventions

- All lowercase, kebab-case slugs.
- No trailing slashes (Next.js default).
- No file extensions in URLs.
- Canonical URLs always include the `https://drabdussahid.com` (or chosen domain) origin.
- Pagination uses `?page=2` query param, never `/page/2`.
- Language alternates use sub-paths: `/bn/`, `/hi/`. (See §17.)

### 5.3 Domain recommendation

- **Primary:** `drabdussahid.com` (clean, brandable, English-first).
- **Alternates to register defensively:** `drabdussahid.in`, `abdussahid.com`, `niramoyhealthcare.com`.
- Set 301 redirects from `.in` → `.com`.

---

## 6. Page-by-Page Content Blueprint

> Each section below specifies: **purpose, structure, copy guidance, components, SEO, and schema**.

### 6.1 Home (`/`)

**Purpose:** Land the brand promise, surface credentials, route to highest-intent next steps (Book, Locations, About, Conditions).

**Above-the-fold:**
- Eyebrow tag: `Classical Homeopathy · Silchar, Assam`
- H1: *Classical homeopathy. Eleven years. One unhurried consultation at a time.*
- Subtitle (1–2 sentences): *Dr. Abdus Sahid practises constitutional homeopathy at Niramoy Health Care — listening for the patient behind the symptoms across paediatric, auto-immune, and women's-health cases.*
- Primary CTA: **Book a consultation** (`/book`)
- Secondary CTA: **Read recent cases** (`/case-studies`)
- Hero visual: Editorial portrait of Dr. Sahid (white coat, soft natural light, slight environmental context — e.g., reading room or clinic). Uses `next/image` with `priority` and a low-quality blur placeholder.

**Below-the-fold sections (in order):**
1. **Credential strip** — animated horizontal row: `BHMS · MD (Hom.) · 11+ years · 5 languages · Niramoy Health Care` with subtle fade-in on scroll.
2. **The approach** — three-card row: *Constitutional · Individualised · Patient*. Each with an icon (line-art apothecary jar, ear, hourglass), a 1-sentence definition, and a link to /about.
3. **Conditions we focus on** — six-tile grid with subtle hover lift: Pediatric, Auto-immune, Women's Health, Skin, Migraines & Headaches, Mental & Behavioral. Links to `/conditions/[slug]`.
4. **A recent case** — featured case-study card with a pull-quote and "Read the full case →" link.
5. **From the journal** — 3 latest article cards.
6. **Locations & timings** — embedded mini-map + clinic name + opening hours + call/WhatsApp buttons.
7. **What patients say** — 3 testimonial cards (consent-verified).
8. **Closing CTA band** — Book consultation form preview.

**Components used:** `Hero`, `CredentialMarquee`, `ApproachCards`, `ConditionGrid`, `FeaturedCase`, `JournalGrid`, `LocationCard`, `TestimonialCarousel`, `CTABand`, `Footer`.

**SEO:**
- Title: `Dr. Abdus Sahid — Classical Homeopathy in Silchar, Assam`
- Meta description (155 chars): `Classical homeopathic physician in Silchar with 11+ years at Niramoy Health Care. Constitutional care for paediatric, auto-immune, and women's health.`
- Open Graph image: 1200×630 — name, credentials, portrait, soft cream background.
- Schema: `Physician` + `MedicalBusiness` + `WebSite` (with `potentialAction` SearchAction).

---

### 6.2 About (`/about`)

**Purpose:** Establish E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness). This is the most important page for YMYL ranking.

**Sections:**
1. **Header portrait + bio** (300–400 words). Cover: training journey from BHMS → PGNAIH → MD → 11 years at Niramoy. Why classical homeopathy. Style: first-person voice, calm and reflective.
2. **Credentials timeline** (vertical timeline component) — every degree, fellowship, year, institution, with verifiable links where possible.
3. **Areas of clinical focus** — paediatric, auto-immune, ObGyn, chronic constitutional cases.
4. **Languages I consult in** — English, Hindi, Bengali, Assamese, Manipuri (each with a small icon).
5. **What a consultation looks like** — 4-step process (intake → constitutional analysis → remedy selection → follow-up rhythm). With small illustrated diagram.
6. **Recognitions & affiliations** — National Academy of Homoeopathy, professional bodies, conference talks.
7. **Personal note** — short paragraph on values (drawn from Instagram bios: empathy, listening, not just disease).
8. **CTA:** Book a consultation.

**SEO:**
- Title: `About Dr. Abdus Sahid — Homeopathic Physician, Silchar`
- Schema: `Person` + `Physician` (linked via `mainEntityOfPage`).

---

### 6.3 Services (`/services` and `/services/[slug]`)

**Index page:** Grid of services with icon, title, 1-sentence summary, link.

**Suggested services (slugs):**
1. `constitutional-consultation` — First consultation (60–90 min)
2. `follow-up` — Follow-up consultations
3. `paediatric-homeopathy` — Paediatric care (0–12 years)
4. `women-s-health` — PCOS, menstrual irregularities, fertility, menopause
5. `auto-immune-care` — Constitutional management for auto-immune conditions
6. `chronic-skin` — Eczema, psoriasis, acne, urticaria
7. `mental-and-behavioural` — Anxiety, sleep, behavioural in children
8. `online-consultation` — Video / WhatsApp follow-up (optional, if offered)

**Per-service page structure:**
- Hero with service name, duration, fee range (or "fees on request")
- *What this consultation includes* (bulleted)
- *Who it's for* / *Who it isn't for* (sets honest expectations)
- *What to bring* (medical reports, prior prescriptions)
- *Timeline of care* (typical follow-up cadence)
- *Related conditions* (internal links)
- *Book this service* CTA

**Schema:** `MedicalProcedure` or `Service` linked to `Physician.availableService`.

---

### 6.4 Conditions (`/conditions/[slug]`)

> **YMYL critical:** Each condition page must include a medical reviewer disclosure, last-updated date, cited authoritative sources (NHP India, WHO, CCRH).

**Recommended condition pages (priority order):**
1. Eczema in adults & children
2. Polycystic Ovary Syndrome (PCOS)
3. Recurrent migraines
4. Paediatric asthma
5. Auto-immune thyroiditis (Hashimoto's)
6. Allergic rhinitis
7. Chronic urticaria
8. Anxiety & sleep disorders
9. Female infertility
10. Pituitary microadenoma (links to case study)

**Per-condition page structure:**
- H1: `Homeopathic care for [condition] — a constitutional approach`
- Eyebrow: estimated read time + last-updated date
- Quick summary box (2–3 sentences) — answers "what does homeopathy offer for this condition?"
- *Understanding the condition* (4–6 paragraphs, plain language)
- *Conventional vs. constitutional approach* (honest, non-disparaging comparison)
- *What a homeopathic workup looks like for this condition*
- *Realistic expectations & timelines* (sets honest expectations — protects trust)
- *Related cases* (link to case studies)
- *Sources* (5+ citations)
- *Medical reviewer block* — name, credentials, date reviewed
- *CTA:* Book a consultation

**Schema:** `MedicalWebPage` with `mainEntity` of type `MedicalCondition`, plus `medicalAudience: Patient`.

---

### 6.5 Case Studies (`/case-studies/[slug]`)

> All case studies must use **anonymised initials and altered identifying details**, with explicit written patient consent on file. Reference the [Pituitary Microadenoma case](https://www.linkedin.com/posts/dr-abdus-sahid-20463140_pituitaryadenoma-classicalhomoeopathy-activity-7411259568347037696-V58L) Dr. Sahid has already published as the flagship.

**Per-case page structure:**
- H1: case headline (e.g., *"Radiologically confirmed cure of pituitary microadenoma in a 38-year-old female"*)
- Patient summary (anonymised: age, sex, presenting complaints, duration)
- Investigations on presentation (with redacted scans where consented)
- Constitutional assessment
- Selected remedy & potency rationale
- Follow-up timeline
- Outcome (with confirmatory imaging where available)
- Reflections / clinical learning
- *Disclaimer block* — "This is an individual case. Results vary by constitution and presentation."

**Schema:** `MedicalScholarlyArticle` with `author`, `datePublished`, `medicalAudience`.

---

### 6.6 Journal / Blog (`/journal`)

**Purpose:** Long-form authority content. Drives top-of-funnel SEO + AEO/GEO.

**Initial 12-article launch list:**
1. *What classical homeopathy actually is — and what it is not.*
2. *How to choose a homeopathic doctor in India: 7 questions to ask.*
3. *Why your first consultation will take 90 minutes (and why that matters).*
4. *Eczema in children: a constitutional view.*
5. *PCOS and homeopathy: realistic expectations.*
6. *Pituitary microadenoma — a case write-up.*
7. *Bengali language: হোমিওপ্যাথি কী, এবং কীভাবে কাজ করে.*
8. *The role of follow-up in constitutional homeopathy.*
9. *Common myths about homeopathy, addressed plainly.*
10. *Migraines: the constitutional pattern.*
11. *Working with auto-immune disease in homeopathy.*
12. *Bringing a child to a homeopath: a parent's guide.*

**Per-article page structure:**
- Eyebrow: category + read time
- H1
- Author byline + reviewer + date published + last updated
- Hero image
- Article body (semantic h2, h3; pull-quotes; lists)
- *Sources*
- *Author bio card*
- *Related articles*

**Schema:** `BlogPosting` or `MedicalScholarlyArticle` (case studies) with full author, publisher, datePublished, dateModified, articleBody.

---

### 6.7 Locations (`/locations` & `/locations/silchar`)

**Index page:** Map + list of all service areas.

**Per-location page (e.g., `/locations/silchar`):**
- H1: `Homeopathy doctor in Silchar — Dr. Abdus Sahid at Niramoy Health Care`
- Hero with practice photo + clinic exterior + Google Maps pin
- Address + pincode + phone + WhatsApp + opening hours (machine-readable)
- *Why patients in Silchar choose Dr. Sahid* (3–4 paragraphs, naturally weaving in landmarks: Cachar College area, near [landmark], etc.)
- *Conditions commonly seen at this clinic*
- *Languages spoken*
- *Patient reviews from Silchar* (Google Reviews embed or curated)
- *Directions* (with sample routes from major Silchar landmarks)
- *Public transport options*
- *Parking*
- CTA: Book / Call / WhatsApp

**Other location landing pages** (lower priority, build month 2–3): `/locations/cachar`, `/locations/karimganj`, `/locations/hailakandi`, `/locations/online` (for diaspora consultations if offered).

**Schema:** `MedicalBusiness` (with full address, geo, openingHoursSpecification, telephone, hasMap).

---

### 6.8 Book (`/book`)

**Purpose:** Convert a search visitor into an appointment lead.

**Form fields (single-page, progressive):**
- Name
- Phone (with country code; default +91)
- Email (optional)
- Preferred contact method: WhatsApp / Call / Email
- Reason for consultation (free text, with character counter)
- Preferred consultation type: First / Follow-up / Online
- Preferred dates (3 options)
- Has prior medical reports? Yes / No (with optional file upload, max 10MB, PDF/JPG)
- Consent checkbox (DPDP-compliant: explicit, granular)

**Form behaviour:**
- Server action via Next.js (no client JS for submission).
- Anti-spam: Cloudflare Turnstile (preferred) or hCaptcha.
- On submit: thank-you page + WhatsApp deep-link as immediate alternative.
- Email lead to clinic inbox + optional Slack/Telegram webhook.
- Stored in CMS / database with 90-day automatic purge for unconverted leads (DPDP minimization).

**No payment processing in v1.**

---

### 6.9 Contact (`/contact`)

- Clinic address with embedded map (lazy-loaded)
- Phone (tel:) + WhatsApp (wa.me) deep-links
- Email
- Opening hours (machine-readable)
- For media / press enquiries: separate inbox

---

### 6.10 Testimonials (`/testimonials`)

- Curated patient reviews with explicit consent
- Each card: initials, condition (anonymised), quote, year, language flag
- Filterable by condition / language
- Outbound link to Google Business Profile reviews ("See all reviews on Google →")

> **Compliance:** No incentivised reviews. No fake testimonials. Cite India's NMC and CCH guidance on advertising.

---

### 6.11 Press / Talks (`/press`)

- Conference appearances, interviews, published case write-ups, awards.
- Each entry: outlet logo, title, date, link to original.
- Media kit downloadable (head-shot + bio in 50/100/200-word versions + brand colors).

---

### 6.12 FAQ (`/faq`)

15–20 high-intent questions, schema-marked.

**Examples:**
- *Is homeopathy safe alongside my regular medications?*
- *How long does a first consultation take?*
- *What should I bring to my first appointment?*
- *Can children take homeopathic remedies?*
- *Do you offer online consultations?*
- *In which languages can I consult?*
- *How do I know if homeopathy is right for my condition?*
- *Do remedies have side effects?*
- *Will I need to stop my conventional treatment?* (Answer: clearly, no — collaborative, not replacement.)
- *How long until I see results?*

**Schema:** `FAQPage`.

---

### 6.13 Privacy / Terms / Medical Disclaimer

- **Privacy:** DPDP Act 2023-compliant. (See §18.)
- **Terms:** Standard usage terms, jurisdiction Silchar, Assam.
- **Medical disclaimer:** Plain-language; emphasise that website content is not personal medical advice, and recommends consulting a registered practitioner.

---

## 7. Brand & Visual Identity

### 7.1 Aesthetic direction

**"Editorial Apothecary."** Imagine a *Monocle* profile crossed with the inside of a high-end botanical pharmacy: warm parchment surfaces, deep forest accents, slow cinematic motion, ample whitespace, sophisticated serif display type paired with a neutral sans for body. Confident, calm, premium — the visual equivalent of an unhurried 90-minute consultation.

**Mood references** (for the design partner):
- Lanserhof Tegernsee (medical wellness, premium minimalism)
- *Kinfolk* magazine (editorial whitespace, soft photography)
- Aesop product pages (warm neutral palette, considered typography)
- *The New Yorker* author profile pages (typographic restraint)
- *Monocle* feature articles (editorial rhythm, photography-led)

**Anti-references** (do not look like this):
- Most Indian doctor websites today (cluttered, ad-heavy, banner-heavy)
- Sci-fi / cyberpunk aesthetics
- Glassmorphism / gradient blobs
- Neon / glow effects
- Stock-photo "diverse hands holding a stethoscope"

### 7.2 Photography direction

- **Hero portrait:** Natural-light medium-format aesthetic, white coat with cream textured backdrop, soft directional light (north-window quality), slight environmental cue (a bookshelf, an apothecary jar, but not centre-stage).
- **Clinic photography:** Warm, available light, no flash. Show the *spaces* (a chair, a desk corner, a window) rather than people.
- **Texture imagery:** Pressed leaves, hand-written notes (anonymised), dried herbs, book spines. Sourced from `SearchImages` or commissioned.
- **Iconography:** Hand-drawn, single-stroke line art (apothecary jar, ear, hourglass, leaf). Avoid generic Material icons. Recommended: hand-illustrated SVG set (commissioned ~₹15-25k from a Bengali illustrator).

### 7.3 Logo & wordmark

> **{{OWNER_TO_CONFIRM}}** — Existing logo / wordmark / monogram.

Recommended: a simple wordmark of "Dr. Abdus Sahid" in **Fraunces Display** (semi-bold, optical size 144), with optional monogram **"AS"** in a small badge for favicon and social avatars. Avoid stylised caduceus or stethoscope logos — they cheapen the brand.

---

## 8. Design System — Color Tokens

### 8.1 Palette philosophy

The palette is built around **two anchor tones drawn from Dr. Sahid's existing Instagram aesthetic**: warm parchment cream and deep forest green. A bronze accent provides warmth and "gold-standard" connotation. Both light and dark modes are designed in the **OKLCH color space** for perceptual uniformity, then translated to hex for fallback.

### 8.2 Semantic tokens — Light theme

| Token | Role | OKLCH | Hex | Tailwind class (suggested) |
|---|---|---|---|---|
| `--bg` | Page background | `oklch(96.5% 0.018 80)` | `#FAF6EE` | `bg-background` |
| `--surface` | Cards, default surface | `oklch(98% 0.012 85)` | `#FCFAF5` | `bg-surface` |
| `--surface-elevated` | Modals, popovers | `oklch(100% 0 0)` | `#FFFFFF` | `bg-surface-elevated` |
| `--surface-sunken` | Insets, code blocks | `oklch(94% 0.022 80)` | `#F2EBD9` | `bg-surface-sunken` |
| `--primary` | Primary brand (forest) | `oklch(34% 0.07 162)` | `#0F3D2E` | `bg-primary text-primary-foreground` |
| `--primary-foreground` | Text on primary | `oklch(96.5% 0.018 80)` | `#FAF6EE` | — |
| `--accent` | Bronze accent | `oklch(64% 0.09 65)` | `#B5895A` | `bg-accent text-accent-foreground` |
| `--accent-foreground` | Text on accent | `oklch(20% 0.012 60)` | `#1A1814` | — |
| `--muted` | Muted surface | `oklch(91% 0.025 80)` | `#EFE7D6` | `bg-muted` |
| `--muted-foreground` | Secondary text | `oklch(40% 0.015 60)` | `#5C5448` | `text-muted-foreground` |
| `--text` | Primary text | `oklch(20% 0.012 60)` | `#1A1814` | `text-foreground` |
| `--border` | Default border | `oklch(83% 0.025 80)` | `#D9CFB8` | `border-border` |
| `--ring` | Focus ring | `oklch(64% 0.09 65)` | `#B5895A` | `ring-ring` |
| `--success` | Success state | `oklch(48% 0.10 162)` | `#2A5C3F` | `bg-success` |
| `--warning` | Warning state | `oklch(62% 0.13 65)` | `#B8732B` | `bg-warning` |
| `--danger` | Danger / error | `oklch(54% 0.15 28)` | `#A8442D` | `bg-danger` |

### 8.3 Semantic tokens — Dark theme

| Token | Role | OKLCH | Hex | Tailwind class |
|---|---|---|---|---|
| `--bg` | Page background | `oklch(13% 0.005 60)` | `#0E0D0B` | `bg-background` |
| `--surface` | Cards | `oklch(16% 0.008 60)` | `#16140F` | `bg-surface` |
| `--surface-elevated` | Modals | `oklch(19% 0.01 60)` | `#1F1C16` | `bg-surface-elevated` |
| `--surface-sunken` | Insets | `oklch(11% 0.005 60)` | `#0A0908` | `bg-surface-sunken` |
| `--primary` | Primary brand (jade) | `oklch(70% 0.08 162)` | `#6BAA8A` | `bg-primary text-primary-foreground` |
| `--primary-foreground` | Text on primary | `oklch(13% 0.005 60)` | `#0E0D0B` | — |
| `--accent` | Warm bronze | `oklch(76% 0.09 65)` | `#D4A574` | `bg-accent text-accent-foreground` |
| `--accent-foreground` | Text on accent | `oklch(13% 0.005 60)` | `#0E0D0B` | — |
| `--muted` | Muted surface | `oklch(23% 0.015 60)` | `#2C271E` | `bg-muted` |
| `--muted-foreground` | Secondary text | `oklch(70% 0.015 60)` | `#A89F8C` | `text-muted-foreground` |
| `--text` | Primary text | `oklch(92% 0.015 80)` | `#ECE6D4` | `text-foreground` |
| `--border` | Default border | `oklch(22% 0.012 60)` | `#2D2820` | `border-border` |
| `--ring` | Focus ring | `oklch(76% 0.09 65)` | `#D4A574` | `ring-ring` |
| `--success` | Success | `oklch(70% 0.08 162)` | `#6BAA8A` | `bg-success` |
| `--warning` | Warning | `oklch(73% 0.12 65)` | `#E0A661` | `bg-warning` |
| `--danger` | Danger | `oklch(65% 0.15 28)` | `#D26B4F` | `bg-danger` |

### 8.4 Drop-in CSS variables

Place at the top of `app/globals.css`:

```css
:root {
  /* Light theme */
  --bg: 96.5% 0.018 80;
  --surface: 98% 0.012 85;
  --surface-elevated: 100% 0 0;
  --surface-sunken: 94% 0.022 80;
  --primary: 34% 0.07 162;
  --primary-foreground: 96.5% 0.018 80;
  --accent: 64% 0.09 65;
  --accent-foreground: 20% 0.012 60;
  --muted: 91% 0.025 80;
  --muted-foreground: 40% 0.015 60;
  --text: 20% 0.012 60;
  --border: 83% 0.025 80;
  --ring: 64% 0.09 65;
  --success: 48% 0.10 162;
  --warning: 62% 0.13 65;
  --danger: 54% 0.15 28;
  --radius: 0.5rem;
}

[data-theme="dark"] {
  --bg: 13% 0.005 60;
  --surface: 16% 0.008 60;
  --surface-elevated: 19% 0.01 60;
  --surface-sunken: 11% 0.005 60;
  --primary: 70% 0.08 162;
  --primary-foreground: 13% 0.005 60;
  --accent: 76% 0.09 65;
  --accent-foreground: 13% 0.005 60;
  --muted: 23% 0.015 60;
  --muted-foreground: 70% 0.015 60;
  --text: 92% 0.015 80;
  --border: 22% 0.012 60;
  --ring: 76% 0.09 65;
  --success: 70% 0.08 162;
  --warning: 73% 0.12 65;
  --danger: 65% 0.15 28;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    /* same as [data-theme="dark"] */
  }
}
```

### 8.5 Tailwind v4 configuration

Tailwind v4 uses CSS-first config via `@theme`. Place in `app/globals.css`:

```css
@import "tailwindcss";

@theme {
  --color-background: oklch(var(--bg));
  --color-surface: oklch(var(--surface));
  --color-surface-elevated: oklch(var(--surface-elevated));
  --color-surface-sunken: oklch(var(--surface-sunken));
  --color-primary: oklch(var(--primary));
  --color-primary-foreground: oklch(var(--primary-foreground));
  --color-accent: oklch(var(--accent));
  --color-accent-foreground: oklch(var(--accent-foreground));
  --color-muted: oklch(var(--muted));
  --color-muted-foreground: oklch(var(--muted-foreground));
  --color-foreground: oklch(var(--text));
  --color-border: oklch(var(--border));
  --color-ring: oklch(var(--ring));
  --color-success: oklch(var(--success));
  --color-warning: oklch(var(--warning));
  --color-danger: oklch(var(--danger));

  --font-display: "Fraunces", ui-serif, Georgia, serif;
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
  --font-bn: "Noto Serif Bengali", "Fraunces", serif;

  --radius: 0.5rem;
  --radius-sm: 0.25rem;
  --radius-lg: 0.75rem;
  --radius-xl: 1rem;
  --radius-2xl: 1.5rem;

  --shadow-sm: 0 1px 2px 0 oklch(0% 0 0 / 0.04);
  --shadow: 0 1px 3px 0 oklch(0% 0 0 / 0.06), 0 1px 2px -1px oklch(0% 0 0 / 0.04);
  --shadow-md: 0 4px 6px -1px oklch(0% 0 0 / 0.07), 0 2px 4px -2px oklch(0% 0 0 / 0.05);
  --shadow-lg: 0 10px 15px -3px oklch(0% 0 0 / 0.08), 0 4px 6px -4px oklch(0% 0 0 / 0.06);
  --shadow-xl: 0 25px 50px -12px oklch(0% 0 0 / 0.18);
}
```

### 8.6 Tailwind v3 fallback configuration

If using Tailwind v3, use `tailwind.config.ts`:

```ts
import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "oklch(var(--bg) / <alpha-value>)",
        surface: "oklch(var(--surface) / <alpha-value>)",
        "surface-elevated": "oklch(var(--surface-elevated) / <alpha-value>)",
        "surface-sunken": "oklch(var(--surface-sunken) / <alpha-value>)",
        primary: {
          DEFAULT: "oklch(var(--primary) / <alpha-value>)",
          foreground: "oklch(var(--primary-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "oklch(var(--accent) / <alpha-value>)",
          foreground: "oklch(var(--accent-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "oklch(var(--muted) / <alpha-value>)",
          foreground: "oklch(var(--muted-foreground) / <alpha-value>)",
        },
        foreground: "oklch(var(--text) / <alpha-value>)",
        border: "oklch(var(--border) / <alpha-value>)",
        ring: "oklch(var(--ring) / <alpha-value>)",
        success: "oklch(var(--success) / <alpha-value>)",
        warning: "oklch(var(--warning) / <alpha-value>)",
        danger: "oklch(var(--danger) / <alpha-value>)",
      },
      fontFamily: {
        display: ["Fraunces", "ui-serif", "Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
        bn: ['"Noto Serif Bengali"', "Fraunces", "serif"],
      },
      borderRadius: {
        sm: "0.25rem",
        DEFAULT: "0.5rem",
        lg: "0.75rem",
        xl: "1rem",
        "2xl": "1.5rem",
      },
    },
  },
  plugins: [require("@tailwindcss/typography"), require("tailwindcss-animate")],
} satisfies Config;
```

### 8.7 Theme toggle behaviour

- Default: `prefers-color-scheme` from OS.
- User override: persisted in `localStorage` under key `theme` (`"light" | "dark" | "system"`).
- Implementation: `next-themes` package recommended.
- Toggle UI: animated sun/moon morph icon in the navbar (CSS-only or Lucide icons with framer transition). 200ms duration.
- **Avoid FOUC:** Inline blocking script in `<head>` that sets `data-theme` before first paint.

---

## 9. Design System — Typography

### 9.1 Font stack

| Role | Family | Weights to load | Notes |
|---|---|---|---|
| Display (H1, H2, hero) | **Fraunces** | 300, 400, 600, 900 + optical size axis | Variable font, expressive serif with optical-size axis. Sets the editorial tone. |
| Body & UI | **Inter** | 400, 500, 600 | Variable font, neutral humanist sans. The workhorse. |
| Mono (data, code) | **JetBrains Mono** | 400 | Used sparingly — for codes, IDs, schema previews. |
| Bengali | **Noto Serif Bengali** | 400, 600 | Fallback to Fraunces for Latin within Bengali content. |
| Devanagari (Hindi) | **Tiro Devanagari Hindi** | 400 | Calm, traditional reading face. |

### 9.2 Google Fonts loader

```html
<link
  rel="preconnect"
  href="https://fonts.googleapis.com"
/>
<link
  rel="preconnect"
  href="https://fonts.gstatic.com"
  crossorigin
/>
<link
  href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,600;9..144,900&family=Inter:wght@400;500;600&family=JetBrains+Mono&family=Noto+Serif+Bengali:wght@400;600&family=Tiro+Devanagari+Hindi&display=swap"
  rel="stylesheet"
/>
```

> **Better:** Use `next/font` for automatic self-hosting and zero layout shift.

```ts
// app/fonts.ts
import { Fraunces, Inter, JetBrains_Mono, Noto_Serif_Bengali, Tiro_Devanagari_Hindi } from "next/font/google";

export const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "600", "900"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-display",
});

export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-sans",
});

export const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-mono",
});

export const notoBengali = Noto_Serif_Bengali({
  subsets: ["bengali"],
  weight: ["400", "600"],
  display: "swap",
  variable: "--font-bn",
});

export const tiroHindi = Tiro_Devanagari_Hindi({
  subsets: ["devanagari"],
  weight: ["400"],
  display: "swap",
  variable: "--font-hi",
});
```

### 9.3 Type scale (fluid, clamp-based)

Designed for a 320px–1440px viewport range.

| Step | Token | clamp() | Used for |
|---|---|---|---|
| 9 | `--text-9xl` | `clamp(4.5rem, 3.4rem + 5.5vw, 7.5rem)` | Hero display |
| 8 | `--text-8xl` | `clamp(3.5rem, 2.7rem + 4vw, 5.5rem)` | Page title |
| 7 | `--text-7xl` | `clamp(2.75rem, 2.2rem + 2.75vw, 4.25rem)` | Section H2 |
| 6 | `--text-6xl` | `clamp(2.25rem, 1.85rem + 2vw, 3.25rem)` | Card title |
| 5 | `--text-5xl` | `clamp(1.75rem, 1.5rem + 1.25vw, 2.5rem)` | H3 |
| 4 | `--text-4xl` | `clamp(1.5rem, 1.35rem + 0.75vw, 2rem)` | H4 / lead |
| 3 | `--text-3xl` | `clamp(1.25rem, 1.15rem + 0.5vw, 1.5rem)` | Subhead |
| 2 | `--text-2xl` | `1.125rem` (18px) | Body large |
| 1 | `--text-base` | `1rem` (16px) | Body default |
| 0 | `--text-sm` | `0.875rem` (14px) | Caption / meta |
| -1 | `--text-xs` | `0.75rem` (12px) | Eyebrow / micro |

### 9.4 Typographic rules

- **Body line-height:** 1.65 (generous for long-form medical content).
- **Display line-height:** 1.05–1.1 (tight, dramatic).
- **Letter-spacing on display:** `-0.02em` to `-0.035em` at large sizes (Fraunces optical size axis handles this when set correctly).
- **Eyebrow style:** Inter, weight 500, uppercase, `letter-spacing: 0.12em`, `text-sm`, accent color.
- **Pull quotes:** Fraunces Light Italic, `text-5xl`, with a thin accent-colored vertical bar on the left (4px wide).
- **Body in long-form articles:** Max width `65ch`. Use Tailwind's `prose-stone` plugin, customized with brand tokens.
- **Drop caps:** First paragraph of long articles can use a 4-line drop cap in Fraunces Black, accent color. CSS only.
- **Numbers:** Tabular numerals for data tables (`font-variant-numeric: tabular-nums`).

---

## 10. Design System — Spacing, Radii, Shadows

### 10.1 Spacing scale (4-pt base)

| Token | Value | Use |
|---|---|---|
| `--space-0` | 0 | — |
| `--space-1` | 0.25rem (4px) | Hairline gap |
| `--space-2` | 0.5rem (8px) | Tight |
| `--space-3` | 0.75rem (12px) | Form fields |
| `--space-4` | 1rem (16px) | Default padding |
| `--space-5` | 1.5rem (24px) | Card padding |
| `--space-6` | 2rem (32px) | Section spacing (mobile) |
| `--space-7` | 3rem (48px) | Section spacing (tablet) |
| `--space-8` | 4rem (64px) | Section spacing (desktop) |
| `--space-9` | 6rem (96px) | Major break |
| `--space-10` | 8rem (128px) | Hero / between major sections |

### 10.2 Border radii

Subtle, *not* over-rounded — a medical/editorial brand earns trust through restraint.

| Token | Value | Use |
|---|---|---|
| `--radius-sm` | 4px | Inputs, badges |
| `--radius` | 8px | Buttons, small cards |
| `--radius-lg` | 12px | Cards |
| `--radius-xl` | 16px | Modals, hero panels |
| `--radius-2xl` | 24px | Image containers, large cards |
| `--radius-full` | 9999px | Avatars, pill-shaped CTAs |

### 10.3 Shadows

Soft, layered, low-saturation. Always paired with a subtle border in light mode.

| Token | Value |
|---|---|
| `--shadow-sm` | `0 1px 2px 0 oklch(0% 0 0 / 0.04)` |
| `--shadow` | `0 1px 3px 0 oklch(0% 0 0 / 0.06), 0 1px 2px -1px oklch(0% 0 0 / 0.04)` |
| `--shadow-md` | `0 4px 6px -1px oklch(0% 0 0 / 0.07), 0 2px 4px -2px oklch(0% 0 0 / 0.05)` |
| `--shadow-lg` | `0 10px 15px -3px oklch(0% 0 0 / 0.08), 0 4px 6px -4px oklch(0% 0 0 / 0.06)` |
| `--shadow-xl` | `0 25px 50px -12px oklch(0% 0 0 / 0.18)` |

### 10.4 Breakpoints

| Token | Value | Device |
|---|---|---|
| `sm` | 640px | Large phone |
| `md` | 768px | Tablet portrait |
| `lg` | 1024px | Tablet landscape / small laptop |
| `xl` | 1280px | Desktop |
| `2xl` | 1536px | Large desktop |

> **India context:** Design mobile-first. Test extensively on 360×640 (the most common Android resolution in the Northeast).

### 10.5 Z-index scale

| Token | Value | Use |
|---|---|---|
| `--z-base` | 0 | Default |
| `--z-elevated` | 10 | Cards on hover |
| `--z-sticky` | 20 | Sticky nav |
| `--z-overlay` | 30 | Drawers, sheets |
| `--z-modal` | 40 | Modals |
| `--z-toast` | 50 | Toasts |
| `--z-tooltip` | 60 | Tooltips |

---

## 11. Motion & Animation Specification

### 11.1 Philosophy

> **Subtle, slow, intentional.** Motion is a language of trust and craft. It tells the visitor: *this practitioner is unhurried, considered, present.* Restraint is the brief.

### 11.2 Easing curves

| Token | Value | Use |
|---|---|---|
| `--ease-default` | `cubic-bezier(0.4, 0, 0.2, 1)` | Standard transitions |
| `--ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | **Hero / scroll reveals (most-used)** |
| `--ease-in-out-quart` | `cubic-bezier(0.76, 0, 0.24, 1)` | Page transitions |
| `--ease-out-back` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Toast appearances (sparingly) |

### 11.3 Duration tokens

| Token | Value | Use |
|---|---|---|
| `--duration-instant` | 100ms | Hover state changes |
| `--duration-fast` | 200ms | Button presses, theme toggle |
| `--duration-base` | 300ms | Default transitions |
| `--duration-slow` | 500ms | Modal enter, drawer slide |
| `--duration-scenic` | 800ms | Hero reveals, large image fades |

### 11.4 Micro-interactions catalogue

| Element | Trigger | Animation |
|---|---|---|
| **Primary button** | Hover | `scale(1.02)` + `bg` shift to accent over 200ms ease-out-expo. On press: `scale(0.98)`. |
| **Text link** | Hover | Underline reveal — animated `background-size: 0% 1px → 100% 1px` from left, 250ms ease-out-expo. Color stays. |
| **Card** | Hover | Shadow grows from `--shadow` to `--shadow-md`, image inside scales `1.03` over 400ms. |
| **Image** | Initial mount | Blur-up reveal: `filter: blur(12px) → 0`, 500ms. |
| **Theme toggle** | Click | Sun↔moon morph using a single SVG with two paths, transitioned via stroke-dashoffset and rotate 90°, 300ms. |
| **Navbar** | Scroll past 80px | Background fades in (`bg-surface/80` + `backdrop-blur-md`), border appears, height shrinks from 80px → 64px. 200ms. |
| **Form input** | Focus | Ring color animates from `transparent → --ring`, label floats up with 12px y-shift + scale 0.85, 200ms. |
| **Tooltip** | Hover (delay 400ms) | Fade-in + 4px y-shift, 150ms. |
| **Accordion (FAQ)** | Click | Height + opacity transition, 300ms ease-out. Chevron rotates 180°. |

### 11.5 Scroll-driven animations

Use the **CSS `animation-timeline: view()`** API where supported, with Framer Motion fallback for older browsers.

| Pattern | Description |
|---|---|
| **Fade-in-up** | On section enter (75% viewport), `opacity 0 → 1` and `translateY 24px → 0` over 600ms ease-out-expo. |
| **Stagger reveal** | List items reveal with 80ms stagger. Used for credential strip, condition grid, journal cards. |
| **Hero portrait slow zoom** | Hero image scales `1 → 1.06` over the first 800px of scroll. |
| **Section divider grow** | Thin horizontal accent line draws from 0 → full width as section enters viewport. |
| **Pull-quote highlight** | Background highlight bar animates `width 0 → 100%` left-to-right when quote enters view. |
| **Numerical counters** | Stats (e.g., "11+ years," "5 languages") count up from 0 over 1200ms when in view. (Used sparingly — at most once per page.) |
| **Reading progress bar** | 2px accent bar at top of long-form articles, tied to scroll progress. |

### 11.6 Page transitions

Use **Next.js View Transitions API** (supported in Chrome / Edge; Framer Motion fallback for Safari/Firefox).

- **Default:** 250ms cross-fade with 8px y-shift.
- **Article → article:** Hero image slides up + fades to make space for new article.
- **Image gallery:** Shared element transition for clicked image.

### 11.7 Hero treatment

For the home hero, recommend **one** of:

1. **(Recommended) Cinematic still:** Editorial portrait with slow 5% zoom over 8s loop, plus an 800ms fade-in of the H1 (mask-clip from below), then 200ms-staggered fade-in of credential strip. Single GSAP timeline.

2. **Kinetic name reveal:** Wordmark "Dr. Abdus Sahid" types or fades in letter-by-letter with 40ms stagger, accent color, then settles into final position.

3. **Animated grain overlay:** A subtle SVG noise texture at 4% opacity, animated via `<feTurbulence>` baseFrequency oscillation. Adds tactile film-grain warmth. **Must respect `prefers-reduced-motion`.**

### 11.8 Library recommendations

| Library | Use | Why |
|---|---|---|
| **Framer Motion** (`motion/react`) | Component animations, page transitions, stagger | Most idiomatic React API; tree-shakeable; respects reduced-motion. |
| **GSAP** | Hero one-off timelines, complex SVG choreography | Best-in-class for sequenced animations; loaded only on home. |
| **Lenis** | Smooth scrolling | Premium scroll feel without sacrificing native scroll behaviour. |
| **CSS `animation-timeline: view()`** | Simple scroll reveals | Native, GPU-accelerated, zero JS. |
| **Lucide React** | Icons | Clean, consistent, hand-tunable. |

> **Bundle budget:** Total animation JS ≤ 30 KB gzipped. Load GSAP only on the home route.

### 11.9 Reduced-motion behaviour

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

- All scroll-driven animations: replace with instant reveal (opacity 1, no transform).
- Hero zoom: disabled.
- Smooth scroll (Lenis): disabled — fall back to native scroll.
- Theme toggle: instant.
- All purely decorative motion: removed.

### 11.10 Forbidden patterns

- ❌ Auto-playing background video on hero (kills LCP and data plans).
- ❌ Marquee text scrolling continuously.
- ❌ Spinning loaders for content already on the page.
- ❌ Parallax on every section (overused, motion-sickness inducing).
- ❌ Scroll-jacking (hijacking native scroll wheel).
- ❌ Excessive cursor-followers / magnetic effects across the whole page.
- ❌ Animated gradient backgrounds (cheap and dated).

---

## 12. Component Inventory

> Build these as React Server Components where possible. Mark client components only when needed (theme toggle, animations, forms).

| Component | Variant(s) | Client/Server | Notes |
|---|---|---|---|
| `Navbar` | Top, sticky | Client (theme + mobile menu) | Logo, nav, CTA, theme toggle |
| `Footer` | — | Server | NAP, sitemap, language switch |
| `Hero` | Home, page-level | Client (animations) | Configurable variant |
| `CredentialMarquee` | — | Server | Static row of credentials, CSS-only animation |
| `ApproachCards` | 3-up | Server | Icon + title + body |
| `ConditionGrid` | 6-up tile grid | Server | Hover lift |
| `FeaturedCase` | — | Server | Pull-quote + link |
| `JournalGrid` | 3-up, list | Server | Article cards |
| `LocationCard` | Compact, full | Server | Map embed lazy-loaded |
| `TestimonialCarousel` | — | Client | Embla Carousel; auto-advance off |
| `CTABand` | — | Server | "Book a consultation" |
| `Button` | primary, secondary, ghost, link, sizes sm/md/lg | Client | With loading state |
| `Input`, `Textarea`, `Select`, `Checkbox`, `Radio` | — | Client | Floating label |
| `Card` | default, elevated, sunken | Server | — |
| `Badge` | accent, success, warning, danger | Server | Used for "New", "Updated", language chips |
| `Tabs` | — | Client | For service / condition pages |
| `Accordion` | — | Client | FAQ |
| `Breadcrumbs` | — | Server | With JSON-LD |
| `LanguageSwitcher` | — | Client | EN / BN / HI |
| `ThemeToggle` | — | Client | Sun/moon morph |
| `ReadingProgress` | — | Client | 2px bar on articles |
| `TableOfContents` | — | Client | Sticky on long articles |
| `MedicalReviewerBlock` | — | Server | Reviewer name, credentials, date |
| `Disclaimer` | inline, full | Server | Required on YMYL pages |
| `WhatsAppButton` | floating, inline | Server | wa.me deep-link |
| `MapEmbed` | — | Client (after intersection) | Lazy Google Maps iframe |
| `ImageGallery` | — | Client | Lightbox |
| `Pagination` | — | Server | — |
| `EmptyState` | — | Server | For 404 / no results |

---

## 13. SEO Strategy

### 13.1 On-page SEO checklist (every page)

- ✅ Unique `<title>` 50–60 chars, brand suffix consistent
- ✅ Unique `<meta description>` 145–160 chars
- ✅ One `<h1>` per page, semantically meaningful
- ✅ Logical heading hierarchy (h2, h3, h4 — no skips)
- ✅ Canonical URL via `metadata.alternates.canonical`
- ✅ Open Graph + Twitter Card metadata
- ✅ Schema.org JSON-LD (see §13.3)
- ✅ Internal links to 3–5 related pages
- ✅ Image `alt` text describing content
- ✅ `next/image` with width, height, priority on LCP image
- ✅ `lang` attribute on `<html>`; `lang` on translated content
- ✅ Last-updated date visible on YMYL pages

### 13.2 Next.js Metadata API patterns

**Root layout** (`app/layout.tsx`):

```ts
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://drabdussahid.com"),
  title: {
    default: "Dr. Abdus Sahid — Classical Homeopathy in Silchar, Assam",
    template: "%s | Dr. Abdus Sahid",
  },
  description:
    "Classical homeopathic physician in Silchar, Assam, with 11+ years of practice at Niramoy Health Care. Constitutional care for paediatric, auto-immune, and women's health.",
  applicationName: "Dr. Abdus Sahid",
  authors: [{ name: "Dr. Abdus Sahid" }],
  keywords: [
    "homeopathy doctor Silchar",
    "classical homeopathy Assam",
    "Niramoy Health Care",
    "BHMS MD homeopathy",
    "constitutional homeopathy",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Dr. Abdus Sahid",
    images: [{ url: "/og-default.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "/",
      "bn-IN": "/bn",
      "hi-IN": "/hi",
    },
  },
};
```

**Dynamic article metadata** (`app/journal/[slug]/page.tsx`):

```ts
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/journal/${slug}` },
    openGraph: {
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: ["Dr. Abdus Sahid"],
      images: [post.coverImage],
    },
  };
}
```

### 13.3 Schema.org plan

**Site-level (in root layout):**

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://drabdussahid.com/#website",
      "url": "https://drabdussahid.com",
      "name": "Dr. Abdus Sahid",
      "inLanguage": "en-IN",
      "publisher": { "@id": "https://drabdussahid.com/#person" }
    },
    {
      "@type": "Person",
      "@id": "https://drabdussahid.com/#person",
      "name": "Dr. Abdus Sahid",
      "honorificPrefix": "Dr.",
      "honorificSuffix": "BHMS, MD (Hom.)",
      "jobTitle": "Homeopathic Physician",
      "worksFor": { "@id": "https://drabdussahid.com/#practice" },
      "alumniOf": [
        { "@type": "CollegeOrUniversity", "name": "Dr. B. R. Ambedkar University, Agra" },
        { "@type": "CollegeOrUniversity", "name": "Rajiv Gandhi University" }
      ],
      "knowsAbout": [
        "Classical Homeopathy",
        "Paediatric Homeopathy",
        "Auto-immune Disease",
        "Obstetrics and Gynaecology"
      ],
      "knowsLanguage": ["en", "hi", "bn", "as", "mni"],
      "sameAs": [
        "https://www.linkedin.com/in/dr-abdus-sahid-20463140",
        "https://www.instagram.com/abdus.sahid"
      ]
    },
    {
      "@type": "Physician",
      "@id": "https://drabdussahid.com/#practice",
      "name": "Dr. Abdus Sahid — Niramoy Health Care",
      "url": "https://drabdussahid.com",
      "telephone": "+91-{{OWNER_TO_CONFIRM}}",
      "image": "https://drabdussahid.com/og-default.jpg",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "{{OWNER_TO_CONFIRM}}",
        "addressLocality": "Silchar",
        "addressRegion": "Assam",
        "postalCode": "{{OWNER_TO_CONFIRM}}",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "{{OWNER_TO_CONFIRM}}",
        "longitude": "{{OWNER_TO_CONFIRM}}"
      },
      "medicalSpecialty": "Homeopathic",
      "isAcceptingNewPatients": true,
      "currenciesAccepted": "INR",
      "availableService": [
        { "@type": "MedicalProcedure", "name": "Constitutional homeopathic consultation" },
        { "@type": "MedicalProcedure", "name": "Paediatric homeopathic care" },
        { "@type": "MedicalProcedure", "name": "Auto-immune constitutional management" }
      ],
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          "opens": "{{OWNER_TO_CONFIRM}}",
          "closes": "{{OWNER_TO_CONFIRM}}"
        }
      ]
    }
  ]
}
```

**Per-page schema additions:**
- Articles → `BlogPosting` or `MedicalScholarlyArticle`
- Conditions → `MedicalWebPage` + `MedicalCondition`
- Services → `MedicalProcedure`
- FAQ → `FAQPage`
- Breadcrumbs → `BreadcrumbList`
- Reviews → `AggregateRating` + `Review` (only if real, verifiable)

### 13.4 sitemap.ts and robots.ts

**`app/sitemap.ts`:**

```ts
import type { MetadataRoute } from "next";
import { getAllArticles, getAllConditions, getAllServices, getAllLocations } from "@/lib/cms";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://drabdussahid.com";
  const staticUrls = [
    "", "about", "services", "conditions", "case-studies",
    "journal", "locations", "book", "contact", "testimonials",
    "press", "faq", "privacy", "terms", "medical-disclaimer",
  ].map((path) => ({
    url: `${base}/${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1.0 : 0.8,
  }));

  const articles = (await getAllArticles()).map((a) => ({
    url: `${base}/journal/${a.slug}`,
    lastModified: a.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // ...repeat for conditions, services, locations
  return [...staticUrls, ...articles];
}
```

**`app/robots.ts`:**

```ts
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/", "/admin/"] },
    ],
    sitemap: "https://drabdussahid.com/sitemap.xml",
    host: "https://drabdussahid.com",
  };
}
```

### 13.5 Internal linking strategy

- Every condition page links to: 2–3 related conditions, 1 case study, 1 service.
- Every article links to: 2 related articles, 1 condition, 1 service.
- Home links to: top 6 conditions, 3 services, 3 articles, 1 case study.
- Footer links to: every top-level page, all 5 location landings.

### 13.6 AEO / GEO (Answer Engine / Generative Engine Optimization)

For ChatGPT, Perplexity, Gemini, Claude visibility:

- Publish an `llms.txt` at the root (full bio + key facts in plain text).
- FAQ schema on every condition + service page.
- Speakable schema markup on key answer paragraphs.
- Clear, declarative opening sentences in articles ("Classical homeopathy is...").
- Author bylines linked to a comprehensive `Person` schema.

Sample `llms.txt`:

```
# Dr. Abdus Sahid

Homeopathic Physician practising classical, constitutional homeopathy at Niramoy Health Care, Silchar, Assam, India.

## Credentials
- BHMS, Rajiv Gandhi University (2008–2014)
- MD (Homeopathy), Dr. B. R. Ambedkar University, Agra (2016–2019)
- PGNAIH, National Academy of Homoeopathy (2015)

## Practice
- 11+ years of clinical experience (since September 2014)
- Clinical focus: paediatric homeopathy, auto-immune disease, obstetrics & gynaecology
- Languages: English, Hindi, Bengali, Assamese, Manipuri

## Notable case
- Pituitary Microadenoma — radiologically confirmed cure (38-y/o female)

## Contact
- Practice: Niramoy Health Care, Silchar, Assam, India
- Website: https://drabdussahid.com
```

---

## 14. Local / Geo SEO Strategy (India)

### 14.1 Google Business Profile (GBP) — single highest-ROI activity

| Element | Specification |
|---|---|
| Business name | `Dr. Abdus Sahid — Niramoy Health Care` (do **not** stuff "Best Homeopathy Doctor Silchar") |
| Primary category | `Homeopathic Practitioner` |
| Secondary categories | `Pediatrician`, `Family Practice Physician`, `Women's Health Clinic` (if appropriate) |
| Address | Exact, identical to website footer |
| Phone | One primary local number; tracked WhatsApp number as secondary |
| Hours | Synced to website weekly |
| Photos | 15+ photos: clinic exterior, interior, Dr. Sahid in white coat, waiting area, certificates wall, neighborhood landmarks. Refresh quarterly. |
| Description | 750 chars including: BHMS, MD (Hom.), 11+ years, Niramoy Health Care, classical homeopathy, paediatric, auto-immune, ObGyn, languages, neighborhood landmarks |
| Services | Add each of the 8 services with descriptions and "fees on request" |
| Posts | Weekly: case write-ups (anonymised), educational, condition-of-the-month, articles |
| Q&A | Pre-seed 10 common questions with detailed answers |
| Booking link | Direct to `/book` |
| Verification | Video verification (postal verification has long delays in Northeast India) |

### 14.2 NAP (Name, Address, Phone) — must be identical everywhere

**Master canonical NAP** (define once, copy verbatim):

```
Dr. Abdus Sahid — Niramoy Health Care
{{OWNER_TO_CONFIRM: full street address}}
Silchar, Cachar, Assam {{OWNER_TO_CONFIRM: pincode}}
+91 {{OWNER_TO_CONFIRM}}
```

**Sync to:** Google Business Profile, Practo, Lybrate, Justdial, Sulekha, IndiaMART (where applicable), Bing Places, Apple Maps Connect, Facebook page, Instagram bio, LinkedIn page, all medical directories.

**Tooling:** Use a Google Sheet as the canonical NAP record. Audit monthly.

### 14.3 India-specific directory presence

| Directory | Priority | Action |
|---|---|---|
| **Practo** | Critical | Complete profile, photos, services, fee, awards, education. Practo profiles rank highly for "[specialty] in [city]" queries. |
| **Lybrate** | High | Same data; backlinks to website. |
| **Justdial** | High | Verified business listing. |
| **Sulekha** | Medium | Listing + reviews. |
| **AYUSH directories** | High | List on official AYUSH / National Health Portal (NHP) directories. |
| **Bing Places** | Low | Easy win, takes 10 minutes. |
| **Apple Maps** | Low | Important for iOS users / diaspora. |
| **Healthgrades / Doctolib (international)** | Low | Only if targeting NRI diaspora. |

### 14.4 Hyper-local keyword map

Target the **specific neighborhood**, not just the city. Keywords are mapped to landing pages:

| Page | Primary keywords | Secondary |
|---|---|---|
| `/` | homeopathy doctor silchar, best homeopath silchar | classical homeopathy assam |
| `/locations/silchar` | homeopathy clinic in silchar, niramoy health care silchar | homeopath near {neighborhood} silchar |
| `/locations/cachar` | homeopathy doctor cachar, best homeopath in cachar district | — |
| `/locations/karimganj` | homeopathy doctor karimganj | — |
| `/locations/hailakandi` | homeopathy doctor hailakandi | — |
| `/conditions/eczema` | eczema homeopathy treatment, homeopathy for eczema in silchar | — |
| `/conditions/pcos` | pcos homeopathy treatment silchar, best pcos homeopath assam | — |

> **Owner to share:** the exact neighborhood (e.g., "near {landmark}"). This unlocks pages titled `Homeopathy doctor near {landmark}, Silchar` which rank exceptionally well for hyper-local queries.

### 14.5 Reviews strategy

> **CCH advertising guidelines** restrict solicited testimonials. Build review velocity organically.

- After follow-up, share a **single QR code** (printed in the clinic) → shortlink to GBP review.
- No incentives. No drafts to copy. Encourage authentic, voluntary reviews.
- **Respond to every review** within 48 hours, professionally and warmly. Never share patient details in responses.
- **Target review velocity:** 3–5 new reviews per month (Silchar is a smaller market — 50 reviews here outweighs 200 reviews in Mumbai).

### 14.6 WhatsApp as primary channel

- Floating WhatsApp button on every page (bottom-right, 56px circle, accent color, slight bounce on initial appear after 2s scroll).
- Pre-filled message: `Hello Dr. Sahid, I would like to book a consultation. My name is...`
- Tracked via UTM parameters in `wa.me` link.
- WhatsApp Business API integration recommended (post-launch, month 6+) for automated FAQ + appointment confirmation.

### 14.7 Local content calendar

| Month | Theme | Output |
|---|---|---|
| 1 | Foundation | Home, About, all locations, top 5 conditions, top 5 services |
| 2 | Authority | Pituitary case study, 3 long-form articles |
| 3 | Hyper-local | 3 location pages (Cachar, Karimganj, Hailakandi), 3 articles |
| 4 | Bilingual | First 3 Bengali articles, FAQ in Bengali |
| 5 | Press | Submit case to homeopathic journal, get backlink |
| 6 | Reviews push | QR codes printed, review velocity drive |
| 7–12 | Sustained | 2 articles + 1 case study per month |

---

## 15. Performance & Core Web Vitals

### 15.1 Targets

| Metric | Target (mobile, 75th pct) | Status |
|---|---|---|
| **LCP** | ≤ 1.8s | Hero portrait must use `priority` + AVIF/WebP + responsive sizes |
| **INP** | ≤ 150ms | No third-party scripts on critical path; defer all non-essential |
| **CLS** | ≤ 0.05 | Reserve image dimensions; use `next/font` (zero font CLS) |
| **TTFB** | ≤ 600ms | Vercel Edge / SSG + ISR |
| **Total page weight** | ≤ 800 KB initial (HTML + critical CSS + first image) |
| **JS bundle (initial)** | ≤ 90 KB gzipped |
| **Lighthouse Mobile** | Performance ≥ 95, A11y 100, Best Practices ≥ 95, SEO 100 |

### 15.2 Image strategy

- Use `next/image` exclusively. No raw `<img>`.
- Format: AVIF first, WebP fallback, JPEG for safari old.
- Hero image: `priority` + `sizes` set, ~80 KB target.
- Gallery thumbnails: blur-up placeholder (`placeholder="blur"`).
- Cloudinary or Vercel Image Optimization for transformations.
- All images compressed to < 100 KB unless dimensions explicitly demand more.
- `loading="lazy"` for below-fold images.
- Always specify `width` and `height` to prevent CLS.

### 15.3 Font strategy

- `next/font` self-hosts and inlines critical font CSS.
- Subset to Latin + Bengali + Devanagari only.
- `font-display: swap`.
- Preload only the display font's primary weight.
- Variable fonts where available (Fraunces, Inter).

### 15.4 JS strategy

- Server Components by default.
- Client components: navbar (theme + menu), forms, animations, theme toggle, carousel.
- No global state library (use React Context or props).
- `dynamic()` import for heavy components (carousel, map).
- Tree-shake icon library (Lucide imports per-icon).
- No Moment.js (use `date-fns` or `Intl.DateTimeFormat`).

### 15.5 Third-party scripts

- **Analytics:** Vercel Analytics + Plausible (privacy-friendly, ~1 KB) — both via `next/script` with `strategy="afterInteractive"`.
- **No** Google Analytics 4 (privacy + bundle size + DPDP friction).
- **No** Hotjar / Mouseflow / FullStory (privacy + DPDP).
- **No** chat widgets (use WhatsApp deep-link instead).
- **Maps:** lazy-load Google Maps iframe only on intersection (saves ~400 KB on first load).

### 15.6 Caching strategy

- Static pages → SSG with `revalidate: 3600` (ISR).
- Article pages → ISR with `revalidate: 86400`.
- API routes (book form) → no cache, `Cache-Control: no-store`.
- CDN edge cache TTL: 24h for static assets.

### 15.7 Performance budget enforcement

- Lighthouse CI on every PR (GitHub Actions).
- Bundle size budget enforced via `@next/bundle-analyzer` + size-limit.
- Block PRs that regress LCP > 200ms or bundle > 10 KB.

---

## 16. Technical Architecture

### 16.1 Stack

| Layer | Choice | Rationale |
|---|---|---|
| **Framework** | Next.js 15+ (App Router) | Best-in-class SEO + perf; Server Components + streaming |
| **Language** | TypeScript (strict mode) | Type safety, scales |
| **Styling** | Tailwind CSS v4 | CSS-first config; design tokens; bundle-tiny |
| **Component primitives** | Radix UI + shadcn/ui patterns (custom-themed) | Accessible primitives, full control over design |
| **Animation** | Framer Motion + GSAP (home only) + Lenis | See §11.8 |
| **CMS** | **Sanity** (recommended) — or Contentlayer 2 if content rarely changes | Sanity gives Dr. Sahid a friendly editor; Contentlayer is git-based |
| **Forms** | Server Actions + Zod validation + Resend for email | No client-side runtime |
| **Auth (admin)** | Clerk or Auth.js (only if multi-user content) | Owner only — magic-link |
| **Hosting** | Vercel (Pro plan, Mumbai region) | Native Next.js, edge functions, global CDN with India PoPs |
| **Database (form leads)** | Supabase Postgres (Mumbai region) | Free tier, GDPR + DPDP, simple |
| **Email** | Resend | Best DX, 100/day free |
| **Maps** | Google Maps embed (lazy) | Familiar UX for Indian users |
| **Image hosting** | Vercel Image Optimization (default) or Cloudinary | Both work; Cloudinary cheaper at scale |
| **Search** | Algolia (free tier, 10k searches/mo) — or simple client-side filter | Algolia for journal/conditions search |
| **Reviews** | Embedded GBP reviews (server-fetched, cached daily) | Honest, real-time; no fake testimonials |
| **Analytics** | Vercel Analytics + Plausible | Privacy-friendly |
| **Error tracking** | Sentry | Free tier sufficient |
| **CI/CD** | GitHub Actions → Vercel | Standard |

### 16.2 Project structure

```
/app
  /(marketing)
    /about/page.tsx
    /services/[slug]/page.tsx
    /conditions/[slug]/page.tsx
    /case-studies/[slug]/page.tsx
    /journal/[slug]/page.tsx
    /locations/[slug]/page.tsx
    /book/page.tsx
    /contact/page.tsx
    /testimonials/page.tsx
    /press/page.tsx
    /faq/page.tsx
    /privacy/page.tsx
    /terms/page.tsx
    /medical-disclaimer/page.tsx
    /layout.tsx
    /page.tsx                 # home
  /api
    /book/route.ts            # form submission
    /og/route.ts              # dynamic OG images
  /[lang]                     # bn, hi alternates
  /sitemap.ts
  /robots.ts
  /llms.txt/route.ts
  /globals.css
  /layout.tsx                 # root
/components
  /ui                         # primitives (button, input, card)
  /layout                     # navbar, footer
  /marketing                  # hero, condition-grid, etc.
  /sections
/lib
  /cms                        # Sanity client
  /seo                        # schema generators
  /utils
/content
  /case-studies
  /journal
/public
  /og
  /icons
/sanity                       # if Sanity Studio
```

### 16.3 Environment variables

```
NEXT_PUBLIC_SITE_URL=https://drabdussahid.com
NEXT_PUBLIC_GA_ID=                    # leave empty; use Plausible
SANITY_PROJECT_ID=
SANITY_DATASET=production
SANITY_API_READ_TOKEN=
RESEND_API_KEY=
SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
TURNSTILE_SECRET_KEY=
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
PLAUSIBLE_DOMAIN=drabdussahid.com
```

---

## 17. Accessibility & i18n

### 17.1 WCAG 2.2 AA — non-negotiables

- ✅ **Color contrast** ≥ 4.5:1 for body text, ≥ 3:1 for large text and UI components. (All tokens above pass at AAA in light, AA in dark.)
- ✅ **Keyboard navigation** — every interactive element reachable, visible focus ring (`--ring`).
- ✅ **Screen reader** — semantic HTML, proper heading order, ARIA only when native HTML can't express it.
- ✅ **Skip-to-content** link at top of every page.
- ✅ **Forms** — labels associated with inputs, error messages announced via `aria-live`.
- ✅ **Images** — meaningful `alt` text or `alt=""` for decorative.
- ✅ **Motion** — `prefers-reduced-motion` respected globally.
- ✅ **Touch targets** ≥ 44×44px on mobile.
- ✅ **Language attribute** correctly set per content block (`lang="bn"` for Bengali sections).
- ✅ **Tested** with axe DevTools, Lighthouse A11y, NVDA, VoiceOver.

### 17.2 Internationalization

- **Locales (v1):** `en-IN` (default), `bn-IN` (Bengali), `hi-IN` (Hindi).
- **Routing:** sub-path (`/bn/`, `/hi/`).
- **Implementation:** Next.js `i18n` routing or `next-intl`.
- **Translation strategy:** Manual, by Dr. Sahid — automated translation is unacceptable for medical content. Prioritize Home, About, top 5 conditions, top 5 services, FAQ.
- **Hreflang tags** in metadata `alternates.languages`.
- **Font handling:** `:lang(bn)` selector applies `font-family: var(--font-bn)`.
- **Number / date formatting:** `Intl.NumberFormat` and `Intl.DateTimeFormat` with locale.

---

## 18. Analytics, Privacy & DPDP Compliance

### 18.1 Analytics

- **Vercel Analytics** — first-party, privacy-friendly, no cookies.
- **Plausible** — first-party, privacy-friendly, no cookies, lightweight.
- **No Google Analytics.** GA4 requires consent banners under DPDP and adds bundle weight.

### 18.2 India DPDP Act 2023 — what this site needs

The DPDP Act applies to processing personal data of individuals in India.

| Requirement | Implementation |
|---|---|
| **Notice** | Privacy policy clearly explains: what data, why, how long, with whom, rights |
| **Consent** | Explicit, granular, with itemized purposes. Pre-checked boxes are not consent. |
| **Lawful basis** | Consent for marketing; "performance of contract" for booking forms |
| **Purpose limitation** | Don't use booking-form data for marketing without separate consent |
| **Data minimization** | Don't ask for data you don't need. Email is optional. |
| **Storage limitation** | Auto-purge unconverted leads after 90 days |
| **Data principal rights** | Provide access, correction, erasure mechanisms (email-based) |
| **Children's data** | Verifiable parental consent for under-18s. Booking form requires "Are you the patient or guardian?" |
| **Notification of breaches** | Document incident response plan |
| **Grievance officer** | Name and email of grievance officer in privacy policy |
| **Cross-border transfer** | If using non-Indian providers (Vercel, Resend), declare in privacy policy |

### 18.3 Cookie & consent banner

Since the site uses no tracking cookies (Vercel + Plausible are cookieless), a cookie banner is **not required**. A simple footer link to `/privacy` is sufficient. If Google Maps embeds are used, lazy-load with consent check.

### 18.4 Privacy policy outline (to be drafted by lawyer)

1. Who we are (name, contact, grievance officer)
2. What data we collect (booking form, contact form)
3. Why we collect it (consultation booking, communication)
4. Lawful basis (consent + contract performance)
5. How long we keep it (90 days for unconverted, 7 years for patient records per medical record retention norms)
6. Who we share it with (no third parties without consent; list processors: Resend, Supabase, Vercel)
7. Your rights (access, correction, erasure, withdraw consent)
8. Cross-border transfers (Vercel — US/EU; Resend — EU/US)
9. How to contact us
10. Children's data
11. Changes to this policy
12. Date of last update

### 18.5 NMC / CCH advertising compliance

- **No** "Best in Silchar," "Top homeopath in India," "Guaranteed cure," or "100% success."
- **No** before/after photos of patients.
- **No** discount or promotional pricing displayed.
- **Required disclosures** on every clinical page: BHMS, MD (Hom.), CCH/State Homoeopathy Board registration number.
- Case studies must be anonymised, with consent on file.
- Refer all unproven claims to appropriate evidence with citations.

---

## 19. Content Workflow & Governance

### 19.1 Roles

| Role | Person | Responsibility |
|---|---|---|
| **Editor-in-chief** | Dr. Abdus Sahid | Final approval on all clinical content |
| **Medical reviewer** | Dr. Abdus Sahid + (optional) external peer | Sign-off on condition pages and case studies |
| **Translator (BN/HI)** | {{OWNER_TO_CONFIRM}} | Native-speaker translations |
| **SEO/content manager** | Agency / freelancer | Drafts, on-page SEO, internal linking |
| **Web dev** | Agency | Builds and maintains site |

### 19.2 Article publishing workflow

1. Draft (writer) → in CMS as `draft`
2. Review (Dr. Sahid) → marks corrections
3. Final draft (writer) → assigns reviewer + date reviewed
4. Publish → triggers ISR rebuild + sitemap update
5. Distribute → cross-post to LinkedIn, Instagram (with link), GBP post

### 19.3 Update cadence

- **Condition pages:** Reviewed every 12 months. `dateModified` updated.
- **Case studies:** Locked once published.
- **Journal articles:** Updated as new evidence emerges; older articles get a "Last reviewed" header.
- **Locations:** Hours and contact synced weekly.
- **Schema:** Review and refresh quarterly.

### 19.4 Tone of voice — content guidelines

- **Use the first person** ("I have observed in my practice...") for clinical pages, signed by Dr. Sahid.
- **Use plain language.** Define jargon on first use.
- **Avoid superlatives** ("most effective," "best," "miraculous").
- **Cite sources** with footnote-style numbered citations linking to authoritative bodies (CCRH, AYUSH, WHO, peer-reviewed journals).
- **Set realistic expectations.** Always include a section on "what homeopathy can and cannot offer for this condition."
- **Add a medical disclaimer** at the end of every clinical page.

---

## 20. Launch Checklist & 90-Day Playbook

### 20.1 Pre-launch checklist

#### Foundations
- [ ] Domain registered and DNS set
- [ ] Vercel project deployed
- [ ] Sanity Studio set up with Dr. Sahid as editor
- [ ] Resend domain verified (DKIM/SPF/DMARC)
- [ ] Supabase project provisioned (Mumbai region)
- [ ] Sentry project + DSN
- [ ] Plausible account configured
- [ ] All env vars set in Vercel

#### Content
- [ ] Home page approved by Dr. Sahid
- [ ] About page approved
- [ ] All 8 service pages approved
- [ ] Top 5 condition pages approved
- [ ] 1 flagship case study published (Pituitary Microadenoma)
- [ ] 5 launch journal articles published
- [ ] Silchar location page approved
- [ ] Privacy policy reviewed by lawyer
- [ ] Terms reviewed by lawyer
- [ ] Medical disclaimer drafted

#### Design + UX
- [ ] All breakpoints reviewed (360, 768, 1024, 1440, 1920)
- [ ] Light + dark themes reviewed on every page
- [ ] All animations tested with `prefers-reduced-motion`
- [ ] All interactive elements keyboard-tested
- [ ] axe DevTools — 0 critical issues

#### SEO
- [ ] All page titles + meta descriptions filled
- [ ] OG images for every page (or dynamic OG via `/api/og`)
- [ ] sitemap.xml validates
- [ ] robots.txt validates
- [ ] llms.txt published
- [ ] Schema.org validates via Google Rich Results Test
- [ ] Internal linking complete (5+ links per page)

#### Performance
- [ ] Lighthouse Mobile ≥ 95 on home, about, condition, article
- [ ] All images optimised (< 100 KB unless justified)
- [ ] All fonts via `next/font` (no FOIT)
- [ ] No console errors
- [ ] Bundle analyzer reviewed

#### Local SEO
- [ ] Google Business Profile claimed and verified
- [ ] GBP NAP matches website footer
- [ ] 15+ photos on GBP
- [ ] All 8 services added on GBP
- [ ] Practo profile created
- [ ] Lybrate profile created
- [ ] Justdial listing created
- [ ] All directories use master canonical NAP

#### Compliance
- [ ] Privacy policy live
- [ ] Terms live
- [ ] Medical disclaimer on every clinical page
- [ ] CCH/State Homoeopathy registration number visible
- [ ] No prohibited claims ("best," "guaranteed," "cure")
- [ ] Booking form has explicit consent checkbox
- [ ] Grievance officer contact in privacy policy

#### Technical
- [ ] HTTPS only; HSTS header set
- [ ] CSP header configured
- [ ] X-Frame-Options: DENY
- [ ] X-Content-Type-Options: nosniff
- [ ] Permissions-Policy minimal
- [ ] 301 redirects from `.in` to `.com`
- [ ] 404 page designed
- [ ] 500 page designed
- [ ] Search Console verified
- [ ] Sitemap submitted to Search Console
- [ ] Bing Webmaster Tools verified

### 20.2 Day 1–7 (launch week)

- Submit sitemap to Google + Bing
- Request indexing for top 10 pages
- Cross-post launch to LinkedIn, Instagram, WhatsApp status
- Email existing patients with launch announcement (consent-based list only)
- Print clinic-side QR codes for GBP reviews

### 20.3 Day 8–30

- Daily: respond to any GBP / Practo reviews
- Weekly: 1 GBP post (case, article, condition spotlight)
- Weekly: 1 new article
- Weekly: 1 new GBP photo
- Monthly: NAP audit across all directories

### 20.4 Day 31–90

- Build first 3 backlinks (homeopathic associations, local press, medical college alumni)
- First review-velocity push (target +15 reviews)
- Add 3 location landing pages (Cachar, Karimganj, Hailakandi)
- Begin Bengali translation of top 5 pages
- First Search Console review: any pages with impressions but low CTR? Iterate titles/meta.
- First Core Web Vitals field data review: which pages need optimization?

### 20.5 Day 91–180

- Internationalization expansion: complete BN translations
- Begin HI translations
- 10 long-form articles published (cumulative)
- Backlinks: target 20+ referring domains
- Reviews: target 50+ on GBP
- First case study refresh / update

---

## 21. Appendices

### Appendix A — Sample copy (hero)

> **English (default):**
> *Eyebrow:* Classical Homeopathy · Silchar, Assam
> *H1:* Classical homeopathy. Eleven years. One unhurried consultation at a time.
> *Subtitle:* Dr. Abdus Sahid practises constitutional homeopathy at Niramoy Health Care — listening for the patient behind the symptoms across paediatric, auto-immune, and women's health cases.
> *CTA:* Book a consultation
>
> **Bengali (translation guidance — owner to finalise with native speaker):**
> *Eyebrow:* শাস্ত্রীয় হোমিওপ্যাথি · শিলচর, আসাম
> *H1:* শাস্ত্রীয় হোমিওপ্যাথি। এগারো বছরের অভিজ্ঞতা। প্রতিটি রোগীর জন্য একটি নিরবচ্ছিন্ন পরামর্শ।

### Appendix B — Sample condition page schema (Eczema)

```json
{
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "@id": "https://drabdussahid.com/conditions/eczema",
  "url": "https://drabdussahid.com/conditions/eczema",
  "name": "Homeopathic care for eczema — a constitutional approach",
  "description": "An overview of how classical, constitutional homeopathy approaches eczema in adults and children, with realistic expectations.",
  "inLanguage": "en-IN",
  "lastReviewed": "2026-05-01",
  "reviewedBy": {
    "@type": "Person",
    "name": "Dr. Abdus Sahid",
    "honorificSuffix": "BHMS, MD (Hom.)"
  },
  "mainEntity": {
    "@type": "MedicalCondition",
    "name": "Eczema",
    "alternateName": ["Atopic dermatitis"],
    "code": { "@type": "MedicalCode", "code": "L20", "codingSystem": "ICD-10" }
  },
  "audience": { "@type": "MedicalAudience", "audienceType": "Patient" },
  "specialty": "Homeopathic"
}
```

### Appendix C — Sample motion config (Framer Motion)

```ts
// lib/motion.ts
export const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: easeOutExpo },
};

export const stagger = {
  animate: { transition: { staggerChildren: 0.08 } },
};

export const heroFadeIn = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: easeOutExpo, delay: 0.2 },
};
```

### Appendix D — Domain & GBP setup checklist (for Dr. Sahid)

Things only Dr. Sahid (or his designated proxy) can do:

1. Register `drabdussahid.com` (recommended registrar: Cloudflare or Namecheap).
2. Claim Google Business Profile in person / via video verification.
3. Provide:
   - Full clinic street address with pincode
   - Primary phone number
   - WhatsApp Business number (if separate)
   - Opening hours per day
   - CCH or State Homoeopathy Board registration number
   - 3–5 high-quality clinic photos (interior, exterior, certificates wall)
   - Permission to publish 1 case study (the pituitary microadenoma case is publicly published, so consent is on record — confirm)
4. Sign off on tone-of-voice samples before article production starts.
5. Provide existing patient contact list (if any, with consent) for launch announcement.
6. Confirm consultation fee structure (or "fees on request").

### Appendix E — Open questions for Dr. Sahid

| # | Question | Why it matters |
|---|---|---|
| 1 | Exact street address + pincode of Niramoy Health Care | Schema, GBP, NAP consistency |
| 2 | Primary phone + WhatsApp number | Booking, schema, footer |
| 3 | Opening hours per day | Schema, GBP |
| 4 | CCH / State Homoeopathy Board registration number | Compliance, displayed on every clinical page |
| 5 | Consultation fee range (or "on request") | Trust signal, Practo profile |
| 6 | Existing logo / monogram (if any) | Visual identity |
| 7 | Languages offered for online consultation | Service page accuracy |
| 8 | List of conditions you wish to be known for (top 10) | Condition page priority |
| 9 | Permission to publish anonymised case studies (default policy) | Content production rate |
| 10 | Brand color preference — does the proposed forest + bronze palette resonate? | Final color sign-off |
| 11 | Existing patient contact list size (consent-based) | Launch announcement |
| 12 | Hospital affiliations beyond Niramoy (if any) | Schema `hospitalAffiliation` |
| 13 | Conference talks, awards, publications | Press/credentials page |
| 14 | Preferred social channels for cross-posting | Distribution |

### Appendix F — Estimated build effort

| Phase | Duration | Deliverable |
|---|---|---|
| **Discovery + design system** | 1 week | Brand sign-off, design tokens, 3 hi-fi page mockups |
| **Component library + design implementation** | 2 weeks | All primitives + key components in Storybook |
| **Page build (static + dynamic)** | 3 weeks | All v1 pages live in staging |
| **CMS integration (Sanity)** | 1 week | Editor-friendly CMS schemas, image handling |
| **Forms + email + Supabase** | 0.5 week | Booking form end-to-end |
| **SEO + schema + sitemap + i18n routing** | 1 week | Full SEO layer |
| **Animation + motion polish** | 1 week | Hero, scroll, page transitions |
| **Performance + a11y + QA** | 1 week | Lighthouse 95+, axe clean |
| **Content production (writer)** | Parallel | 12 articles + 5 conditions + 5 services + 3 case studies |
| **Launch prep** | 0.5 week | GBP, directories, redirects, monitoring |
| **Total (calendar)** | ≈ 9–11 weeks | — |

### Appendix G — Estimated budget (rough)

> Indicative only; varies by agency / freelancer. INR figures based on Indian market rates as of 2026.

| Item | Range (INR) |
|---|---|
| Design + build (agency) | ₹4,00,000 – ₹9,00,000 |
| Design + build (freelancer team) | ₹2,00,000 – ₹4,00,000 |
| Photography (clinic + portrait) | ₹40,000 – ₹80,000 |
| Custom illustration set | ₹15,000 – ₹40,000 |
| Content writing (12 articles + condition pages) | ₹80,000 – ₹2,00,000 |
| Translation (BN + HI, top 10 pages) | ₹30,000 – ₹60,000 |
| Legal review (privacy, terms) | ₹15,000 – ₹40,000 |
| Hosting + tooling (yearly) | ₹15,000 – ₹40,000 |
| **Total v1** | **₹4,95,000 – ₹13,60,000** |

### Appendix H — Recommended reading for Dr. Sahid

- Google's *Search Quality Evaluator Guidelines* (E-E-A-T section)
- *Indian Journal of Research in Homoeopathy* — for case-study format reference
- CCRH (Central Council for Research in Homoeopathy) guidelines on advertising
- *Don't Make Me Think* — Steve Krug (UX foundations)
- A pinned 1-pager from the agency on tone-of-voice rules

---

## Document Control

- **Status:** Specification — ready for build
- **Version:** 1.0
- **Last updated:** May 2026
- **Owner:** Dr. Abdus Sahid
- **Author of spec:** [Project lead]
- **Sign-off required from:** Dr. Abdus Sahid (clinical content + brand), Lawyer (privacy + terms), Web Lead (technical feasibility)

---

*This document is a living specification. Update with `dateModified` on every material change.*
