# Design QA

## Mobile motion pass — 2026-08-14

- Extended the existing scroll owner with a phone-only branch: hero title/frog drift is capped at 8px/18px and content floaters are capped at 62px, all through transforms so measured layout boxes and tap targets remain stable.
- Added staggered 4px bobbing to the four mobile hero action blocks and a `.985 → 1` scale settle for phone scroll reveals alongside the existing opacity/translate reveal.
- Verified at 390×844, 430×844, and 320×844: zero broken images, no positive horizontal overflow, two-column action blocks stay inside the viewport, and the frog remains in document flow.
- Verified at 1280×1000: desktop hero transforms and mobile-only animation are inactive; existing section-brick parallax remains active and no positive horizontal overflow is introduced.
- Phone action links now use four `minmax(0,1fr)` columns with a 92px minimum plate height, keeping all four blocks visible in one row at 320px and above.
- The mobile frog image now uses a separate 6.8s, 7px float; the wrapper continues to own the capped scroll offset, and reduced-motion mode disables both animations.

final result: passed

## Evidence

- Source visual truth:
  - User correction screenshot: `/var/folders/8h/0gf854vj6xl0vb5b9pnfr8k40000gn/T/TemporaryItems/NSIRD_screencaptureui_Ru3WOD/Screenshot 2026-08-14 at 12.29.12.png` (1368 × 576).
  - User-supplied green, red, blue, and yellow 2×2 building-block references.
  - Existing example-folder poster and modular-layout references recorded in `.refs/index.md`.
- Browser-rendered implementation:
  - `implementation-desktop-v3.jpg` (1192 × 1031 visible browser content; 1207 × 1044 browser viewport, device scale 1).
  - `implementation-mobile-v3.jpg` (375 × 812 visible browser content; 390 × 844 browser viewport, device scale 1).
  - `implementation-footer-mobile-v2.jpg` (375 × 812 visible browser content; 390 × 844 browser viewport, device scale 1).
  - `implementation-stamped-icons-v4.jpg` (1192 × 1031 visible browser content; focused desktop action-brick state, device scale 1).
  - `implementation-header-logo-v5.jpg` (1192 × 1031 visible browser content; desktop header state, device scale 1).
  - `implementation-header-logo-mobile-v5.jpg` (375 × 812 visible browser content; 390 × 844 browser viewport, device scale 1).
  - `implementation-origin-floaters-v6.jpg` (1192 × 1031 visible browser content; Origin section with isolated yellow block, device scale 1).
  - `implementation-build-floaters-v6.jpg` (1192 × 1031 visible browser content; Build Log with isolated blue and green blocks, device scale 1).
  - `implementation-floaters-mobile-v6.jpg` (375 × 812 visible browser content; mobile Origin content, 390 × 844 browser viewport, device scale 1).
  - `audit-mobile-viewport.png` (375 × 812 visible browser content; pre-rework mobile hero).
  - `mobile-after-top.png` (375 × 812 visible browser content; rebuilt mobile hero).
  - `mobile-after-links.png` (375 × 812 visible browser content; rebuilt mobile action grid and Origin handoff).
  - `mobile-after-story.png` (375 × 812 visible browser content; rebuilt mobile Origin cards).
  - `mobile-320-final.png` (320 × 740 browser viewport; narrow-phone hero).
  - `restored-action-blocks.png` (1280 × 720 browser viewport; four restored freestanding LEGO action blocks, CA strip, and borderless rail).
  - `halftone-how-to-buy-top.png` and `halftone-how-to-buy.png` (1280 × 720 browser viewport; acquisition heading and three-step route).
  - `halftone-bottom-banner-image.png` (1280 × 720 browser viewport; supplied `BANNERS/F2B.png`, lower rail, and footer).
  - `halftone-mobile-blocks-ca.png`, `halftone-mobile-how-to-buy.png`, `halftone-mobile-community.png`, and `halftone-mobile-banner.png` (390 × 844 mobile viewport).
  - `left-face-icons-desktop.png` (1280 × 720) and `left-face-icons-mobile.png` (390 × 844), showing all four icons attached to the left-facing block panels.
- Combined focused comparison: `design-qa-comparison-v3.jpg` (1800 × 900), containing the latest user correction and the revised icon-only brick implementation in one comparison image.
- Combined mobile comparison: `mobile-design-qa-comparison.png` (750 × 812), containing the pre-rework and rebuilt hero at the same 375 × 812 viewport and state.
- Combined acquisition comparison: `design-qa-halftone-comparison.png` (1600 × 1000), containing the supplied three-step reference and implementation in one review image.
- Combined control comparison: `design-qa-controls-comparison.png` (1800 × 300), containing the supplied footer-control reference and current footer controls in one focused review image.
- Combined icon-position comparison: `design-qa-left-face-icons.png` (1800 × 250), showing the supplied centered-stamp state beside the revised left-panel placement.
- State: hero action controls centered in view; default desktop hero; mobile final community/footer view.
- Density normalization: device scale 1. The combined comparison pads both captures onto equal 900 × 900 review panels without changing their internal aspect ratios.

## Full-view comparison

The revised hero retains the poster-scale type, cream ground, floating bricks, central frog, and modular composition. The four action controls no longer show rectangular cards, labels, numbers, or captions. Only the newly supplied freestanding rendered blocks remain, each with its symbol molded into the brick face. Desktop and mobile preserve the Buy, Telegram, X, and Chart order and have no horizontal overflow.

## Focused-region comparison

The combined comparison confirms the specific requested correction: the source's colored card rectangles and visible labels are absent in the implementation. The updated hero uses the supplied green Buy, yellow Telegram, red X, and blue Chart blocks. The bricks retain consistent 2×2 mobile geometry, viewpoint, lighting, and scale.

## Required fidelity surfaces

- Fonts and typography: no display or body typography changed. The action labels are visually removed; screen-reader-only labels preserve control names.
- Spacing and layout rhythm: the brick controls form a balanced four-item desktop row and a two-by-two mobile grid. Their invisible click targets follow the rendered brick bounds.
- Colors and tokens: yellow, red, blue, and green match the site's established palette; no colored card backgrounds remain.
- Image quality and asset fidelity: the centered transparent PNG derivatives in `LINK BLOCKS/` preserve the newly supplied molded Buy, Telegram, X, and Chart artwork at 1400 × 1400 pixels. `hero-action-bricks.png` remains available only to decorative section floaters and the custom cursor. Browser checks found no broken images.
- Header wordmark fidelity: `TEXT LOGO/F3-transparent.png` preserves the supplied F3 white lettering, black outline, yellow outer edge, and registered symbol on genuine transparency. The desktop crop renders at 128 × 56 CSS pixels and mobile at 108 × 47 without crowding adjacent controls.
- Section floater fidelity: the four quadrants of `hero-action-bricks.png` render as separate yellow, red, blue, and green decorative objects. Yellow/red belong only to Origin; blue/green belong only to Build Log. Browser inspection confirmed zero section floaters in the hero, community section, and footer.
- Copy and content: the three requested small text references remain removed. The icon-only controls expose accessible names without visible labels.

## Findings

- No actionable P0, P1, or P2 differences remain for the requested icon-only brick direction.
- No actionable P0, P1, or P2 mobile layout issues remain. The hero now has one clear vertical reading order, every headline line fits, the full frog is visible, the intro panel no longer covers the character, and the four action bricks form a stable 2×2 touch grid.
- No actionable P0, P1, or P2 issues remain for the halftone extension. The top LEGO rail is absent; both remaining page rails and the community rail animate without black borders; the CA control copies successfully; the How to Buy route follows the supplied hierarchy; and the supplied cast banner sits immediately above the lower rail and footer.
- Standard cards and controls now share the footer controls' rounded geometry, raster halftone, heavy outline, bottom depth, and straight `-5px` hover lift. The four hero actions intentionally preserve their real LEGO silhouettes per the user's correction, while matching the same `-5px` vertical interaction and timing.
- The four hero links now render the newly supplied one-piece block artwork, with each symbol already molded into its block face; no separate icon overlay or hero sprite crop remains.
- The large Origin story card now uses `OG LOGO/F7.png`. Desktop and 390px mobile checks keep the boy, brick frog, and complete `$FROG` mark visible without changing the existing card layout.
- Image-reference cards now render as image-only surfaces; the final visible caption and its black caption bar were removed without changing the image card geometry.
- The Origin section's “Built, not drawn.” card now uses the established green surface while retaining its original five-column placement, copy, and interaction.
- The supplied hero link artwork was alpha-cropped, centered, and exported to four 1400 × 1400 transparent derivatives so the molded blocks remain evenly sized on desktop and in the mobile 2×2 grid.
- Ordinary cards and buttons now resolve through the footer-derived `--control-*` tokens: 3px black outline, 20px radius, 7px black resting depth, 12px hover depth with a 5px lift, and 3px pressed depth. This removes the timeline's white base, intro card's green base, banner's yellow frame, and compact buttons' mismatched radii.
- Scroll-reveal items now keep their staggered opacity/translate entrance while reserving independent 180ms transform and shadow channels, preventing reveal timing from delaying or snapping the shared card hover response.
- Desktop grid closure now gives the final green Origin card all 12 columns and the blue 2020 timeline card all three columns, eliminating both empty end cells without inventing new content. Both section headings now share the hero headline's centered axis above 900px; existing tablet and mobile grids remain unchanged.
- The cast banner now appears directly before the `$FROG ON HOOD` community CTA. Its former `SPECIMEN LOG` label is absent, while the two-line heading renders `EVERYONE WHO` in white and `SHOWED UP.` in green on both desktop and 390px mobile with no horizontal overflow.
- The small `ORIGIN / 1984`, `ROUTE TO ACQUISITION`, `$FROG ON HOOD`, and `SPECIMEN LOG` labels are now absent from the rendered page. Their dependent top margins and reveal selectors were removed so the surviving section headings close the vacated space cleanly on desktop and 390px mobile.
- All user-facing `brick` and `bricks` terminology now reads `block` and `blocks`, including metadata and image alternative text. Rendered-page checks found no remaining whole-word `brick` terms and no horizontal overflow at 1280px or 390px.
- The smaller Origin image card now uses `PLAIN LOGO/F2.png` instead of the beach scene. The 4000 × 4000 red-background frog artwork loads at full resolution, stays centered with the existing cover treatment, fills the 487 × 487 desktop card and 339 × 425 mobile card, and introduces no horizontal overflow.

## Comparison history

- Earlier P1: the rendered blocks sat inside visible yellow, red, blue, and green rectangular cards. Fix: forced transparent action backgrounds, removed all visible numbering and text, and placed an icon on each brick face. Post-fix evidence: `implementation-desktop-v3.jpg`, `implementation-mobile-v3.jpg`, and `design-qa-comparison-v3.jpg`.
- Earlier P2: mobile action controls risked retaining desktop card proportions. Fix: standardized all four mobile brick hit areas at 168px high and a two-column grid. Post-fix evidence: `implementation-mobile-v3.jpg` shows four isolated bricks with no overflow.
- Earlier P2: the icon artwork initially read as a bright graphic floating on top of each brick. Fix: reduced the icon-to-face depth, blended it into the plastic, and added opposing molded highlight and pressed-shadow edges. Post-fix evidence: `implementation-stamped-icons-v4.jpg`.
- Earlier P2: the custom cursor snapped directly to raw pointer events, changed scale over links, and recalculated tilt against moving card bounds. Fix: added a single interpolated cursor position, removed link scaling, centered transforms on one origin, and cached each card's neutral bounds for its hover session. Post-fix browser interaction evidence: the pointer resolved to a stable `596px × 521.99px` position with one active transform and no horizontal overflow.
- Earlier P2: the header used the plain green text wordmark instead of the supplied F3 logo. Fix: extracted the red background, kept the complete outlined logo, and replaced only the header wordmark. Post-fix evidence: `implementation-header-logo-v5.jpg` and `implementation-header-logo-mobile-v5.jpg`.
- Earlier P2: the four generated blocks existed only as a single sprite/action row and did not travel independently through the page. Fix: exposed each sprite quadrant as its own section-bound decorative object with a unique bob cycle and clamped scroll-parallax speed. Post-fix evidence: `implementation-origin-floaters-v6.jpg` and `implementation-build-floaters-v6.jpg`; measured scroll shifts changed from the section-entry values to `18.50px`, `-22.09px`, `0.45px`, and `-0.37px` near each section center.
- Earlier P1: the mobile hero relied on desktop-style absolute positioning, causing the headline, frog, floating decorations, story panel, and controls to compete for the same vertical space. Fix: changed the mobile hero to document flow, gave the headline line-specific responsive sizing, centered the complete frog, stacked the story panel and controls, removed nonessential mobile edge decorations, and compacted the remaining sections. Post-fix evidence: `mobile-design-qa-comparison.png`, `mobile-after-links.png`, and `mobile-after-story.png`.
- Earlier P1: an intermediate pass replaced the four 3D LEGO hero controls with rounded halftone buttons. Fix: restored the yellow, red, blue, and green rendered blocks and their stamped Buy, Telegram, X, and Chart icons while retaining the new CA strip and other requested edits. Post-fix evidence: `restored-action-blocks.png` and `halftone-mobile-blocks-ca.png`.
- Earlier P2: cards used pointer tilt while footer buttons used a simple vertical lift, creating inconsistent reactions. Fix: removed the tilt owner and standardized cards, standard buttons, and LEGO action blocks on the same direct lift/press timing. Browser hover checks measured `matrix(1, 0, 0, 1, 0, -5)` for a footer button, a story card, and a LEGO action block.

## Primary interactions checked

- All four rendered bricks remain complete external-link click targets with accessible labels.
- Straight hover lift, press depth, hero frog motion, scroll reveals, animated brick rails, and the custom brick cursor remain connected to their intended selectors. Pointer tilt was intentionally removed to match the footer controls' interaction model. The two footer-edge floating block groups were intentionally removed.
- The cursor was exercised through a real browser pointer interaction after the stabilization change; it remained active at the final coordinate instead of returning to an edge or stale position.
- JavaScript syntax, image loading, removed-text scan, action asset presence, and desktop/mobile horizontal overflow checks passed.
- Mobile browser checks passed at 320px, 375px, and 430px widths; the 320px viewport reported a 305px document width and the 430px viewport a 415px document width inside the browser chrome, both with no horizontal overflow.
- The current 390px mobile and 1280px desktop builds report no horizontal overflow and no broken images. The CA control reached the visible `Copied / Address copied` state. Rail checks measured changing background positions after 420ms, zero top rails, and `0px` top/bottom borders on both remaining `.brick-rail` elements.
- The replacement Origin image loaded at its full 4750 × 4750 source resolution in the local preview and retained a clean subject crop at both the 1280px desktop and 390px mobile breakpoints.
- All four new hero block derivatives loaded at 1400 × 1400. Desktop retained a four-item row, 390px mobile retained two equal 166.5px columns, all accessible link names and destinations remained intact, and neither viewport reported horizontal overflow.

## Open questions

- Project-specific Buy, Telegram, X, and Live Chart URLs were not supplied; platform-level destinations remain temporary.
- The real contract address was not supplied; `0xFROG...PLACEHOLDER` remains visibly marked as a placeholder.

## Follow-up polish

- P3: replace the four temporary platform destinations with the official project URLs.

## How to Buy numbered blocks

- Earlier P2: the How to Buy route used generic halftone circles that did not match the site's molded LEGO object language. Fix: replaced all three circles with centered transparent derivatives of the supplied green 1, red 2, and blue 3 block artwork, while retaining the single dashed route owner and screen-reader step labels.
- Post-fix browser evidence: all three derivatives loaded at 900 × 900; their rendered markers measured 158 × 158 on the 1280px desktop viewport and 88 × 88 on the 390px mobile viewport. The dashed line remained centered at 79px desktop and 44px mobile, with no horizontal overflow at either size.

final result: passed

## Hero action scale — 2026-08-14

- Reduced the four molded Buy, Telegram, X, and Chart links to a 640px desktop action row with smaller image silhouettes, while preserving their stamped artwork and existing hover/press response.
- Wide desktop verification at 2370 × 1200 measured 152px rendered blocks beside the 736px-wide frog, with no broken images or horizontal overflow.
- Mobile verification at 390 × 844 retained a stable two-column action layout with 157px blocks, no overlap with the flowed frog, no broken images, and no horizontal overflow.

final result: passed

## Mobile cast banner visibility — 2026-08-14

- The specimen cast banner now preserves its supplied 2813 × 938 wide ratio at phone widths instead of using a tall cover crop.
- This keeps the full cast artwork visible on mobile, including the side characters and edge lettering, with no horizontal overflow or broken image state.

final result: passed

## Expanded content floaters — 2026-08-14

- Added 13 floating blocks across the Origin, Build Log, How to Buy, and Specimen sections, with varied scale, rotation, drift, and scroll response.
- Desktop verification at 1440 × 1000 confirmed 13 visible blocks ranging from approximately 86–202 px, no broken images, and no horizontal overflow.
- Geometry checks confirmed selected blocks overlap card and image edges in each content section without intercepting clicks.
- Mobile verification at 390 × 844 confirmed a restrained set of four 70 px edge blocks—one per content section—with no broken images or horizontal overflow.
- The hero and footer remain free of these content floaters, preserving their existing compositions.

final result: passed
