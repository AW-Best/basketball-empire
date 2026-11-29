# Sprint 049 — User-controlled planet introduction

## Bug and acceptance criteria
Planet introductions close automatically before the player is ready.
- Launch, travel and reveal retain their existing motion timing.
- Reveal stays visible until Skip flight or Escape, including reduced motion and the final planet.
- The quiz clock stays paused and answers stay locked while the sequence is active.
- Explicit skip resolves once; cancellation and stale callback isolation remain safe.

## Architecture and UI review
Approved scoped approach: remove only the flight controller completion timer. Existing Skip flight button and Escape handler remain the explicit completion actions. No changes to scoring, planet facts, layout or backend. Version module imports through both HTML entry points to refresh cached clients.

## Validation
TDD: five controller assertions failed against automatic completion before implementation; all six controller tests and all 17 Odyssey tests pass after the fix. Full-suite results recorded in SPRINT-STATUS.md. Review: cancellation clears all phase callbacks; held sequences preserve the existing frozen quiz clock and input guard.
