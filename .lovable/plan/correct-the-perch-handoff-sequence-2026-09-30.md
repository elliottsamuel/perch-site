# Correct the Perch handoff sequence

## Changes
- Keep the road behind the snapshot sequence, then crossfade it away to reveal **Perch Arrives** already fixed in place.
- Let **Releasing Guilt** enter with the existing full-screen upward push, carrying **Perch Arrives** up and out.
- Hold **Releasing Guilt** in place while the road fades over it for **A Difficult Scan Result**; do not push Guilt upward.
- Fade the road away to reveal **Navigating Difficult Emotions** already in place, while its text continues drifting upward with scroll.
- Change the scan subtitle to “The news they were afraid of.”

## Technical details
- Give the Perch→Guilt and Guilt→scan→Emotions boundaries distinct scroll choreography instead of one shared poster animation.
- Drive road visibility continuously from scene progress so the crossfades are smooth rather than binary.
- Preserve the later full-screen handoffs and existing snapshot movement.
- Verify the sequence at phone and desktop sizes, including dates and stress controls.
