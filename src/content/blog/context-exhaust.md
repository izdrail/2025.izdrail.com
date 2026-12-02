---
title: "Context exhaust"
description: "Amazon's first open-weight model, Ergo, promises to stop your corporate secrets leaking into someone else's AI - provided you run it on Amazon's chips, at an insane speed."
pubDate: 2026-12-02
---

There is a new name for the most sensitive information a company owns. It is no longer the crown jewels or the family silver. It is context exhaust, the prompts and data that drift out of an enterprise every time an employee asks a proprietary AI model to summarise the strategy deck. Amazon, concerned that businesses are emitting too much of it, has built a catalytic converter. It is called Ergo, the company's first open-weight model.

Ergo arrived on Tuesday with 1.1 trillion parameters and a mission to protect enterprises from the people who sell them AI. It can be downloaded and run on a company's own infrastructure, or served through SGLang and vLLM. There is a small footnote: it has been optimised to run on Amazon's homegrown chips and AI systems. The model is open, then, in the way a hotel room is open. You may go anywhere you like, though the minibar is right there.

The performance claims live mostly inside that footnote. On Amazon Bedrock running on AWS's Trainium3 chip, Ergo produces more than 400 output tokens a second. Then there is turbo mode. "We also have turbo mode that achieves more than a 2,000 output tokens per second - 2,200 output tokens per second. That's an insane speed," said Ron Diamant, AWS's vice president of chips, using the technical term. Sanity mode, presumably, ships in a later release.

The endorsement has its limits. Asked when Amazon's own engineers choose Ergo over Anthropic's Claude, Diamant explained: "There are cases where we like using Claude, and again, there are cases where the time per task and cost per task are the main objective for us to to optimize for, and then then we use our Ergo." It is the most honest sentence a cloud executive has uttered this year, and Amazon should put it on the box.

The origin story is equally reassuring. Ergo began about half a year ago, after Peter DeSantis was put in charge of a group combining AGI, chips and quantum computing, a remit normally assembled by drawing straws. The chip teams and the model teams were made to work in each other's offices once a week, and the experiment bore fruit. "As part of this, we discovered a bunch of things. We discovered that model shapes are not ideal for the hardware," Diamant said. Six months, 1.1 trillion parameters, and the headline finding is that the thing did not fit in the thing.

The fear beneath it all was planted last summer by Microsoft CEO Satya Nadella, who warned that proprietary model makers cannot be fully trusted not to turn context exhaust to their own gain, from competing products to sharing one company's ideas with another's customers. Amazon's answer is named Ergo, Latin for therefore, which is a bold thing to call the conclusion of somebody else's argument. Enterprises may now keep their exhaust at home, piped gently through Amazon's silicon. Therefore what, exactly, will be settled by the invoice.

*The piece above is satire. The events it riffs on are real and listed with sources at the bottom. The jokes are jokes - the quotes are real and attributed, and no models were overclocked in the writing of this column.*

## The facts behind the jokes

- On 1 December 2026 Amazon announced Ergo, its first internally developed open-weight AI model: 1.1 trillion parameters, designed for long-horizon tasks and AI agents, in development for about half a year (TechCrunch, 1 December 2026).
- Ergo can be downloaded and run on a company's own infrastructure or served via SGLang and vLLM, but it has been optimised for Amazon's homegrown chips and AI systems (TechCrunch).
- Ergo generates more than 400 output tokens per second on Amazon Bedrock on AWS's Trainium3 chip. AWS chips VP Ron Diamant on turbo mode: "We also have turbo mode that achieves more than a 2,000 output tokens per second - 2,200 output tokens per second. That's an insane speed" (TechCrunch).
- Diamant on Amazon's internal model choice: "There are cases where we like using Claude, and again, there are cases where the time per task and cost per task are the main objective for us to to optimize for, and then then we use our Ergo" (TechCrunch).
- Amazon pitches Ergo as a way for enterprises to protect their prompts and data, otherwise known as "context exhaust"; Microsoft CEO Satya Nadella warned last summer that proprietary model makers cannot be fully trusted not to use it for their own gain (TechCrunch).
- Ergo began after Amazon SVP Peter DeSantis took over a group combining AGI, chips and quantum computing; chip and model teams worked in each other's offices weekly. Diamant: "As part of this, we discovered a bunch of things. We discovered that model shapes are not ideal for the hardware" (TechCrunch).
