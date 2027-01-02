# Stage 2: visual direction and design system

## The idea

Behind the sofa in the Lalla Zina lounge is a pointed bronze niche, with white plaster ribs fanning out around it. Nobody else has it. It becomes the signature of the site: guests laugh over mint tea inside the arch, and its ribs carry on across the page as light.

Everything else stays quiet so that one thing is remembered.

Two supporting details come from the same building: the **lattice tile** from the hammam border, used twice as a band, and an **arcade of arches** for the packages.

## Colour

| Name | Hex | Use |
|---|---|---|
| Black | `#000000` | hero, hammam, packages, booking, footer |
| Umber | `#140E06` | alternate ribs, on black only |
| Gold | `#F0BF4C` | the booking action and package prices |
| Champagne | `#CBB17A` | logo, lines and quiet text on black |
| Bronze | `#7A5C1E` | links on ivory, where gold would be unreadable |
| Ivory | `#FAF6EC` | main light ground |
| Sand | `#ECE1CB` | facials and reviews |
| Ink | `#1C160C` | text on light grounds |

Cobalt, saffron and purple appear only in the photographs. That is why the interface holds back.

## Typography

- **Bellefair** for headlines: a light classical serif with sharp wedge endings, close to the lettering in the logo.
- **Albert Sans** for everything you read or press.
- **Amiri** for Arabic.

| Role | Phone | Desktop |
|---|---|---|
| Hero | 42 px | 86 px |
| Section title | 38 px | 65 px |
| Item name | 24 px | 29 px |
| Lead text | 18 px | 21 px |
| Body | 17 px | 17 px |

Sentence case throughout. No small capital labels above headings.

## Spacing and layout

- Content column up to 1376 px, side margin 20 to 72 px.
- 72 px between sections on phones, up to 152 px on large screens.
- Text aligns left. Only text inside an arch is centred.
- Square corners. The one round thing is the WhatsApp button.

## Buttons and links

- **Gold, filled:** booking. One per view.
- **Outlined:** booking a package, opening the map.
- **Underlined:** everything else.
- Every target is at least 44 px tall, except small links inside text and price rows, where the whole row can be pressed.

## Navigation

A black bar that stays at the top, with the logo, six links and Book. On phones it becomes a full-screen menu, and a **Call / Book on WhatsApp** bar stays under the thumb.

## Photography

Real rooms, real guests, real hands. Natural warm light, no filters, no text on photos, no stock. Photographs are square-cornered; only the hero is cut to the arch.

## Motion

- One moment on load: light travels down the ribs from the top of the arch.
- After that, things move only when the visitor acts: the massage photo changes with the row, the gallery slides.
- No fade-ins on scroll. All motion is off for visitors who ask their device for less.

## Homepage wireframe

```
DESKTOP                                         PHONE
┌──────────────────────────────────────────┐   ┌──────────────┐
│ logo     links                    [Book] │   │ logo       ≡ │
│ \  \  |  Steam, black      /\   /  /  /  │   │  \  /\  /    │
│  \  \ |  soap and time    /  \ /  /      │   │   /    \     │
│ ───── |  that is yours   | 📷 |  ─────   │   │  | 📷   |    │
│       |  [Book] prices   |    |          │   │ Steam, black │
├──────────────────────────────────────────┤   │ soap and…    │
│ [lounge photo]    Self-care is an art…   │   │ [Book]       │
├◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆◆┤   ├──────────────┤
│ [hammam  ]  The Moroccan bath            │   │ sections in  │
│ [photo   ]  steam, soap, kessa, rinse    │   │ one column   │
│ [        ]  four baths with prices       │   │              │
├──────────────────────────────────────────┤   │ packages and │
│ Massage: nine rows      [photo changes]  │   │ gallery      │
├──────────────────────────────────────────┤   │ swipe        │
│ Facials        [photo]       [photo]     │   │              │
├──────────────────────────────────────────┤   │              │
│ Packages   /\    /\    /\    /\          │   │              │
│           |  |  |  |  |  |  |  |         │   │              │
│ Courses of massage, five rows            │   │              │
├──────────────────────────────────────────┤   │              │
│ Inside the spa  [wall of photos →]       │   │              │
│ What guests say: one large, three small  │   │              │
│ Why women come back             [photo]  │   │              │
│ Find us: address, hours, phones          │   ├──────────────┤
│ When would you like to come? [message]   │   │ Call │ Book  │
└──────────────────────────────────────────┘   └──────────────┘
```
