# Planet introductions and fewer tools

## Acceptance criteria
- First correct answer runs liftoff, atmosphere, space and planet reveal in order; next prompt waits for completion.
- Flight pauses quiz time, is skippable/cancellable, and respects reduced motion.
- Planet reveal introduces its world with concise English facts and a NASA link. Sky planets support pointer, touch and keyboard exploration.
- Rare Answers offers only Hint and Skip, one each per voyage with no refill. No Time Cell.
- A brief sentence explains tools beside them; initial hint pulse respects reduced motion. Hint use clearly states half reward, depleted tools show Used.
- Classic/Year Voyage retain original tools and layout.

## Architecture / design decision
Keep new flight phases in the existing injected-timer controller. Planet notes are separate static data; existing game scores and fictional distances stay separate from astronomy. Layer scenery behind flight HUD and put introductory text away from the planet. Derive inventory exhaustion in the rare engine, with presentation scoped to Rare Answers.

## Tests and demonstration
Added failing phase-order, sourced-guide and inventory-budget tests before implementation. All focused checks pass. Browser verified Earth departure, atmosphere, space, Mercury intro, then next prompt and updated distance. Verified touch selection of Saturn notes and contextual Hint guidance.

Sources: https://science.nasa.gov/mercury/facts/, https://science.nasa.gov/venus/facts/, https://science.nasa.gov/mars/facts/, https://science.nasa.gov/jupiter/facts/, https://science.nasa.gov/saturn/facts/.
