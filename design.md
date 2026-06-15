# Design System — Blue boy gay next

## Brand
- Name: Blue boy gay next
- Slogan: "Ти — полотно. Ми — лише рама."
- Language: Ukrainian
- Aesthetic: premium, minimalist, luxury fashion

## Typography
- Headings: `Cormorant Garamond` — thin/light weight (300), uppercase tracking
- Body: `DM Sans` — regular (400), clean readable
- Micro: `DM Sans` — medium (500) for labels, tags, nav
- Scale: 11px / 13px / 15px / 18px / 24px / 36px / 52px / 72px / 96px

## Color Palette
- Background: #FFFFFF (snow white)
- Text primary: #111111 (charcoal)
- Text secondary: #555555
- Text tertiary: #999999
- Border/divider: #E8E8E8
- Hover bg: #F5F5F5
- Shadow: rgba(0,0,0,0.06)
- Overlay dark: rgba(17,17,17,0.85)
- NO accent colors — strictly black & white

## Spacing
- Base unit: 8px
- Section padding: 120px vertical (desktop), 64px (mobile)
- Card gap: 40px
- Max content width: 1440px

## Layout
- Full-bleed sections
- Ultra-wide product images
- Minimal navigation (logo left, links right, cart icon)
- No banners, no promo badges, no popups
- Generous whitespace as core design element

## Components
- Product card: 3:4 aspect ratio, neutral gray cyclorama bg, hover → CSS transition to texture/motion frame
- Buttons: all-caps, thin border, no fill (ghost style), or full black fill
- Nav: sticky, transparent-to-white on scroll, thin underline active state
- Tags: light gray pill, DM Sans 11px uppercase tracking

## Motion
- All transitions: 400ms cubic-bezier(0.4, 0, 0.2, 1)
- Page load: staggered fade-in from bottom (y: 20px → 0)
- Hover: opacity + transform only
- No bounce, no spring, no flashy effects

## Key Pages Design
1. Home — full-viewport video hero, sections separated by whitespace only
2. Catalog — 3-column grid (desktop), filters sidebar
3. Product — large image left, details right, sticky buy CTA
4. Cart — clean list, size adjustment inline
5. About — editorial layout, full-bleed photos
6. Contacts — centered minimal form
7. Blog — editorial grid, large typography

## Innovative Features
- Lighting Simulator: CSS filter overlays (brightness/contrast/hue for Day/Office/Night)
- Capsule Constructor: drag-and-drop outfit builder with mannequin placeholder
- Smart Size: form → algorithm → fit label
