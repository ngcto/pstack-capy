### Runtime forensics

Deliver a diagnosis from live instrumentation, not a speculative fix.

1. Capture a real signal through native browser/computer/bash tools or the repository's instrumented runtime: CPU profile for a spin, heap snapshot for a leak, or trace for a visual glitch. Protect secrets and private payloads.
2. Reduce it to a queryable finding: the hot function, retainer chain to a GC root, or scheduler firing without input. Large-artifact parsing can use a scoped read-only subagent with shared placement and an inherited model. Keep the reduced evidence in the coordinator.
3. Prove the mechanism with safe live instrumentation or an isolated runtime experiment. Do not mutate production state or reload away the signal without an authorized plan.
4. Map the finding to source file, symbol, and the allocating/scheduling line. Separate observed facts from the strongest remaining hypothesis.
5. Record `throughput checkpoint: n/a, read-only forensics`. Route to Bug fix or Perf issue only when implementation is requested.

**Reply:** captured signal, reduced finding, confirmation experiment, source location, artifact paths, and uncertainty. No fix unless asked.

