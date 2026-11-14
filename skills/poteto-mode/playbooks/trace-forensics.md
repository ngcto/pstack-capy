### Trace forensics

Diagnose a captured artifact as a fixed dataset. Runtime forensics instead captures the live process.

1. Identify the format and use appropriate tooling for cpuprofile, compressed JSON trace, spindump, or heap snapshot. Parse large artifacts in a read-only subagent only when useful, with explicit placement and inherited model by default.
2. Transform the dataset before reading it at scale, for example SQLite rows per sample, frame, or heap node. Keep symbol and timestamp relationships intact.
3. Query the dominant path. Walk CPU samples to the hot call chain, leaked-object retainers to a GC root, or blocked threads to their wait reason. Do not substitute source intuition for artifact evidence.
4. Map findings through the artifact's symbols to file, function, and line. Resolve missing mappings if possible; otherwise say the capture does not establish source attribution.
5. Compare a paired capture when available. Without it, call the conclusion the strongest supported hypothesis rather than a confirmed cause.
6. Record `throughput checkpoint: n/a, read-only forensics`. Deliver a diagnosis; route to Bug fix or Perf issue if a fix is requested.

**Reply:** artifact/format, reduced finding, source location, evidence paths, and whether a paired capture confirmed it.

