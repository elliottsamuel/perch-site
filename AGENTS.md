<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the illustrative journey’s moments and generated scene image mappings in `src/components/journey-data.ts` so the dated timeline and scene presentation stay synchronized.
- Keep journey motion in `src/styles.css` on each scene’s view timeline, and preload priority poster images from the index route head; this keeps the scroll choreography synchronized while reducing image arrival delay.
- Use the repeating road behind the family snapshots, then a solid light research chapter before the final photographic posters; this preserves the visual handoff into the conclusion.
- Keep two opening research frames and the platform statement ahead of the family story; the third research frame follows the family story to frame the conclusion.
- Keep the bios in a sticky full-height chapter so they pause briefly during scrolling after the photographic conclusion.
- Keep the final contact invitation in its own sticky full-height chapter after the bios, with a sage background and callable action; the ending slides over the bios and rests in place.
- Preload only opening-critical images in the index head, then load remaining journey imagery in small background batches without gating the opening scroll; this preserves bandwidth and keeps the introduction immediately usable.
- Move the opening quotes and statement card with native sticky scrolling and run its fades on the root scroll timeline (script only as fallback); scripted scroll transforms lag the finger on phones and caused the choppiness.
- Keep each opening evidence statement in its own vertically centered sticky frame; maintain one continuous white background through both holds before the existing sage-to-statement handoff.
- Keep the timeline removed; upright centered snapshots rise and fade vertically on original timing.
