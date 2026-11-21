# Sprint 046 — Football Odyssey leads Hoopire

User request: deploy the English football space quiz to hoopire.com, feature it, and add navigation to older games. TDD waived earlier in this chat.

Acceptance: root serves Football Odyssey directly; compact four-game navigation marks it Featured. Preserve Bubble Court, Buzzer Beater and Dynasty Circuit; existing root room invites redirect with all parameters to basketball.html. Dedicated quiz assets do not replace old app.js/styles.css. Shared navigation returns to the homepage from old games. Keep existing Cloudflare domain, Worker, APIs, Durable Objects and data.

Architecture decision: reuse current Worker/assets deployment unchanged. Move the former root HTML to public/basketball.html (same directory keeps all relative assets intact). Query-mode launcher waits for legacy game-script readiness, not external advertising/window load. Copy seven quiz assets into public/touchline-odyssey; root HTML loads those paths. Root room-query redirect preserves old invites. Shared static nav/CSS added to root, dedicated quiz page, basketball entry and Bubble Court. Navigation is horizontally scrollable on phones. Legacy first-time tutorials remain intact.

Provenance: quiz source copied from ucl-quiz commit 7842dce03eee6c23af49ccd908d18a9b2d35c119. Existing uncommitted animation preview app.js and index.html were compared with live hoopire.com; both hashes match the prior deployed release. Preserve them, do not include those unrelated edits in this task's commit. Other pre-existing notes and test edits remain untouched.

Verification: full suite 494 tests, 493 passed, one previously documented legacy athlete palm/rim failure. Navigation/UI/Bubble entry subset 107/107 passed. Existing quiz suite 20/20 passed before copying. Browser verifies four-game navigation, Buzzer direct mode, Dynasty direct mode, Bubble board, return to Odyssey, English question loading, room invitation redirect and room value preservation. Mobile 393px: page width 393, nav links scroll within their container. No DNS/backend changes.
