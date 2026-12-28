## What Claude implementation means

**Giving people a login is not implementation. Connecting Claude to real work is.**

```hub
node|users|Your teams|Ask, delegate and review the work
link|use it
node|sparkles|Claude|Reads, reasons, writes and calls approved tools
link|connects to
node|database|Your systems|Documents, applications and data, with your permissions
```

~~~more
Claude is a family of AI models made by Anthropic. It can read long documents, answer questions, draft and summarise, write and review code, and, when connected to tools, carry out multi-step tasks.

An enterprise implementation turns that capability into something your business can rely on. It chooses the right way to deploy it, connects it to the information and applications people already use, sets rules for data and access, tests that the answers are good enough, and helps people change how they work.

Most of the effort is not in the model. It is in the data, the permissions, the testing and the people. A pilot that skips those tends to impress in a demonstration and then go unused.

KOV is an independent technology services company. We are not Anthropic, and this page does not claim any partnership with or certification from Anthropic.
~~~

## Where Claude can help

Start with work that is frequent, text-heavy and checkable.

```cards
search|Knowledge search|Answers from your policies and documents, with sources
headset|Service desks|Draft replies and triage tickets
file-text|Document work|Summarise, compare and extract from contracts and reports
code|Software engineering|Write, review, test and explain code
boxes|Enterprise applications|Explain custom code and help with SAP and other platforms
bar-chart-3|Analysis|Turn questions into first-draft analysis
pen-line|Drafting|Proposals, reports and communications
workflow|Process agents|Multi-step tasks with human approval
```

~~~more
The strongest first use cases share four traits. The task happens often, so savings add up. It involves language, documents or code, which is where models are most useful. A person can check the output quickly. And a mistake is cheap to catch before it causes harm.

Weak first use cases are the opposite: rare, hard to verify, or high-stakes with no review step. Those may still be worth doing later, after you have evidence about quality and a team that knows the tool.

For software teams, Claude Code works in the codebase itself and can help with understanding legacy systems, writing tests and reviewing changes. For business teams, the chat and workspace products often deliver value sooner than a custom build.
~~~

## Ways to deploy Claude

There is more than one route. Many organisations use two.

```cards
building-2|Claude Enterprise|A ready workspace for staff, with central administration
terminal|Claude Code|Coding agent for engineering teams
plug|Claude Developer Platform|APIs to build Claude into your own products
cloud|Through your cloud|Amazon Web Services, Google Cloud or Microsoft Foundry
```

| Question | Enterprise workspace | Claude Code | Build on the API or cloud |
|---|---|---|---|
| Who uses it | Most staff | Developers | Your users and systems |
| How much to build | Little | Little | Most |
| How tailored | Configured | Configured per repository | Fully your design |
| Who runs the application | Anthropic | Anthropic, with tools on your machines or CI | You |
| Good first step for | Broad adoption | Engineering productivity | A product or core process |

~~~more
**Claude Enterprise** gives employees a managed workspace. At the time of writing, Anthropic lists single sign-on, role-based access, automated user provisioning, audit logs, a Compliance API, spend limits and custom data retention controls among its Enterprise features, and Claude Code is included. There is also a Team plan for smaller groups, with fewer controls. Plans and prices change, so check [Anthropic's pricing page](https://claude.com/pricing) before deciding.

**Claude Code** is an agent for software work. It suits engineering teams that want help across a repository rather than in a chat window.

**The Claude Developer Platform** is the programmatic route. Your application sends requests and can give Claude tools, documents and instructions. This is the route for customer-facing features, internal applications and automated processes.

**Through a cloud provider** you can use Claude models inside AWS, Google Cloud or Microsoft Foundry. This often fits existing contracts, billing and security controls. Features and regions are not identical across platforms, so confirm that what you need is available on yours.
~~~

## Which route fits you

Follow the questions from the top.

```tree
Do you mainly want staff to use AI in daily work?|Claude Enterprise or Team
Is the main goal faster software delivery?|Claude Code
Must Claude sit inside your own product or process?|Developer Platform
Must data and billing stay with your cloud provider?|Claude through AWS, Google Cloud or Microsoft
end|Start with a short discovery to pick a use case first
```

~~~more
The questions are deliberately simple, and real organisations often answer yes to more than one. A common pattern is to give staff a managed workspace first, so people learn what the model does well, while a small engineering group builds one integrated process on the API. Lessons move in both directions: staff suggest tasks worth automating, and the build team learns which instructions and documents produce reliable answers. Avoid building something yourself that the managed product already does, and avoid forcing a general chat tool to run a process that needs its own screens, rules and audit trail.
~~~

## Choosing a model

Use the smallest model that passes your tests. These are Anthropic's current families.

```cards
brain|Claude Fable|The most demanding reasoning and long-running agent work
layers|Claude Opus|Long coding sessions and complex knowledge work
gauge|Claude Sonnet|A balance of speed and intelligence
zap|Claude Haiku|High-volume, quick tasks such as sorting and extraction
```

~~~more
Model names and versions change often. At the time of writing (December 2026), Anthropic's [models overview](https://platform.claude.com/docs/en/about-claude/models/overview) lists Claude Fable 5.2, Claude Opus 5.6, Claude Sonnet 5.6 and Claude Haiku 5.5 as the latest models. Check that page before you design around any one of them.

A good system often uses more than one. A small model classifies and routes requests, a mid-sized model handles most of the work and a larger model takes the hard cases. Decide this with evaluation results, not assumptions, and keep the model name in configuration so you can change it without rebuilding.

Data handling terms can differ by model as well as by feature, so include them in the choice.
~~~

## How a solution fits together

A typical build has five layers.

```flow
People and applications|Chat, your own screens, or a system calling the API
Access and guardrails|Sign-in, permissions, input checks and logging
Instructions and context|What Claude is asked to do, and the documents it may use
Claude|The model that reasons and writes
Tools and data|Approved actions in your systems, with human sign-off where needed
```

~~~more
**Context** is what makes answers specific to your business. It can be instructions, documents placed in the request, or material retrieved from a search index. Claude can return citations that point to the passages it used, which helps people check answers.

**Tools** let Claude act: look up an order, create a ticket, run a query. You define what each tool does and what it may not do. Give read access before write access, and require approval for anything that changes records, sends messages or spends money.

**The Model Context Protocol (MCP)** is an open standard for connecting models to tools and data. Claude supports it, which can reduce custom integration work when a suitable server already exists.

**Agents** carry a task through several steps. Anthropic offers building blocks for this, including the Claude Agent SDK and Claude Managed Agents. Agents need tighter limits, better logs and more testing than a simple question-and-answer feature.

**Permissions** matter most. A user should never learn something through Claude that they could not see directly.
~~~

## How we implement it

Six stages, each with a clear output.

```flow
Discover|Goals, candidate use cases and constraints
Assess|Data, access, security and compliance readiness
Prototype|One use case, real data, a small group
Evaluate|Measured quality, safety and cost against agreed thresholds
Roll out|Integration, sign-in, monitoring and training
Run and improve|Support, model updates and the next use case
```

~~~more
**Discover.** We talk to the people who do the work, not only their managers. We list candidate tasks and score each for value, feasibility and risk.

**Assess.** We check where the information lives, who may see it, how clean it is and which rules apply. Problems found here are cheap. Found during rollout, they are not.

**Prototype.** One use case, built quickly, used by a handful of people on real material. The aim is to learn, not to impress.

**Evaluate.** Before anyone outside the pilot relies on it, we test it against a set of real examples with known good answers, plus awkward and hostile ones. You decide what is good enough.

**Roll out.** Single sign-on, permissions, logging, cost limits, a support route and training. Release to one group first.

**Run and improve.** Watch quality and cost, collect feedback, re-test when models or data change and retire what is not used.

You can engage us for one stage, such as an assessment, or for the whole programme. People can also be added to your own team through [staff augmentation](/services/people/staff-augmentation).
~~~

## A sample first 90 days

An illustration to plan around. Your timing will depend on access and approvals.

```timeline
head|You|KOV
Weeks 1 to 2|Name an owner and give access to process experts|Interviews and a scored use case list
Weeks 3 to 4|Security and data decisions|Readiness review and design
Weeks 5 to 8|Pilot users and example cases|Prototype and evaluation set
Weeks 9 to 10|Judge results against thresholds|Test report and fixes
Weeks 11 to 13|Support the first team rollout|Integration, training and monitoring
```

~~~more
The weeks overlap in practice. Access requests and security review are the items most likely to slip, so start them on the first day. Keep the pilot group small enough that you can talk to every member, and large enough to include someone who is sceptical. Sceptics find real faults. At the end of week ten, make an explicit decision: proceed, change the approach or stop. Stopping a use case that does not work is a successful outcome of a pilot, because it cost weeks instead of a year. Record why, since the reason often points to a better candidate.
~~~

## Picking the first use case

```fit
yes|Happens every day or every week
yes|Uses documents, text or code you already have
yes|A person can check the answer quickly
yes|Has an owner who wants it to work
no|Nobody can say what a correct answer looks like
no|The source data is missing or contradictory
no|An error would cause serious harm before anyone sees it
```

~~~more
Score each candidate from one to five on value, on feasibility and on risk, with the people who do the work in the room. Value is how often the task happens and how long it takes. Feasibility is whether the information exists, is accessible and is reasonably clean. Risk is what happens when the answer is wrong and how soon anyone would notice. Choose a task that scores well on the first two and low on the third. Measure how long it takes today before changing anything, so that you have something honest to compare against later.
~~~

## Data, privacy and security

Settle these before real data is used.

```cards
graduation-cap|Training|Commercial data is not used for training by default
timer|Retention|Depends on plan, feature and model
map-pin|Residency|Options vary by platform
file-lock|Regulated data|Some uses need a specific agreement
key-round|Access|Single sign-on and least privilege
scroll-text|Audit|Know who asked what, and what was done
```

~~~more
These points are a summary of Anthropic's published information at the time of writing. They are not legal advice. Read the current terms and have your own advisers confirm them.

**Training.** Anthropic states that by default it does not use inputs or outputs from its commercial products to train models. Sending feedback, such as a thumbs up or down, can change that for the conversation concerned, and administrators on business plans can turn the feedback control off. See [Anthropic's privacy centre](https://privacy.claude.com).

**Retention.** For API use, Anthropic describes deletion of inputs and outputs within 30 days by default, with exceptions, for example content flagged for safety review, which can be kept longer. Zero data retention arrangements are available to eligible organisations, but do not cover every product, feature or model. Confirm the exact position for your design with [Anthropic's retention documentation](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention).

**Residency.** On Anthropic's own API, the published options for where inference runs are global or United States. Through cloud providers, region depends on the platform and endpoint. If you need data processed in a particular country or region, check this first, because it may decide the route.

**Health and other regulated data.** For example, HIPAA use requires a business associate agreement and applies only to covered features.

**Your own rules.** India's DPDP Act, the GDPR and customer contracts may apply to what you send. Our [compliance readiness](/services/security/compliance) work can help you map this.
~~~

## Common risks and their controls

```pairs
Confident but wrong answers|Ground answers in sources, show citations and keep human review
Instructions hidden in documents or web pages|Treat retrieved text as data, limit tools and require approvals
People see data they should not|Enforce source permissions at retrieval time
Costs grow unnoticed|Budgets, limits and usage reporting from the start
Quality drifts after a model change|Re-run the evaluation set before switching
Nobody uses it|Solve a real task and train people in their own work
```

~~~more
Instructions hidden in content deserve particular attention. If Claude reads emails, web pages or uploaded files, that content may contain text written to steer it. No single measure removes this risk, so combine them: limit which tools are available while reading untrusted material, require a person to approve actions with consequences, keep secrets out of reach and log what was called. Test these defences on purpose, and repeat the tests when you add a new tool or data source.
~~~

## Testing quality before you trust it

```flow
Collect examples|Real questions and tasks with good answers
Add hard cases|Ambiguous, out of scope and hostile inputs
Score|Automated checks plus human review
Set a bar|Agree what passes before seeing results
Repeat|After every change to prompts, data or model
```

~~~more
An evaluation set is the most valuable thing a project produces. It turns "it seems good" into evidence, lets you compare models fairly and protects you when something changes. Start with fifty or so examples drawn from real work and add every failure you find in use.

Include cases where the right answer is "I don't know" or "I can't help with that". A system that admits uncertainty is safer than one that always answers.
~~~

## Keeping cost under control

```cards
scale|Right-size the model|Smaller models for simple work
repeat|Prompt caching|Reuse long instructions and documents
clock|Batch processing|Lower price for work that can wait
filter|Send less|Only the context the task needs
gauge|Limits|Budgets by team and by task
line-chart|Measure|Cost per completed task, not per request
```

~~~more
Usage-based costs depend on how much text goes in and comes out, and which model processes it. Anthropic offers prompt caching to reduce the cost of repeated context and batch processing at a lower price for work that does not need an immediate answer. Check current terms before you budget.

Compare the cost of a completed task with what it costs today. A cheaper model that needs three attempts and a human correction is not cheaper.
~~~

## Helping people use it

```cards
megaphone|Say why|What it is for, and what it is not for
graduation-cap|Train by role|Real tasks, not generic demos
star|Champions|A keen person in each team
book-open|Shared examples|A library of prompts and workflows that work
message-circle|Feedback loop|An easy way to report bad answers
shield-check|Clear rules|What data may and may not be used
```

~~~more
Adoption fails more often from uncertainty than from technology. People want to know whether they are allowed to use it, what happens to what they type and whether it is meant to replace them. Answer those plainly. Show the tool doing a task they dislike, let them try it on their own material and publish the good examples.
~~~

## Are you ready?

```cards
target|A business goal|Stated in one sentence
user-check|An owner|With authority to decide
database|Data you can reach|And know who may see it
shield|Security involvement|From the first week
users|Pilot users|Willing to give honest feedback
wallet|A budget|For running costs, not only the build
```

~~~more
Missing items are not a reason to wait, but each one needs a named person and a date. If the data is scattered, the first project may be a smaller one that uses a single well-kept source. If security is stretched, choose a use case that touches no sensitive information. If nobody will own the outcome, do not start yet: without an owner, good prototypes drift and are quietly abandoned. A short readiness review usually takes less time than arguing about these points halfway through a build, and it gives leaders a clear picture of what they are committing to.

It also helps to agree what you will not do. Write down the tasks and data that are out of bounds for the first phase, and who can change that list. A short, clear boundary lets people experiment with confidence inside it.
~~~

## Frequently asked questions

### Is KOV an Anthropic partner?
We do not claim to be. KOV is an independent technology services company that helps organisations implement Claude. Claude and Anthropic are trademarks of Anthropic.

### Do we need to build anything, or can we just buy licences?
Many organisations start with a managed plan and configuration. Building is worthwhile when Claude must work inside your own applications or processes.

### Will our data be used to train the models?
Anthropic states that commercial inputs and outputs are not used for training by default, with exceptions such as feedback you choose to send. Check the current terms for your plan.

### Where is our data processed?
It depends on the route. Options differ between Anthropic's own platform and the cloud providers, so residency requirements should be raised at the start.

### Can Claude connect to our systems?
Yes, through tools, APIs and the Model Context Protocol. What it may do in each system is a decision you make.

### Can Claude work with SAP?
Claude can help explain and write code, summarise documentation and assist support teams, and it can call systems through integrations you approve. Any connection to a live SAP system needs careful design and testing. See [enterprise applications](/services/cloud-apps-ai/enterprise-apps).

### How do we stop wrong answers reaching customers?
Ground answers in approved sources, test against real examples, limit what the system may say and do, and keep people in the loop where mistakes matter.

### How long does an implementation take?
A focused pilot is much shorter than a company-wide rollout. We estimate after the assessment, because access and approvals usually set the pace.

### What does it cost?
There are two parts: implementation effort and ongoing usage or licence fees paid for the platform. We scope the first after discovery and help you forecast the second.

### Do you train our staff?
Training and hand-over can be part of the engagement, so your own teams can run and extend what is built.

### Can you work alongside our IT team?
Yes. We can deliver a project, add people to your team or run it for you as a managed service.

### What should we bring to the first call?
A problem you want solved, roughly who is affected, where the relevant information lives and any rules that apply to it.
