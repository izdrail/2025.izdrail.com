---
title: "The customer supplies the building"
description: "Claude goes on-premises for the first time, inside an AWS box that nobody can open, including the customer who owns the room it sits in."
pubDate: 2026-12-05
---

The private cloud, a product that spent several years being told it was dead, has returned under the name AI Factories. TechCrunch put it plainly: "AI Factories is what was once called a private cloud." Amazon and Anthropic announced at re:Invent this week that Claude can now run in a customer's own data centre for the first time, which is a little like the most exclusive restaurant in town delivering to your house, provided you let it bring its own kitchen.

The arrangement is generous in an old-fashioned way. AWS supplies a fully managed AI system, with Trainium chips or Nvidia GPUs, plus the networking, storage and databases. The customer's contribution is stated with admirable economy: "The customers provide the power and the data center space; Amazon provides and manages the rest." So the customer has the building, the electricity and the bill, and Amazon has the running of it. Anyone who has ever rented a flat from a very keen landlord will recognise the shape of the thing.

Then there is the lock. The system relies on Nitro v7, which isolates workloads so that none of the enterprise's data, including prompts, outputs and file uploads, can be accessed by the model provider or AWS. Neither Amazon nor Anthropic can scoop up "context exhaust" to train new models or build competing products. It is reassuring in the way a bank vault is, though this one was built, sold and serviced by the two parties it keeps out. Amazon says Nitro v7 is one reason Anthropic agreed to let Claude out of the house at all.

The timing adds a certain charm. Only the day before, Amazon launched Ergo, its first open-weight model, pitched as the answer to the very worry that Claude's new box now addresses. The company therefore sells a model you can open, and a model you cannot, and a cage in which to keep the second one in your own building. Customers are free to choose either, and Amazon is paid whichever they pick.

TechCrunch gives the commercial logic with its usual patience. Enterprises are adopting open-weight models they can run on their own hardware, with "no need to trust a proprietary AI lab". By way of AI Factories, Anthropic now puts a closed model "into the data centers of some of the largest, most regulated organizations". The most guarded model in the business has found its way into the most guarded buildings in the world, and neither side can see inside the other.

The future of enterprise AI, it seems, is to own the room, rent the contents and trust the lock. The customer keeps the door, which is the one part of the arrangement they were never going to be allowed to open.

*The piece above is satire. The events it riffs on are real and listed with sources at the bottom. The jokes are jokes - the quotes are real and attributed, and no private clouds were harmed in the writing of this column.*

## The facts behind the jokes

- On 2 December 2026, at AWS re:Invent, Amazon Web Services and Anthropic announced that enterprises can run Claude in their own data centres for the first time, through AWS's AI Factories service and Bedrock (TechCrunch, 2 December 2026).
- "AI Factories is what was once called a private cloud." It is a fully managed AWS AI system in the customer's data centre, with Trainium chips and/or Nvidia GPUs, networking, storage and databases. "The customers provide the power and the data center space; Amazon provides and manages the rest." (TechCrunch).
- AWS and Anthropic also announced Claude Managed Agents for Amazon Bedrock, to run agents on Claude inside the customer's own AWS infrastructure (TechCrunch).
- Nitro v7 isolates workloads so that no enterprise data, including prompts, outputs or file uploads, can be accessed by the model provider or AWS, so neither can collect "context exhaust" for training or competing products. Amazon says Nitro v7 is one reason Anthropic allowed on-premises deployment (TechCrunch).
- TechCrunch notes enterprises are adopting open-weight models with "no need to trust a proprietary AI lab", and that AI Factories puts a closed model "into the data centers of some of the largest, most regulated organizations".
- Amazon announced Ergo, its first open-weight model, on 1 December 2026 (TechCrunch, 1 December 2026).
