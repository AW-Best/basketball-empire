# Sprint 050 — Return home and share the voyage

## Acceptance criteria
- Rare Answers offers Go back home during questions and planet cinematics.
- One activation freezes the clock, preserves earned discoveries, and flies back through the clouds to Earth before showing the report.
- A six-second return lands automatically; Skip return and Escape reach the report immediately. Outbound planet introductions still wait indefinitely for user input.
- Cancelling or restarting cannot publish a stale session's report. Repeated return clicks do not queue animations.
- Report displays a prominent star-mile score, knowledge rank, route, five planet markers and answer history, including a zero-answer voyage.
- Copy report provides formatted text and a clean challenge URL. Share report invokes native sharing, falls back to copying when unavailable, and respects user cancellation. Copy errors expose selectable text.
- Keyboard focus moves to the report on landing; reduced motion uses a short return. Classic/Year Voyage stay unchanged.

## Architecture and UI decision
Extend the injected-timer flight controller with returning/descending/landed phases. Add explicit returning game state so clock and input remain frozen; finish only on landing/explicit skip. Commit a pending earned planet once when returning from an outbound scene. Keep report text and share handling in a small module with native platform APIs. Reuse the existing report section and visual palette. No backend, account or persistence changes.

## Review and validation
TDD: seven new regressions failed before implementation. 24 Odyssey checks pass. Full suite 517/518 passes; the sole failure is the previously documented unrelated athlete palm/rim check. Reviewed duplicate activation guards, stale callbacks, source text insertion, share cancellation and fallback errors.
Browser verified outbound answer → return from planet animation → Earth landing → report, 1,000 miles/Hamburg preserved; Copy report shows success. Phone layout checked at 390×844 with no horizontal overflow and no browser errors. Home return also verified with Liverpool and 250 miles.
