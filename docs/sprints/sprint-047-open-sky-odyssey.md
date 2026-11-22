# Open-sky football voyage — 2026-11-22

## Acceptance criteria
- Rare Answers begins above a curved Earth surface, with clouds and an atmosphere glow.
- Each discovery hides the question during flight; first departure launches upwards.
- Progress moves the landscape down through clouds/atmosphere into deep space.
- Five planets sit in the sky at different positions, with visited/next labels.
- Questions float without a panel, use short prompts and a distinctive display font.
- Distance from Earth and remaining time stay visible; star miles are fictional game units.
- All five discoveries complete; old Year Voyage, Classic and arcade navigation remain available.

## Architecture and design review
Use the existing rare-answer state machine and cancellable flight sequence. Derive scenery from completed stamps; keep animation separate from scoring. Keep changes scoped to Rare Answers via CSS so older modes retain their presentation. Render planets and Earth with CSS; no additional backend or media dependency. Respect reduced-motion preference and disable answer controls while flying. Local server must serve .mjs with JavaScript MIME type.

## Validation
Two new presentation contract checks were run failing before implementation, then passing. Fourteen rare-answer/flight/presentation checks and three existing navigation checks pass. Browser playthrough completed all five planets, verified distance/stages and timer pause, plus return to Classic. Mobile preview has no horizontal overflow. Full suite retains the existing unrelated athlete palm/rim failure; release suite excludes that named failure.

Rarity uses curated tiers, not measured player percentages. Reference for broad gameplay inspiration: https://playdaily.org/krillion. No ads or payments introduced.
