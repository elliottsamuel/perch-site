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
- Use the repeating road behind the family snapshots, then let the final photographic posters slide over the story; this preserves the visual handoff into the conclusion.
- Keep the post-story quote between the final snapshot and What if on a parent-scoped view timeline shared by What if, with an aligned Safari fallback, so the poster slides over the quote before its darkening finishes across browsers.
- Keep three opening research frames and the platform statement ahead of the family story; this gives the evidence a continuous opening chapter.
- Keep the bios in a sticky full-height chapter so they pause briefly during scrolling after the photographic conclusion.
- Keep the final contact invitation in its own sticky full-height chapter after the bios, with a timeline-faded sage wash behind unchanged content motion; hide the opening overlay after the opening so it cannot mask the ending.
- Preload only opening-critical images in the index head, then load remaining journey imagery in small background batches without gating the opening scroll; this preserves bandwidth and keeps the introduction immediately usable.
- Move the opening quotes and statement card with native sticky scrolling and run its fades on the root scroll timeline (script only as fallback); scripted scroll transforms lag the finger on phones and caused the choppiness.
- Keep each opening evidence statement in its own vertically centered sticky frame; let the third frame scroll upward naturally while its white backing fades into sage, without fading out the quote text itself.
- Keep the timeline removed; upright centered snapshots rise and fade vertically on original timing.
- Save contact messages through a validated, rate-limited server function to a private Cloud table; this prevents anonymous access to visitor details while ensuring submissions persist.

- Keep the private updates page as one accordion-based briefing with shared To do blocks, a permanently expanded team section, and asset-pointer audio; this keeps responsibilities and supporting materials self-contained.
- Keep the updates password in server-only secrets and deliver briefing content only through an encrypted-session-gated server function; this prevents locked visitors from receiving private copy or the password.
- Deliver the pilot proposal from its own server-only content module through the existing encrypted briefing gate; render a navigable document with visible essentials so private content stays protected without hiding important information.
- Keep the shared briefing session cookie HttpOnly, Secure, SameSite=None, and Partitioned so encrypted access persists inside the cross-site preview without sharing cookies between embedding sites.
- Deliver sponsorship content from its own server-only module through the shared briefing gate, and reuse the pilot password form; this keeps donor details private and access consistent between documents.
