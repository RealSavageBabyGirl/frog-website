# Reusable design doctrine

This is the accepted cross-project quality standard captured from the $FROG build. It applies to
websites, product surfaces, campaigns, and other creative work unless a brief explicitly overrides it.

## 1. Start from a point of view

- Treat the user's references, assets, examples, and constraints as the source of character and
  direction. They are not optional inspiration to be replaced with a familiar template.
- Make the result recognisable and specific: establish a visual language, a rhythm, and a few
  memorable signatures before adding polish.
- Use references as constraints and evidence, not as permission to copy unrelated details.
- If the brief is underspecified, preserve the reference's intent and ask only where an assumption
  would materially change the outcome.

## 2. Protect the hierarchy

- Name the primary subject or action before building the layout, then make every supporting element
  reinforce it.
- Keep decorative assets subordinate to the focal point. Scale, contrast, motion, and overlap must
  earn their place rather than compete for attention.
- Remove template labels, filler copy, and incidental metadata when they do not serve the requested
  story. Content hierarchy is part of the design, not a final cleanup pass.

## 3. Build a coherent system

- Define one source of truth for colors, type scale, spacing, radii, depth, interaction timing, and
  responsive breakpoints.
- Reuse the same tactile language across equivalent controls: hover, focus, press, depth, and motion
  should feel related even when the shape or asset is different.
- Keep intentional exceptions explicit (for example, a freestanding image control or a data field)
  rather than letting accidental inconsistencies accumulate.
- Give each concern one owner. Do not create parallel components, duplicate destinations, or competing
  animation systems.

## 4. Design responsive states deliberately

- Treat mobile as a designed composition, not a scaled desktop. Decide what stacks, crops, moves, or
  disappears at each breakpoint before writing the CSS.
- Check narrow phones, wider phones, tablets, and desktop widths for overflow, overlap, readable type,
  usable targets, and image focal points.
- Preserve the story and hierarchy across widths even when the composition changes substantially.

## 5. Use motion as progressive enhancement

- Motion should explain, reward, or add atmosphere; it must never be required to understand or use the
  work.
- Keep idle animation and scroll interaction separate, capped, and transform-only where possible so
  they do not fight, jump, change document flow, or create horizontal overflow.
- Respect reduced-motion preferences and keep touch interactions stable and forgiving.

## 6. Be honest about assets and claims

- Use supplied assets as the canonical source. Crop or derive transparent versions only when the brief
  calls for it, and keep the original asset available.
- Do not invent contract addresses, metrics, social handles, destinations, testimonials, or claims.
  Use a clearly marked placeholder until the real value is supplied.
- Preserve meaningful alt text, link labels, metadata, favicon, and share-preview imagery as part of the
  product rather than treating them as afterthoughts.

## 7. Verify the experience, not just the files

- Inspect the running result at real viewport sizes. Check the focal hierarchy, image loading, links,
  keyboard focus, reduced motion, touch targets, console output, and positive horizontal overflow.
- Re-test after visual changes that affect layout, motion, or asset paths. A passing syntax check is
  necessary but not sufficient for a visual deliverable.
- Record accepted decisions and notable constraints in project memory so the next iteration starts
  from evidence instead of rediscovering the same problems.

## Definition of done

The work has a clear point of view, uses the user's references intentionally, protects one visual
focus, keeps equivalent interactions consistent, behaves as a designed set of responsive states, uses
motion safely, makes no unsupported claims, and has been checked in the running medium at representative
sizes. If any of those are uncertain, state the uncertainty and the next check instead of calling the
work finished.
