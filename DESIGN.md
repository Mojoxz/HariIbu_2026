# DESIGN.md: 10 Letters for Mom

## Design Read
Reading this as: Interactive Mother's Day digital keepsake and scroll-driven letter story for a mother and family, in a tactile vintage stationery and analog family-album editorial style, dial ENERGY 3 / RHYTHM 3 / MOTION 3.

Dial: ENERGY 3 / RHYTHM 3 / MOTION 3

## Identity & Soul
- **Theme:** Vintage Romantic Letter, A Mother's Love.
- **Tactile world:** Morning sunlight across a dark walnut writing desk, cotton-rag letter paper, folded linen envelopes, pressed dusty-rose wax seals, analog family photographs mounted with corner tabs or archival passe-partout mats.
- **Identity motif:** The folded stationery envelope with an embossed dusty-rose wax seal and a handwritten `"Anakmu"` ink signature repeated across the opening, each of the 10 chapters, and the closing keepsake.
- **Restraint:** No pink overload, no decorative heart clusters, no neon gradients, no generic card grids, no nested boxes.

## Color System (R-25 & R-29 Verified)
Core palette (3 cores + 1 deliberate accent):
- **Warm Ivory (canvas):** `#F8F1E7`
- **Cotton Paper (letter sheet):** `#FCF8F2`
- **Soft Beige (envelope & archival mat):** `#E8D9C5`
- **Walnut Desk (opening surface only):** `#2C1F19` -> `#1E1410`
- **Deep Chocolate (primary ink):** `#46352D` (10.36:1 on `#F8F1E7`, 10.98:1 on `#FCF8F2`, 8.39:1 on `#E8D9C5`)
- **Warm Umber (secondary readable ink):** `#6B503B` (6.60:1 on `#F8F1E7`, 7.00:1 on `#FCF8F2`, 5.30:1 on `#E8D9C5`)
- **Muted Brown (structural borders, creases, decorative large numerals >= 18px):** `#8C6F56` (4.14:1 on `#F8F1E7`, meets WCAG 3:1 non-text and large-text thresholds)
- **Deliberate Accent (Dusty Rose):** `#C58F91` reserved strictly for wax-seal highlights, dried petal accents, and non-text ink details; paired with Deep Rose `#7E4145` / `#8E4F53` (5.52:1 to 6.86:1 against `#F8F1E7`) whenever rose appears on text, buttons, or keyboard focus rings.

## Typography (R-06)
- **Headings:** `Cormorant Garamond` (book-grade calligraphic serif matching heirloom correspondence).
- **Body & Letters:** `Lora` (warm, generous x-height book serif built for comfortable long-form reading of 120 to 180 word letters on screen).
- **Handwritten Notes & Signature:** `Caveat` (clean, legible pen script for envelope inscriptions, margin captions, and the `"Anakmu"` signature).
- **Type Scale:** Fluid `clamp()` sizes across phone, tablet, and desktop so text reflows cleanly at 200% zoom without clipping.

## Rhythm & Composition Variety (R-05, RHYTHM 3)
The 10 letters avoid repeating a uniform card template by alternating editorial spread styles tuned to each photograph's real aspect ratio:
- Letter 01 (`576x1280`): Classic vertical reveal with slight-tilt polaroid print and archival masking tape on the right.
- Letter 02 (`900x1600`): Tucked linen album portrait emerging on the left beside an indented letter sheet on the right.
- Letter 03 (`1204x1600`): Vintage deckle contact print with corner mounts paired with a calm ruled stationery letter.
- Letter 04 (`1204x1600`): Large archival passe-partout gallery frame on the right, cotton paper letter on the left.
- Letter 05 (`719x1600`): Tall keepsake portrait on warm cream linen mat anchored left with letter offset right.
- Letter 06 (`960x1280`): Paper-stack reveal with angled polaroid peeking from behind the upper-right sheet edge.
- Letter 07 (`1200x1600`): Quiet editorial diptych with soft-focus archival vignette frame on the left and wax-embossed footer on the right.
- Letter 08 (`1600x1200`, landscape 4:3): Full-width horizontal postcard album spread crowning the section above the reading column so the landscape image breathes naturally without cropping faces.
- Letter 09 (`1200x1600`): Scrapbook overlap with dried botanical line sprig behind the letter edge and warm framed portrait tucked lower-right.
- Letter 10 (`1200x1600`): Ceremonial closing spread with heirloom bordered portrait and highlighted closing promise leading into the Final Section.

## Recorded Decisions & R-37 Confirmations
- **R-02 Owner Override:** Em dash (`—`) retained solely in the user's requested main title (`10 Letters for Mom — A Thousand Words I Never Said`). Zero em dashes in all other copy, letter headers, body paragraphs, and controls.
- **R-04 Icon Decision:** `lucide-react` retained strictly for functional controls (audio mute/volume, ambient motion pause/play, navigation/replay) with fine `strokeWidth={1.5}` matching stationery linework. Never used as decorative feature icons.
- **R-23 / R-38 Assets & Copy:** All 10 user photos converted to optimized `.webp` (`public/images/photo-01.webp`..`photo-10.webp`, 29% lighter while preserving natural aspect ratios); audio copied to `public/audio/potret.mp3`; header emblem and favicon (`public/logo-wax-seal.svg`: dusty-rose `#7E4145` wax seal with dried-flower botanical engraving and `#F8F1E7` linework) confirmed by owner; letters signed `"Anakmu"` with no fabricated names, dates, or statistics.
- **R-19 / R-39 Motion & Accessibility:** ScrollTrigger + Framer Motion choreography for left-edge envelope tearing, wax-seal split, leftward letter emergence, tri-folded paper reveal, and photo framing; non-essential ambient particles stop under `prefers-reduced-motion: reduce` and include a dedicated pause/resume control.
- **R-10 / R-12 / R-13 Dose Caps:** Frosted translucency capped to the single floating utility bar (audio + motion pause); shadows reserved strictly for elevated paper sheets, envelopes, and framed prints; glow limited to the morning sunbeam on the opening desk.
