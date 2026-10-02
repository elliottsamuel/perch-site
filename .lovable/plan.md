# Refine quote and background transitions

## Changes
- Restyle the Kalanithi quote to match the opening evidence frames exactly, including typography, width, alignment, and attribution treatment; remove “(2016)”.
- Start the quote’s exit earlier: scale it down and darken/fade it while the “What if?” image slides over it, then preserve the existing full-frame image drift and fixed text hold before “A Place to Land.”
- Replace the hard sage edge before the company statement with a viewport-wide background crossfade, while keeping the statement card’s current movement and its existing fade into the family story.
- Replace the hard sage edge before the final invitation with a crossfade over the bios, while keeping all final-frame content movement unchanged.
- Verify the complete handoffs on phone and desktop and confirm the current build remains clean.

## Technical details
- Keep the choreography on the existing native scroll/view timelines in `src/styles.css`.
- Remove solid section-level sage fills where they create moving edges; use fixed full-viewport wash layers for background-only fades.
- Preserve the existing journey data, copy, image mappings, contact form behavior, and content animations.
