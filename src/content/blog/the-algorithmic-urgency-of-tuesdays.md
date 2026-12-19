---
title: "The Algorithmic Urgency of Tuesdays"
description: "The answer can start appearing while the model is still writing it."
pubDate: 2026-12-19
---

*Satire. The noticeboard and bin collection below are imaginary, not a test of ChatGPT.*

Imagine my household noticeboard, a laminated affair speckled with rain and the ghosts of old bin collection schedules. It has one job. An imaginary design department has other ideas: a comparison card showing the black and blue bins, a little diagram with colour-coded arrows, and a quiz about where to put a banana peel, a cardboard box or a used tax return. The tax return is there to see whether anyone has read this far.

OpenAI's 18 December engineering write-up, which explains the system rather than announcing its launch, describes something more sensible. ChatGPT's Intelligent UI can present plain text or, when the question calls for it, something richer: a diagram, a comparison or even a quiz. The format mixes Markdown, JSX and JavaScript in an MDX-like arrangement. A server-side compiler builds the answer as it arrives, a client runtime manages interaction, and platform-native renderers display the result. The answer can start appearing while the model is still writing it. A diagram needn't wait for the paragraph underneath to finish.

The New Stack reports that all ChatGPT replies have used this architecture since October. That doesn't mean all replies are graphical. There's a nice bit of engineering restraint in building a shared route for the diagram and the plain sentence. If I'm trying to compare what two bins are for, seeing the rules side by side might save me a trip back into the kitchen. If I already know which bin I need and only want to know when it goes out, the comparison card has nothing to compare.

Back at the imaginary kerb, I look from the noticeboard to my overflowing recycling bin. The department's previous triumph was making the collection times larger. I'd count that a success, although it left very little for the department to do at its next meeting. So far, the new diagram has established that the blue bin is blue. I had managed to reach that conclusion before putting my shoes on.

For this particular question, the most useful thing the board can offer fits on one line. In this imaginary household, the blue bin goes out on Tuesday 22 December. I'll leave the quiz for the person still holding the tax return.

## Source notes

- [OpenAI, How we built Intelligent UI](https://openai.com/index/how-we-built-intelligent-ui/), engineering write-up dated 18 December 2026.
- [The New Stack, ChatGPT's Intelligent UI compiler](https://thenewstack.io/chatgpt-intelligent-ui-compiler/), reporting on the architecture's use since October.
