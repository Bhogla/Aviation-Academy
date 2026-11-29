# TODO — Items awaiting client confirmation

> Items marked ⚠️ in content/_site-facts.md. Edit src/data/site.ts (and src/data/courses.ts)
> to fill these in. Never hardcode them in components or pages.

## Must-have before launch

- [ ] **CPL batch date** (`BATCH_DATES.cpl` in `src/data/site.ts`)
  Show the AnnouncementBar by setting e.g. `cpl: "15 January 2027"`.

- [ ] **WhatsApp number** – assumed to be +91 86790 30325. Confirm with client.
  Edit `CONTACT.whatsapp` and `CONTACT.whatsappNumber` in site.ts.

- [ ] **Email address** – assumed `futurewingsaviationinfo@gmail.com`. Confirm.
  Edit `CONTACT.email`.

- [ ] **Google Maps embed URL** – generate for 363 Chakkitola Road, Dehradun.
  Set `CONTACT.googleMapsUrl` in site.ts.

- [ ] **Social profile URLs** – set confirmed handles in `SOCIALS` (site.ts).
  Currently hidden in footer. Once set, icons appear automatically.

- [ ] **Lead endpoint** – create a Google Apps Script deployment from `scripts/lead-capture.gs`,
  copy the web app URL, add it to `.env.local` as `NEXT_PUBLIC_LEAD_ENDPOINT`.

- [ ] **Logo (SVG / white version)** – the current logo.png has a white background,
  which looks OK on the white header but loses colour on dark sections.
  Ask designer for an SVG or trace it; create a white/amber variant for the footer
  and hero header state. See assets/asset-list.md §1.

- [ ] **Favicon** – create from the aircraft mark or "FW" monogram. Needed: 16×16, 32×32,
  180×180 (apple-touch), 192×192, 512×512. Place in `public/`.

## Course fees (all ⚠️)

- [ ] Cabin Crew fee – set `feePublic` in `courses.ts` once confirmed
- [ ] Ground Staff fee – same
- [ ] CPSS fee and duration – set `feePublic` and `durationLabel`

## Batch dates

- [ ] `BATCH_DATES.cpss` – next CPSS batch date
- [ ] `BATCH_DATES.cabinCrew` – next Cabin Crew batch
- [ ] `BATCH_DATES.groundStaff` – next Ground Staff batch

## A320 programme (⚠️)

- [ ] Confirm Future Wings' exact role: "recruitment partner" or "preparation only"?
  Affects the copy on the A320 course page. Do NOT name the airline until confirmed.
- [ ] Cadet pay figures (AED) – confirm before publishing (marked ⚠️ in _site-facts.md)
- [ ] Direct entry package (AED) – same

## Photography still needed (Phase 2+)

See assets/asset-list.md §3 for the full priority list. Key blockers:
- [ ] Founder portrait (Wing Commander Rohit Sir) – waist-up, uniform or blazer
- [ ] Classroom photo with students (wide shot)
- [ ] Academy building / entrance at Chakkitola Road

## Analytics & tracking (Phase 6)

- [ ] Google Analytics 4 Measurement ID (`NEXT_PUBLIC_GA4_ID`)
- [ ] Meta Pixel ID (`NEXT_PUBLIC_META_PIXEL_ID`)

## Brochure PDFs (Phase 4)

All existing PDFs have old phone numbers or batch dates. Update before linking:
- [ ] CPL brochure PDF
- [ ] Cabin Crew brochure PDF
- [ ] Ground Staff brochure PDF
- [ ] A320 pathway PDF
- [ ] CPSS brochure (missing; create new)

## Open graph image

- [ ] Create 1200×630 OG image: dawn gradient + logo + "Your flight deck starts here."
  Place at `public/og-image.jpg`. Add to metadata in `app/layout.tsx` and each page.

## Post-Phase 1 notes

- Scholarship quiz score bands (⚠️ in _site-facts.md §9) – needed for Phase 5
- Google Business Profile link – for the reviews section in Phase 2
