# Design

The design system every page uses. Read this before you add or change any UI.

The code is the source of truth: tokens are in [`frontend/src/index.css`](frontend/src/index.css) and shared components are in [`frontend/src/components/ui/`](frontend/src/components/ui/). If you change either, update this file in the same PR.

## Rules

1. Use token utilities. Never put raw hex colours or `font-family` strings in JSX.
2. Wrap every page in `<PageShell>`.
3. Reuse the shared kit before you write a new component.
4. Mark up Arabic and Urdu with `lang` and `dir` (see [Typography](#typography)).
5. Check every UI change on desktop and on mobile (375 px).

## Colours

| Token | Value | Use |
|---|---|---|
| `emerald-deep` | `#0A3629` | Brand, primary buttons, headings |
| `emerald-rich` | `#14533E` | Hover states, secondary accents |
| `sage-tint` | `#EAF2EE` | Chips, soft panels, hover backgrounds |
| `alabaster` | `#FAF9F6` | Page background |
| `surface` | `#FFFFFF` | Cards |
| `ink` | `#14221C` | Body text; `text-ink/70` for muted text |
| `gold-accent` | `#C89D54` | AI badges, highlights, geometric accents |

Each token works in every colour utility: `bg-emerald-deep`, `text-emerald-deep`, `border-emerald-deep/10`.

## Typography

| Utility | Font | Use |
|---|---|---|
| `font-sans` | Plus Jakarta Sans | Everything by default |
| `font-arabic` | Amiri Quran, Amiri, Scheherazade New | Arabic, always with `lang="ar" dir="rtl"` |
| `font-urdu` | Noto Nastaliq Urdu | Urdu, always with `lang="ur" dir="rtl"` |

The `lang` attribute also sets the taller line height these scripts need. Fonts load in `frontend/index.html`.

## Backgrounds and utilities

| Utility | Use |
|---|---|
| `bg-islamic-pattern` | Emerald with a faint 8-point star tile and gold glow: heroes, banners, footer |
| `bg-star-pattern-light` | The same tile on sage: soft panels, such as the navbar's hover panels |
| `scroll-thin` | Thin scrollbar for a box that scrolls inside a card |
| `animate-marquee` | The landing page's moving strip |

## Shared components

All in `frontend/src/components/ui/`.

| Component | Use |
|---|---|
| `PageShell` | Navbar, `<main>`, footer and the login popup. Also turns animation down for people who ask their device for reduced motion |
| `PageHero` | Page banner with the `<h1>`. Props: `eyebrow`, `arabic`, `title`, `intro`, `children`, `backHref`, `backLabel`, `center`, `compact`, `width`, `className`, `backClassName` |
| `HeroChip` | Small chip inside a hero; takes a lucide `icon` |
| `RevealOnScroll` | Fades content in on scroll. Props: `as`, `index`, `delay`, `y`, `amount`, `className` |
| `SectionHeading` | Centred heading with a gold star divider |
| `FilterPills` | Row of filter buttons with a sliding active background; needs a unique `layoutId` |
| `StatusMessage` | Exports `LoadingState` and `NotFoundState` |
| `BrandLogo` | The Mudabbir logo |
| `IslamicStar` | Decorative star |

```jsx
<PageShell>
  <PageHero title="Subjects" intro="…" />
  <ul>
    {items.map((item, i) => (
      <RevealOnScroll as="li" index={i} key={item.id}>…</RevealOnScroll>
    ))}
  </ul>
</PageShell>
```

Shared class strings in `classes.js`:

| Name | Use |
|---|---|
| `surfaceCard` | White content card |
| `btnPrimary`, `btnOutline` | Buttons |
| `chip`, `aiBadge` | Labels |
| `linkCard` + `cardLink` | A card that is clickable as a whole. Other links inside it need `relative z-10` |

## Icons

Use `lucide-react`. Add `aria-hidden="true"` to decorative icons, and give icon-only buttons an `aria-label`.

## Motion

Use `framer-motion` with the shared settings in `motion.js`: `EASE`, `heroContainer`, `fadeUp`, `cardHover` and `focusRing`.

- Hero content uses `heroContainer` and `fadeUp` with `initial="hidden" animate="show"`.
- An active pill or tab uses a `motion.span` with a `layoutId`, so the background slides.
- Reveal cards, stats and timeline items on scroll. Don't reveal every ayah in the reader, because long surahs become slow.
- `RevealOnScroll` sets `data-reveal`, which the print styles use to show content that hasn't animated in yet.

## Accessibility

- Every link and button needs a visible keyboard focus. Use `focusRing` on light backgrounds.
- One `<h1>` per page. `PageHero` provides it.
- Loading messages use `role="status"`; toggle buttons use `aria-pressed`.

## CSS files

Use Tailwind first. Only two page stylesheets exist, for things Tailwind can't reach:

- `styles/khutbaat.css`: print layout for the khutba PDF
- `styles/auth.css`: keeps Google's own button inside the card

## Decisions to keep

| Decision | Reason |
|---|---|
| `/codevora` does not follow this design system | It is a standalone company page, with its own header, footer, colours and font |
| The navbar is a solid white bar with a thin emerald top strip | A dark floating bar and a floating glass bar were both tried and reverted. Agree on it before restyling the bar |
| Landing sections are light: a photo, the Arabic name, a title, one line and a button | Cards full of numbers and lists were too much. Details belong on `/subjects`, `/mcc` and `/khutbaat` |
| Photos in `public/hero/` keep their credits | Their CC BY and CC BY-SA licences require it. Credits are stored with `services` in `data/landingData.js` |
