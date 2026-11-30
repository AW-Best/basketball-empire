# Sprint 051 — Save and share the voyage as an image

## Acceptance criteria
- Report creates a 1080px-wide PNG scorecard with miles, rank, route, five planet markers, complete answer history and a clean game hostname.
- Save image downloads a named PNG. Preview share image displays that same image on the page.
- Share report passes the prepared PNG File to the native share sheet. Unsupported file sharing or native-share errors download the PNG; cancellation does nothing.
- Prepare the file before the click and disable image actions while preparing to preserve native user activation. Keep Copy report as a separate text action.
- Cancelled/restarted sessions cannot attach old images. Revoke preview URLs on cleanup. Generation errors allow retry and retain text copy.
- No remote images, rasterization library, backend storage or image upload. Zero-answer and five-answer reports fit; long names wrap.

## Architecture and UI decision
Draw a dedicated share card with Canvas 2D, independent of DOM size, mobile layout and fonts loaded from the network. Export PNG locally using toBlob. Existing score and planet data remain the source of truth. Prepare once when the report appears, retain one File and a preview URL for that session. Native file capability is checked with canShare({files}); sharing has no asynchronous rendering step between click and navigator.share. Keep Save image, Share report, Copy report labels explicit.

## Validation
TDD: image-share and layout regressions fail against the text-only implementation, then pass. 27 Odyssey checks pass. Full suite: 520/521; sole failure remains the documented unrelated basketball palm/rim test.

## Restored attendance
Restore Arena visits in both football entry points using the existing POST /api/visits endpoint and unchanged daily-cookie deduplication. Reuse the original Durable Object and stored total; no reset or backend change. Invalid counts and unavailable service display a dash.

Final validation: 30 Odyssey tests pass; full suite 523/524 with the same unrelated legacy palm/rim failure. Browser verified PNG generation at 1080×1364, image preview, Save image click feedback and restored attendance markup. Native file sharing, cancellation and download fallback are tested through injected platform APIs; an actual external share was not sent. Automated download inspection is unavailable in the browser runtime.
