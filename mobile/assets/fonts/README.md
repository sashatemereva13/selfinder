# Etude Noire

Etude Noire © Blue Curve Designstudio (Dimitri Antonov), 2024 —
www.bluecurve.ru. Licensed under CC BY 4.0
(https://creativecommons.org/licenses/by/4.0/).

## Changes made for Selfinder (2026-12-01)

The original files map every grave/acute pair the wrong way round: é is
drawn as è, à as á, ù as ú, and so on (capitals too). Selfinder's copies
swap those ten character mappings back (à/á, è/é, ì/í, ò/ó, ù/ú and their
capitals) in all four weights — a `cmap` change only; no outlines were
redrawn. Everything else is the original font.

A second change (2026-12-06): the font had no œ, so French words like
cœur, œil and œuvre fell back to the system font mid-word. Each weight now
has an œ (U+0153) built as a composite of the font's own o and e, with the
e moved left so the two share one stroke — no new outlines were drawn.
There is still no Œ (capital); it falls back to the system font.
