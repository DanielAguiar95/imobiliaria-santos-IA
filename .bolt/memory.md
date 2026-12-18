# Project memory

## Product intent & audience

- Static website (pure HTML/CSS/JS, no build tooling or dependency file) for **Imobiliária Santos**, a real estate brokerage, with pages/links: Sobre, Serviços, Corretores, plus a "Fale conosco" contact CTA.
- Audience includes smartphone users; responsive behavior is an explicit concern.
- Site defines its own social-share (OG/meta) images using the site's banner.

## Brand personality & voice

- Professional, approachable; Portuguese (pt-BR) content and UI labels.

## Visual design & UX direction

- Brand color: blue `#1e7fc1`; site uses its own existing font and button styles — new components should reuse these.
- Header navigation: standard menu on desktop; on mobile (≤768px), hamburger button in header opens a right-side sliding drawer: white panel, logo on top, close (X) button, nav links, contact CTA.
- Drawer interactions: dark overlay behind panel, body scroll locked while open; closes on link click, X, clicking outside (overlay), or Esc key; smooth transitions and hover/touch highlight on links.

## Decisions, constraints & rationale

- Hamburger menu scoped to `max-width: 768px`, using links of class `menu`; vanilla JS, no dependencies.
- Multiple close mechanisms required by user: link click, X button, outside click (plus Esc as enhancement).
- CSS organization convention (user-mandated): all media queries grouped at the end of the stylesheet, in a logical order by screen width — mobile (max-width 768px) → tablet (min-width 481px) → desktop (min-width 769px). Do not scatter media queries through the file; each block has a title comment indicating target screen.
- Styles were reordered without changing any rules — position-only edits preserve behavior.
- User wants the site self-branded: references to third-party platforms (e.g., Bolt) in the code were removed as inappropriate; page config had duplicated OG image lines pointing to a platform default — removed so sharing uses only the site's own banner.
- Terminal may report missing dependency file (e.g., package.json) — harmless for this static project; ignore.
- Watch for malformed CSS comments when editing the stylesheet; one was fixed previously.

## Open questions & assumptions

- Business confirmed as real estate brokerage ("Imobiliária Santos"); scope of services per page not yet detailed.
- Logo asset in header/drawer assumed but not yet verified.