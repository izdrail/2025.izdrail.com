---
title: "Performance degradation"
description: "A Thursday satire about a status page that had a busy December, a chat service that went down three times in one afternoon, and the sentence engineers are investigating."
pubDate: 2026-12-31
---

This column is satire. The people in it are made up. The numbers are real.

The on-call engineer had a template. It said: we are investigating reports of degraded performance. It had a dropdown with four options, and the fourth was Other, and he had never once used the fourth.

He had used the template ten times in December. Ten is the sort of number that looks like a target when it is written on a whiteboard and like a month when it is written in a report. Three of them happened on the same Tuesday, which he would remember because it was the day he stopped making tea.

The first came at 15:25 Beijing time. He wrote the notice, set the status to investigating, and waited. Thirty-four minutes later he wrote resolved, normal operations restored, and made a cup of tea, because thirty-four minutes is about the length of a cup of tea if you drink it in stages between messages.

The second came at 16:41, before the tea was finished. Twenty-eight minutes. He wrote the same two sentences, in the same order, with the same tone, and this time he did not make tea. He sat with his hands flat on the desk and watched the graph come back up, the way you watch a kettle you have already boiled.

The third came at 19:54, after dinner, and it took the chat service and the APIs for two of the models with it. He found out because his phone, face down on the table, buzzed twice and then a third time, which is the pattern that means it is not a friend. Forty-one minutes. Restored by 20:35. He wrote the sentences again.

By then the day had produced 103 minutes of degraded performance across three incidents, which is a number he typed into a spreadsheet and then looked at for a while. The month had produced ten incidents across seven days. The earlier ones, he noted, had all been under fifteen minutes, and he caught himself thinking of those as the good ones, the way you think of a small bill as a good bill.

Nobody published the cause. Nobody published how many users were affected, or what proportion of requests failed. The status page said investigating and then it said resolved, which is a complete account of the process from the outside: something was wrong, and then it was not, and in between, engineers investigated.

What made the afternoon strange was the other number. In the week ending 27 December, three versions of one of those models accounted for 56.3 per cent of all tokens consumed on a large model aggregator. So a service that a great many people were routing work through went down three times in an afternoon, and the public record of it is six sentences and a duration.

He went home at nine. On the desk the phone lay face down again, and the kettle, which took four minutes and always finished what it started, was still warm.

### The facts behind the jokes

- On Tuesday 29 December 2026 DeepSeek's status page recorded disruptions starting at 15:25 Beijing time, lasting about 34 minutes, and again at 16:41, lasting about 28 minutes, affecting the V4 Pro API, the V4.1 Flash API and the web chat service. TechNode reported a third incident that began at 19:54, affecting the chat service and the APIs for V4 Pro and V4.1 Flash, with all services restored by 20:35 and 103 minutes of disruption across the day.
- That brought December's total to 10 notable incidents across seven separate days. Earlier incidents in the month each lasted under 15 minutes; the two on 29 December each ran roughly twice as long.
- DeepSeek had not issued a public statement on the technical cause, the number of affected users or the rate of failed requests. In the week ending 27 December, three versions of V4.1 Flash collectively accounted for 56.3 per cent of total token consumption on the model aggregator OpenRouter.
- Sources: [ChinaTechNews](https://www.chinatechnews.com/2026/12/29/136241-deepseek-suffers-back-to-back-outages-marking-10th-service-disruption-in-december) and [TechNode](https://technode.com/2026/12/30/deepseek-suffers-three-service-disruptions-in-a-single-day/).
