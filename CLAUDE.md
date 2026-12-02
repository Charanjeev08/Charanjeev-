# CLAUDE.md: personal portfolio and consulting website

This file is the working brief for building this site. Claude keeps it updated with decisions, facts about the owner, and things to never do.

## Status

- **Current phase:** Phase 2 homepage live at `/` (2026-12-02), indexable. `/homepage` redirects to `/`. Hero text (eyebrow, headline parts, intro, trust points) is editable in Keystatic; the rest of the homepage copy is still in `src/pages/index.astro`. Next ideas: move remaining homepage copy into Keystatic, case studies (Phase 3), Google Search Console.
- 'Off the clock' sports section live (2026-12-02): `/off-the-clock` list with Football/Cricket/F1 filter (client-side, no URL parameters) and `/off-the-clock/[slug]` posts from the Keystatic `posts` collection (`content/posts/*.mdoc`; fields: title, sport, date, summary, YouTube link, cover image, draft, body). Video uses a click-to-load YouTube embed (youtube-nocookie) for speed. The list page is noindex while there are no posts. Article and BreadcrumbList schema on posts. In the main menu.
- Shared layout: `src/layouts/SiteLayout.astro` (header `src/components/SiteHeader.astro`, footer `SiteFooter.astro`, styles `src/styles/site.css`, nav in `src/lib/nav.ts`).
- Skeleton site is built: Astro 7 + Keystatic (homepage singleton) + Vercel adapter, base layout with SEO head and shared Person/WebSite schema, robots.txt, sitemap.
- Live on Vercel at https://charanjeev.vercel.app (verified 2026-11-27: homepage, robots.txt, sitemap, /keystatic all return 200).
- GitHub App `charanjeev-keystatic` created and installed on the repo; its four env vars are saved in Vercel (Production).
- Custom domain live (verified 2026-12-02): https://www.charanjeev.com serves the site with a Let's Encrypt certificate; charanjeev.com and http redirect (308) to it. GoDaddy DNS: A @ 216.198.79.1, CNAME www 310bf524365aaf46.vercel-dns-017.com. Old GoDaddy Website Builder A record replaced.
- Keystatic editing verified on www.charanjeev.com (2026-12-02): owner logged in, saved the Homepage singleton, commit landed on the branch and Vercel redeployed it live. GitHub App has redirect URIs for both charanjeev.vercel.app and www.charanjeev.com.
- Note: GitHub now labels the OAuth callback field "Redirect URI", and client secrets live under the app's "Credentials" tab.

## Decisions log

| Date | Decision |
|------|----------|
| 2026-11-27 | Brief saved as CLAUDE.md. Repo was empty. Working branch: `claude/serene-goodall-mla0vs`. |
| 2026-11-27 | Owner chose to do setup (GitHub + Vercel) before discovery/design/content. |
| 2026-11-27 | Versions installed: astro 7.4, @astrojs/vercel 11, @astrojs/react 7 (current major for Astro 7), @astrojs/markdoc 2, @keystatic/core 0.6, @keystatic/astro 6, react 19, @astrojs/sitemap 3.7, @fontsource-variable/inter (placeholder font until brand is agreed). |
| 2026-11-27 | Keystatic uses local storage in dev and GitHub storage (repo Charanjeev08/Charanjeev-) in production builds. Content lives in `content/`. |
| 2026-11-27 | Vercel project connected; deploys at charanjeev.vercel.app. Cloud environment `Charanjeev-` allows Claude to reach charanjeev.vercel.app and charanjeev.com for testing. |
| 2026-11-27 | Keystatic login failed with `bad_verification_code` because the browser hit the OAuth callback twice (codes are single-use). Fix: `src/pages/api/keystatic/github/oauth/callback.ts` wraps Keystatic's handler, returns a small page whose script POSTs the code once (so background loaders cannot use it up), caches results per code for 5 minutes and replays them, falls through to /keystatic if a login cookie already exists, and adds `redirect_uri` to the token exchange. Keep this file. |
| 2026-11-27 | Root cause of the Keystatic login failures: `KEYSTATIC_SECRET` was shorter than 32 characters, so Keystatic crashed after GitHub accepted the login and the browser's retry reused the single-use code. Always generate it with `openssl rand -hex 32`. |
| 2026-12-02 | Domain confirmed: charanjeev.com (registered at GoDaddy). Vercel set to redirect apex to www, so the canonical origin is `https://www.charanjeev.com` in `astro.config.mjs`, `src/lib/site.ts` and `public/robots.txt`. GitHub App needs the www redirect URI for Keystatic login. |

## Facts about the owner (confirmed)

- Owner asked (2026-12-02) to drop 'Marketing Manager at Traveloflix' from the hero trust points; it stays in the Experience timeline unless he asks otherwise.
- Name: Charanjeev Singh. Performance marketing and Meta ads specialist, based in Mohali (Punjab, India). Works remotely. (Resume address says Ambala, Haryana; owner said Mohali, site uses Mohali.)
- LinkedIn: https://www.linkedin.com/in/charanjeev-singh-4656a9134
- Experience (from resume, plus owner's update 2026-12-02): Marketing Manager, Traveloflix (June 2026 to present); Social Media Manager, Webvory, Mohali (Dec 2025 to May 2026); Digital Marketing Analyst, CueForGood, Chandigarh (Jan 2024 to Dec 2025); Digital Marketing Analyst, CueBlocks, Mohali (Jan 2022 to Jan 2024); Digital Marketing Executive, PPC Champ, Chandigarh (Jan 2020 to Jan 2022); Video Journalist, Ghaint Punjab YouTube channel (2019 to 2020).
- Education: Bachelor's in Journalism and Mass Communication, Chandigarh University (2018).
- Certifications: HubSpot Academy Content Marketing, Email Marketing, Social Media Marketing II (2025).
- Only quantified result so far: an online store (real name Nebula store, but the owner wants the client kept discreet; never name it on the site), Meta ads and social media management since March 2022; daily sales from 1 to 8 on the same budget.
- Skills: social media, email (Mailchimp, Constant Contact), A/B testing, analytics, CRO, influencer outreach.
- Never publish the phone number or personal email from the resume.
- Minimum ad budget: ₹1,000 per day. Reply time: 12 to 24 hours. No client testimonials yet (do not add a testimonial block until one exists).
- Nebula store change: reworked targeting, focused locations on major cities.
- The site is a portfolio of his work plus a place for his own projects, not only a CV. He wants a Sports section later (blogs and videos; follows football, cricket, F1). Homepage teaser `#off-the-clock` links to the `/off-the-clock` section, which is in the menu.

## Homepage

- Homepage (was the `/homepage` draft, built 2026-11-27 at the owner's request (design and deploy first, refine later). noindex, excluded from sitemap. Design system (approved by owner 2026-12-02; Business Insider reference dropped; inspired by the feel of messenger.abeto.co, not copied): teal #65c1bc, teal-soft #dcefec, cream #f6f2e7, paper #fffdf7, coral #e8875a (buttons, dark ink text on it), coral-deep #9f4423 (small accent text), ink #16302f. Font (changed 2026-12-02 at owner's request, 'choose what's good on the eye'): one family, Plus Jakarta Sans Variable, self-hosted and preloaded, with a measured Arial fallback (size-adjust 107.8%, ascent 96.3%, descent 20.6%). Headings 700 to 800, body 450 at 17px. (Earlier: Bricolage Grotesque headings with Inter body.) Latest (2026-12-02, owner found the night look too dark and the boxes tiring): light and easy on the eyes. Off-white #fbf9f4 page, pale sage #f1f7f4 alternate sections, pale sky gradient hero with a soft glow behind the planet, coral-deep #9f4423 / #b04d29 for highlighted headline text, eyebrows and numbers, ink #16302f text, #3b4948 paragraphs, body 17px with 1.7 line height. No dark sections and no outlined cards; only the calculator, 'Sound familiar?' answer, CRO list and contact form sit on soft tints. Earlier step, superseded: heroes used a 'calm night sky' (night #1d3a43 to #172f37 with a #2c5560 glow and CSS stars; cream text; coral-light #f0a07a for the highlighted headline phrase and eyebrows). Stats band, 'Sound familiar?' answer panel, calculator and contact section are dark night panels; everything else is open layout with thin dividers (no outlined cards), pill buttons with soft lift. Hero art (2026-12-02, owner asked for something tied to his work instead of the earth; chose between a funnel and a phone, I recommended the phone): `src/components/HeroPhone.astro`, a phone showing a generic sponsored post ('yourstore', no real brand or platform logos) with 'New order' alerts and an 'Orders today' counter looping 1 to 8, captioned 'From a real client account' (client name kept private). Gentle float, product sway, heart pop; runs for everyone with a pause/play button (WCAG 2.2.2), pauses off screen. Tags Meta Ads, Content, Email, CRO float around it. A dotted globe and the illustrated planet were tried and dropped. Idea for later: the funnel animation (design/option-funnel.mp4) in the CRO section with linked tags (Meta Ads, Content, Email, CRO). Do not change without asking. Placeholders (yellow dashed `.ph`) mark every fact still needed. Contact form is not wired to an inbox yet (needs FormSubmit alias). Content is hardcoded in the page for now; move to Keystatic once copy is final.

## Open questions / waiting on the owner

- Phase 0 answers (section 1 below), when the owner is ready.
- Pricing: fixed monthly fee for smaller budgets, percentage of ad spend for larger budgets; exact quote after the free audit.
- Contact form: owner approved using his Gmail with FormSubmit (2026-12-02). FormSubmit does not answer requests from the cloud environment, but the activation email did reach the owner. After activation, use the random FormSubmit alias in the form, never the email.
- Contact form posts from the visitor's browser to FormSubmit AJAX using the random code in `SITE.formsubmitAlias` (no email in code). A server-side relay was tried and dropped: FormSubmit is behind Cloudflare's bot check, which returns 403 'Just a moment' to Vercel's servers. The `CONTACT_EMAIL` env var in Vercel is no longer used. Honeypot `_honey` drops bots.
- Live form test passed 2026-12-02: enquiry arrived in the owner's Gmail.
- Where contact form leads should go (FormSubmit needs the inbox address, set up by the owner, never published in source).

---

## 1. About me (to be filled in during Phase 0)

- **Name:** [NAME]
- **What I do / title I want to own:** [e.g. "Performance marketing consultant", "Product designer"]
- **Domain:** [charanjeev.com]
- **Primary audience:** [usually potential clients: who are they, what roles, what companies]
- **Secondary audience:** [e.g. hiring managers, recruiters]
- **Focus areas / niches I want to be known for:** [1 to 3]
- **Real proof I can show:** [clients, projects, results with numbers, testimonials, LinkedIn recommendations]
- **Career history:** [roles, companies; only what I'm happy to publish]
- **Socials:** [LinkedIn, X, GitHub, etc.]
- **Logos and headshot:** [owner will provide files]

The owner already has a GitHub account, a Vercel account and Claude Code. They may not be technical, so explain each step plainly and do the work wherever possible.

## 2. Stack (proven, use the same)

- **Astro** (static output) for the site.
- **Keystatic** as the CMS, in GitHub storage mode: edit content at `yoursite.com/keystatic`, logged in with GitHub; every save commits to the repo and redeploys. No database.
- **Vercel** for hosting (free Hobby tier), connected to the GitHub repo, so every push to `main` deploys automatically.
- **Markdoc** for rich text fields, **React** only for Keystatic's admin UI, **@astrojs/sitemap** for the sitemap.
- Self-hosted variable font via **@fontsource-variable** (no Google Fonts request).
- **Node.js 22.12** or newer.

Reference versions that worked together: astro ^7.2, @astrojs/vercel ^11, @astrojs/markdoc ^2, @keystatic/core ^0.6, @keystatic/astro ^6, @markdoc/markdoc ^0.5, @astrojs/react ^6, react ^19, @astrojs/sitemap ^3.7. If versions conflict, prefer the current majors that support the installed Astro version and check peer dependencies.

### Config that mattered

- `output: 'static'` with the Vercel adapter. The adapter is needed only because Keystatic's admin routes render on the server; every public page stays static. (Cloudflare's adapter did not work with Keystatic's filesystem reader.)
- `trailingSlash: 'never'`: one URL per page.
- `build: { inlineStylesheets: 'always' }`: no render-blocking CSS requests.
- Placeholder pages that aren't ready redirect to homepage sections (e.g. `/services` to `/#services`) and are excluded from the sitemap with a sitemap filter. Draft pages live as `_name.astro` files so they don't build.
- `site: 'https://yourdomain.com'` set, so canonicals and the sitemap use the right domain.

### Keystatic GitHub mode setup

- Needs a GitHub OAuth App and three env vars in Vercel: `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`. Keystatic's first-run flow at `/keystatic` walks through creating the app.
- **Security rule:** never ask the owner to paste tokens, secrets or passwords into chat. Tell them exactly where to paste them (Vercel → Project → Settings → Environment Variables, or GitHub settings).

### Deploying

- Create the GitHub repo, push, then in Vercel "Add New Project" → import the repo. Vercel deploys on every push to `main`. Add the custom domain in Vercel → Domains and follow its DNS instructions.
- After each push, check that the deployment succeeded before saying it's live.

## 3. How we work (the method)

- **One page at a time.** For each page: share a short outline (sections, the buyer question each answers, the main call to action, the interactive element), wait for approval, then build.
- **Build, then test before pushing:**
  - Check at desktop 1440px and mobile 390px, with no horizontal scroll.
  - Click every interactive element and every form.
  - Run Lighthouse for mobile and desktop; aim for 100 on performance, accessibility, best practices and SEO.
  - Playwright with Chromium for automated screenshots and checks.
- Commit with a clear message, push, confirm the Vercel deploy succeeded, and explain what changed in plain words.
- Keep CLAUDE.md updated with decisions, facts about the owner, and things to never do.
- Quick fun changes (like a homepage greeting) go in a separate commit so they're easy to roll back.

## 4. Quality bar for every page

### Buyer psychology first
- Before writing, define who lands on the page, their awareness level, what worries them, and what they must believe before they get in touch.
- Speak to their problem in their words, then the outcome, then the method. Answer real objections on the page.

### Conversion (CRO)
- One primary call to action per page, plus one lighter option for people not ready to talk (a free tool, a free audit, a checklist).
- CTA in the hero, after the proof, and at the end. A sticky CTA bar after the hero works well.
- Every CTA destination must actually work (real form or booking embed).
- Short forms: name, email, website, one or two qualifying selects, an optional note.

### Content and trust (E-E-A-T)
- Natural, human, specific, persuasive. US English unless the owner prefers otherwise.
- Never invent results, numbers, clients, testimonials, prices, dates or credentials. Use clearly marked placeholders and ask.
- Copy rules: **no em dashes.** No AI-sounding phrases ("unlock", "elevate", "leverage", "game-changer", "in today's fast-paced world", "not just X, but Y"). Short sentences, plain words.
- Proof before claims: real case studies with numbers, named testimonials, client logos.

### Design
- Consistent brand system: one font family, one accent colour, a neutral palette, consistent borders and spacing. Ask for preferences or propose two options.
- Animations and visuals should explain something (calculator, before/after, checker, live demo), not just decorate.
- Mobile first. Respect `prefers-reduced-motion`.

### Performance tricks that got to 100
- Self-host the font, preload the main woff2, and define a metric-matched fallback font (size-adjust, ascent-override, etc.).
- Lazy-load images below the fold, set width and height, use WebP, crop hero images to the displayed size.
- Run animations only when on screen.
- Reveal animations use clip-path wipes, not opacity fades (fading text fails contrast checks mid-animation).
- Make small accent-coloured text slightly darker on grey backgrounds to keep 4.5:1 contrast.

## 5. SEO, AEO and GEO standards

- Follow Google Search Essentials and people-first content guidance.
- One clear search intent per page. No two pages competing for the same terms. Link related pages (hub → spoke → related).
- Keyword research before choosing a URL and title, using real search volume data where available.
- Unique title (about 50 to 65 characters) and meta description (under 160) on every page.
- One H1 per page, logical H2/H3 structure. Section labels that act as headings are real heading tags.
- Write to be cited by AI: clear definition near the top, direct answers, descriptive headings, short paragraphs, lists and tables.
- Structured data (JSON-LD) matching visible content: one shared Person and WebSite entity referenced by `@id` on every page, plus Service, FAQPage, BreadcrumbList, Article (case studies), ProfilePage (about) as relevant. Schema helpers in one file (`src/lib/schema.ts`).
- Entity links: `sameAs` to LinkedIn and other profiles; `knowsAbout` can link to Wikidata. **Verify every Wikidata ID before using it.**
- Canonical URLs use the path only. No internal links with `?parameters`.
- `robots.txt`: allow everything except `/keystatic` and `/api/`; explicitly allow OAI-SearchBot, ChatGPT-User, GPTBot, PerplexityBot, ClaudeBot, Claude-SearchBot, Google-Extended, Applebot-Extended. Point to the sitemap.
- `llms.txt` at the site root: who the owner is, focus areas, services, case studies with results, key pages with one-line descriptions, and a citation note.
- Alt text on every meaningful image; `alt=""` for decorative duplicates.
- Site-wide check before big pushes: titles and descriptions unique and in range, no sentences duplicated across pages, no parameter links, no AI-sounding phrases.

## 6. Build order (phases)

- **Phase 0: Discovery.** Ask 10 to 15 questions to fill section 1. Propose positioning (one sentence: who I help, the outcome, why me) and a site plan for approval.
- **Phase 1: Scaffold and deploy.** Astro + Keystatic + Vercel, base layout (nav, footer, SEO head, schema), placeholder homepage, live on Vercel. Confirm Keystatic editing works on the live site.
- **Phase 2: Homepage.** Hero, trust logos, stats, services, selected work, how I work, testimonials, FAQ, final CTA. All homepage text editable in Keystatic.
- **Phase 3: Case studies.** Keystatic collection, index and template (H1, results stats, "At a glance" box, H2 sections: situation, what I did, what changed; client quote; CTA).
- **Phase 4: Conversion paths.** Contact page with a real form (FormSubmit AJAX endpoint) or calendar embed, plus one free lead magnet.
- **Phase 5: Performance and accessibility pass.** Every page to Lighthouse 100.
- **Phase 6: Hub and spoke pages.** Agree hubs (e.g. Services, Industries, Platforms, About), about 5 pages per hub prioritised by search demand. Build one per hub first, then expand. Reusable kit: breadcrumbs, trust row, "Sound familiar?" section, FAQ, final CTA, sticky CTA, tabs.
- **Phase 7: SEO/AEO/GEO pass.** robots.txt, sitemap, llms.txt, titles, descriptions, headings, schema, alt text, internal links, duplicate content check.
- **Phase 8: Positioning review.** Re-read every page as a buyer. Fix gaps and list what's needed from the owner.

## 7. Page patterns that worked well

- **Hero:** eyebrow, H1 with one highlighted phrase, a 2 to 3 sentence lead naming pain and outcome, primary button plus secondary option, three short trust points.
- **Interactive element in service-page heroes** that teaches something real: scored checklist, calculator, risk checker, "visitor view vs AI crawler view" toggle, in-browser copy checker, filterable sample report.
- **"Sound familiar?"**: 4 to 5 problems in the buyer's words; clicking one shows why it happens, what I change, and the payoff.
- **Proof section:** short case summary in fresh words (no copy-pasted bullets across pages), a stat, a named testimonial.
- **FAQ** answering real objections, with matching FAQPage schema.
- **Navigation:** desktop dropdowns with one-line descriptions plus a highlighted free-offer card; mobile full-height drawer with expandable sections and pinned CTA buttons.

## 8. Things to never do

- Never invent facts, clients, numbers, testimonials, prices or legal claims. Ask.
- Never publish the owner's private email address in the page source (use a form service alias).
- Never ask the owner to paste secrets into chat.
- Never change the design system without asking once it is agreed.
- Never push without testing desktop, mobile and the interactive elements.
- Never claim something is live until the deployment has succeeded.
