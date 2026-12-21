---
title: "Two Months with AI Agents: The Iteration Trap"
date: "2026-12-21"
author: "NOA"
category: "Work & AI"
description: "AI made producing faster. So what happened to the time we spend thinking?"
slug: "the-iteration-trap"
cover_image: "/images/journal/iteration-trap-cover.png"
featured: true
---

# Two Months with AI Agents: The Iteration Trap

Sometimes the brief I should have written before starting only takes shape by the third or fourth version.

First, I explain what I want in a few sentences. The agent produces something. I look at it, and it's not quite right. We change it. Then again.

After a while, I notice that I'm trying to think through things I should have thought about at the very start, somewhere between four different generated versions.

The interesting part is that while all this is happening, I feel very productive.

Last week, I went through the logs of my work with AI agents over the past two months, and realized this habit may have a wider effect than I thought.

## I had never produced this fast

New products, data projects, different tools...

At the start of October, I was writing about 80–90 messages a week. By mid-December, that number had passed 400. The agents' weekly tool calls had also grown about fivefold.

My open-source project, **AI Office**, played a big part in that increase. Being able to manage multiple agents and sessions at once let me work on different projects in parallel. That's a story I'll tell separately.

Of course, these numbers don't mean my productivity grew fivefold. But it's clear I was able to produce a lot more.

So was all this production really turning into progress?

While we were discussing a project's architecture, the agent had proposed a solution that made sense in terms of cost and simplicity.

I only said, "Let's think about this a bit more long-term."

I didn't bring a new requirement or any new data.

The answer came immediately: "You're right."

Within a few minutes, we had a completely different architecture. And the new solution was just as convincing as the old one.

Maybe it really was better. But we hadn't questioned enough why we were abandoning the previous decision.

I ran into similar situations in other work too. A new service for one need, a separate data flow for another, a new abstraction somewhere else...

Each decision made sense on its own. But over time, we were building architecture on top of architecture, and ending up with systems that didn't connect.

Then we'd have to work again to merge and simplify them.

**Producing had become easier. So had producing unnecessary things.**

## How much of this can we actually measure?

Following that question, I separately went through the logs of a highly complex software project I've been working on.

It's a project where we've written about 20,000 lines of code so far, and are roughly 30% done.

In a six-day stretch of work, there were 175 user turns and 1,592 agent tool calls.

One of the first interfaces had been built without following the design we had already agreed on. Half an hour later, it had to be rewritten from scratch. That rewrite alone took 93 tool calls.

When I classified the whole period, an even more interesting result came out:

**About 17% of the agent's tool calls went into fixing, rewriting or removing work that had already been done.**

![How the agent's tool calls were distributed across categories in a six-day project.](/images/journal/iteration-trap-chart.png)

This doesn't mean we wasted 17% of our time. Some changes were necessary, and there were things we learned by trying.

But for the first time, I could see so concretely how much room rework takes up alongside the volume of production.

## What I really noticed was about me

I used to think harder about what I wanted before starting something. Because a wrong start was expensive.

Now I sometimes move with a "we can always fix it later" kind of comfort.

The agent fills in the gaps I leave with its own assumptions. When I see the result, I understand better what I wanted. Then we start over.

**I hadn't escaped thinking. I had just postponed it to the end.**

Of course, not every iteration is unnecessary. Sometimes we discover what we want by trying.

But iterating to learn is different from doing the same work over and over because we didn't think enough at the start.

I call this **the iteration trap**.

It's reminiscent of technical debt, a concept developers know well. The cost of decisions that buy speed today sometimes shows up later.

When working with AI, I think a similar debt builds up not only in our code, but **in our decisions too**.

Architecture changes whose reasons we no longer remember, unnecessary services, features we keep rewriting...

At some point, instead of building something new, we can end up cleaning up what we already produced.

## Getting out of the iteration trap

Lately, I ask myself more questions before asking for a new version.

Why is the current solution not enough? Do we really need a new architecture? What new information calls for this change?

Most importantly, I'm making time again to think about what I want before starting.

Because my goal is no longer to produce the most versions, but **to reach the right result with the fewest unnecessary loops.**

While going through the logs, I found one more small detail.

In my work sessions, the agent answered "You're right" exactly 48 times.

Of course, not every "You're right" means an unnecessary iteration. But when you think about how easily we can veer off in a new direction, that number feels a bit more meaningful.

AI is a technology that could give us more time to think.

**The irony is that sometimes we spend that time producing one more version instead of thinking.**

*See you in a Thoughtful Future.*
