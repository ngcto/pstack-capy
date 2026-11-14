### Visual parity

Own pixel-exact equivalence. The baseline is the specification and must not be edited to pass.

1. Establish a visual regression harness before changing the implementation. Capture every required state at fixed viewport, data, fonts, theme, and timing. When matching two implementations, capture both. Without a baseline, do not claim parity.
2. Freeze the harness and baseline. Do not restructure components, mask regions, or loosen thresholds to hide a regression. If the baseline itself is wrong, stop for the user's decision.
3. Change one component at a time. Shared primitives go first as a blocking phase; independent components can use isolated writers with explicit native placement and inherited models.
4. Drive each state through native browser/computer tools or the repository's real-surface harness. Compute the image diff, inspect the delta, and iterate until the required difference is zero. Account for deterministic rendering conditions before attributing a delta to code. A visual glance is not a pixel-equivalence proof.
5. Run the covering checks and Opening a PR per safe component batch only if publishing is authorized. Attach the final screenshots and diff evidence.

**Reply:** changed components, image-diff result per state, frozen baseline/harness location, and anything left.

