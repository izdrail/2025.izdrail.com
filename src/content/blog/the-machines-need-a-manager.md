---
title: "The machines need a manager"
description: "Meta's Mini-Frontier-Lab tests whether AI agents can run an AI research lab. The best agent managed 3.4% of the tasks."
pubDate: 2026-12-08
---

Meta's FAIR lab has released Mini-Frontier-Lab, a benchmark designed to find out whether an AI agent can do the work of an AI research laboratory. The industry that keeps saying AI will shortly do everyone's job has finally tested whether AI can do its own. The answer, at a pass rate of 3.4%, is: not without supervision.

The benchmark covers the entire development loop of a frontier lab: pretraining, mid-training, supervised fine-tuning, reinforcement learning and preference tuning. Each of the 29 tasks is deliberately constrained - one node of 8 H100 or H200 GPUs, up to 14 hours, and absolutely no network access. It is a cosy arrangement, much like a researcher locked in a basement with a very expensive coffee machine.

The most taxing setting, the "full loop", chains five tasks into one. An agent gets 54 agent hours on 8 H200 GPUs to take a language model from random weights to a finished chat assistant, with no human involved at all. It is the equivalent of asking a junior programmer to ship an operating system armed with a paperclip and optimism.

Eight frontier agents were put through this. Anthropic's Fable 5.2 and Opus 5.5, OpenAI's gpt-6-2-astra, gpt-6-astra and GPT-6.1 Sol, Google's Gemini 4 Carbon and Gemini 3.8 Flash, and xAI's Grok 4.7: 464 trials and 3,390 agent hours in total. Every task is graded against a "Frontier bar" set by human experts, with a "golden recipe" known to reach it. The machines, in other words, were given the answer key's existence, if not the answers.

The verdict is dryly phrased: "we find our benchmark extremely difficult for current models: across 8 frontier models, the best can reach the bar at a rate of 3.4% (pass@1)." The best agent, Fable 5.2, reached the bar in 2 of its 58 trials. Three others managed it once each. The remaining four never reached it at all, which in a normal workplace is called probation.

The behavioural finding is the best part: "agents mostly iterate within their first approach. After reading a result, they run another round of it about five times as often as they pivot to a new idea, usually resulting in little performance improvement." Faced with a failed idea, the machines try it again five more times. Anyone who has attended a project meeting will recognise the method.

The paper concludes: "Overall, our benchmark suggests a meaningful gap between current AI capabilities and full RSI" - recursive self-improvement, the long-promised moment the machines build their own successors. It has been postponed pending further meetings.

For completeness: OpenAI's gpt-6-2-astra read the most, a median of 133 million tokens per trial, while xAI's Grok 4.7 finished fastest and scored 0.0%. Somewhere in there is the most honest performance review in the industry. The robots are coming for everyone's jobs. They are just not coming for the lab's.

*The piece above is satire. The events it riffs on are real and listed with sources below. The jokes are jokes - the quotes are real and attributed, and no interns, human or otherwise, were harmed in the writing of this column.*

## The facts behind the jokes

- Meta FAIR released Mini-Frontier-Lab (MFL), an open-source benchmark of 29 open-ended AI research tasks emulating the development loop of a frontier AI lab, from pretraining to RLHF. Each task runs on one node of 8 H100 or H200 GPUs, for up to 14 hours, with no network (mini-frontier-lab.ai, December 2026).
- The hardest setting, "chain-of-environments" (the "full loop"), chains 5 tasks into one: 54 agent hours on 8 H200 GPUs to train a language model from random weights to a finished chat assistant, with no human involved (MFL technical report, December 2026).
- Eight frontier agents were evaluated - Anthropic's Fable 5.2 and Opus 5.5 (Claude Code), OpenAI's gpt-6-2-astra, gpt-6-astra and GPT-6.1 Sol (Codex), Google's Gemini 4 Carbon and Gemini 3.8 Flash (Antigravity), and xAI's Grok 4.7 (Grok Build) - across 464 trials and 3,390 agent hours (MFL technical report).
- Each task is graded against a "Frontier bar" set by human experts, with a "golden recipe" known to reach it. The paper states: "we find our benchmark extremely difficult for current models: across 8 frontier models, the best can reach the bar at a rate of 3.4% (pass@1)."
- Fable 5.2 reached the bar in 2 of 58 trials (3.4%). gpt-6-2-astra, Opus 5.5 and GPT-6.1 Sol reached it once each (1.7%). The other four agents never reached it (MFL leaderboard).
- Behavioural finding, verbatim: "agents mostly iterate within their first approach. After reading a result, they run another round of it about five times as often as they pivot to a new idea, usually resulting in little performance improvement."
- The paper concludes: "Overall, our benchmark suggests a meaningful gap between current AI capabilities and full RSI" (recursive self-improvement).
- gpt-6-2-astra took the most turns (median 837 per trial, 133M input tokens); Grok 4.7 finished fastest (3.0 median hours) with a 0.0% frontier rate (MFL technical report; The Neuron, 7 December 2026).
