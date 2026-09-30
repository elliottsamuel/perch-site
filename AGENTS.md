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
- Use the repeating road behind snapshots; fade it away for Perch, let Guilt push Perch upward, fade the road over Guilt for the scan, then fade it away to reveal Emotions already fixed in place; later posters use regular upward handoffs.
- Keep the evidence and platform statement ahead of the journey in the index route; their sticky scroll chapters introduce the unchanged narrative without a skip control.
- Keep the closing Where we are and Who we are content in sticky full-height chapters so each pauses briefly during scrolling without changing the journey choreography.
- Keep the final call invitation in its own sticky full-height chapter after the bios, with the phone number as its primary focal point, so the ending slides over the bios and rests in place.
- Preload only opening-critical images in the index head, then load remaining journey imagery in small background batches without gating the opening scroll; this preserves bandwidth and keeps the introduction immediately usable.
- Move the opening quotes and statement card with native sticky scrolling and run its fades on the root scroll timeline (script only as fallback); scripted scroll transforms lag the finger on phones and caused the choppiness.
- Keep each opening evidence quote in its own vertically centered sticky frame; maintain one continuous white background through both holds before the existing sage-to-statement handoff.
- Keep the Day 154 shortcut tied to Day 2 exit and fade it as Perch enters, in Journey’s scroll observer.
- Keep the fixed timeline removed; local dates suffice, while snapshots fade inward from near center before drifting.
