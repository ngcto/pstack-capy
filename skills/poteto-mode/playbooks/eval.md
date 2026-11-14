### Eval

Own experimental design, blinding, independent judgment, and synthesis.

#### Blinding

Candidate-visible paths and prompts must look like ordinary product work. Do not label a candidate's environment with evaluation, judge, rubric, benchmark, experiment, comparison, score, arena, or variant terminology. Do not reveal other candidates or the hidden criteria. Ask for ordinary design notes, not chain-of-thought or a list of skills used. Judges see sanitized output labels, not model names. One judge scores paired variants on one scale in one pass.

1. **Frame.** Name the intervention and success behavior. Write three to six observable judge criteria and keep them out of candidate prompts.
2. **Prepare isolated environments.** Each candidate gets the same task context and a separate tree with only its assigned workflow. Use native `fresh` or `device` placement as appropriate. Fresh machines cannot see unpushed variants; publish with authority or transfer the exact artifacts before starting. Do not leak rubric names through files or branch paths.
3. **Write one organic request.** State the user's goal and constraints, not the meta-experiment. Hold workload and tools constant across arms.
4. **Run candidates with bounded concurrency.** Follow `$arena` for comparison discipline. Inherit the model by default. Multi-model arms are appropriate only when the user requests model comparison or the experiment clearly requires it; select only exposed IDs and supported reasoning/modes. Inspect rejected starts and queue remaining candidates.
5. **Run an independent blinded judge.** Give it outputs under neutral labels and the rubric. A different model family is optional and subject to the same model-selection rule. The judge never sees the arm mapping or candidates' self-evaluation.
6. **Verify observed process without requesting hidden reasoning.** Read the scoped candidate history through `tools.thread.get` or `tools.subagent.get`, paginating the named thread where needed. Check actual file/tool activity and resulting code. Do not browse unrelated local conversation stores or grade self-reported skill compliance as evidence.
7. **Read every output yourself.** Compare the artifact, measured criteria, and judge verdict. Investigate disagreements as possible rubric ambiguity or bias. Keep failures and missing access in the dataset rather than inventing a pass.

**Reply:** intervention, rubric, per-arm observations, blinded judge verdict, your synthesis, uncertainty, and promotion recommendation.

