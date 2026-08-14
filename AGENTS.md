# $FROG project guide

Follow the global instructions in `/Users/Alici/.codex/AGENTS.md` and `/Users/Alici/.codex/AGENTS.d/`.

## Structure and ownership

- `index.html` owns page structure, copy, destinations, and accessibility labels.
- `styles.css` owns the visual system, layout, responsive behavior, and motion.
- The named asset folders are the canonical source for brand and reference imagery.
- `.docs/` owns accepted project knowledge; `.refs/` owns outside and supplied-reference evidence.

Keep the site dependency-free unless a real feature requires otherwise. Preserve the existing single-page layout and avoid parallel components, duplicated link configuration, invented token claims, or extra routes. Equivalent buttons must use consistent labels and destinations. Check desktop, mobile, keyboard focus, reduced motion, image loading, and all links after changes.

## Reusable design doctrine

Read `.docs/design-doctrine.md` before substantial creative or product work. The baseline is reference-led rather than template-led: establish a distinctive point of view, protect one clear focal hierarchy, treat mobile as a designed state, use motion as capped progressive enhancement, keep equivalent controls consistent, use canonical assets and honest claims, and verify the running experience at representative sizes. Record important decisions in `.docs/` so future work starts from evidence instead of repeating avoidable mistakes.
