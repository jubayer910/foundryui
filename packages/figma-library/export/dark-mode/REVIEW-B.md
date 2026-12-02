# Dark eye review, batch B (axon, mailpulse, montra, veriq)

Held-back dark previews (dark pixel-QA score < 99) reviewed by eye: dark Figma frame next to the code render, plus pixel sampling where the magenta-backed transparent Figma frame made colours hard to judge.

Approved slugs: `data-dark/approved-extra-B.json` (plain slugs, as briefed; note that the light `data/approved-extra.json` uses `sys:node-id` keys, so finalize may need to map them).

## Counts

| System | Reviewed | Approved | Rejected |
|---|---|---|---|
| axon | 47 | 47 | 0 |
| mailpulse | 28 | 26 | 2 |
| montra | 31 | 28 | 3 |
| veriq | 12 | 12 | 0 |
| **total** | 118 | 113 | 5 |

## Rejected

| Slug | Node | Dark score | Light score | Reason |
|---|---|---|---|---|
| mailpulse-resources-13835946 | mailpulse:138-35946 | 97 | 97.1 | top divider rule (0.9 px, #222) above the Lesson resources head is missing in the render |
| mailpulse-guide-grid-13835367 | mailpulse:138-35367 | 88.2 | 89.2 | grid rows do not stretch: Growth and Monetization cards in row 1 end ~19 px short of the Writing card, and row 2 starts ~11 px lower than in Figma |
| montra-money-in-kpi-3819890 | montra:38-19890 | 99.9 | 100 | serialized from light copy (Figma frame and render both light) |
| montra-daily-cash-movement-card-3820031 | montra:38-20031 | 100 | 100 | serialized from light copy (Figma frame and render both light) |
| montra-profile-menu-3822301 | montra:38-22301 | 99.1 | 100 | serialized from light copy (Figma frame and render both light) |

## Notes on approvals

- Most low scores come from the Figma frame being transparent (the page background is not in the frame) while the render paints `#161616`; composited on `#161616` the colours match.
- Accepted as allowed drift: 1–4 px vertical text or card offsets (montra header-modal titles, veriq list and notifications popover, axon modals), one-word wrap changes (axon inspector, mailpulse canvas), arrow and check glyphs drawn by the mono or Inter font instead of the Figma fallback glyph (veriq paths, simulation proof, axon modal v14).
- Axon focus rings (3 px) on inputs and the selected queue card are intended design.
- mailpulse kpi tiles: the Figma users icon shows a filled head, the render an outline head. Same icon and colour; also shipped this way in light. Approved.
