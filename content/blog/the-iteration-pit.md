---
title: "Two Months with AI Agents: The Iteration Pit"
date: "2026-12-21"
author: "NOA"
category: "Work & AI"
description: "AI made producing faster. So what happened to the time we spend thinking?"
slug: "the-iteration-pit"
cover_image: "/images/journal/iteration-trap-cover.png"
featured: true
---

# Two Months with AI Agents: The Iteration Pit

Sometimes the brief I should have written before starting only takes shape by the third or fourth version.

First, I explain what I want in a few sentences. The agent produces something. I look at it, and it's not quite right. We change it. Then again.

After a while, I notice that I'm trying to think through things I should have thought about at the very start, somewhere between four different generated versions.

**The interesting part is that while all this is happening, I feel very productive.**

Last week, I went through the logs of my work with AI agents over the past two months, and realized this wasn't just a feeling.

## I had never produced this fast

At the start of October, I was writing about 80–90 messages a week. By mid-December, I had passed 400. The agents' weekly tool calls had also grown about fivefold.

My open-source project, **AI Office**, played a big part in that increase. Managing multiple agents and sessions in parallel changed the way I work. That's a story I'll tell separately.

But producing more didn't mean I was getting more done at the same rate.

While we were discussing a project's architecture, the agent proposed a solution that made sense in terms of cost and simplicity.

I only said, "Let's think about this a bit more long-term." I didn't bring any new data or a new need.

"You're right."

Within a few minutes, we had a completely different architecture. And the new solution was just as convincing as the old one.

Maybe it was better. But **we hadn't questioned why we were abandoning the previous decision.**

Similar things happened in other projects too. New services, separate data flows, systems that didn't connect...

Each decision made sense on its own. But after a while, we were adding architecture on top of architecture, then working again to simplify it.

**Producing had become easier. So had producing unnecessary things.**

## How much of this can we measure?

I separately analyzed the logs of a highly complex software project I'm working on.

It's a project with about 20,000 lines of code written so far, and roughly 30% done.

In a six-day stretch of work, **16.8% of 1,592 tool calls** went into fixing, rewriting or removing earlier work.

One of the first interfaces was rewritten from scratch half an hour later because it didn't follow the design we had agreed on. That change alone took 93 tool calls.

![How the agent's tool calls were distributed across categories in a six-day project.](/images/journal/iteration-trap-chart.png)

This doesn't mean 17% of our time was wasted. Some changes were necessary. But it shows how easily rework can become invisible inside a growing volume of output.

## What really changed was the way I work

A wrong start used to be expensive. So I thought harder about what I wanted.

Now I sometimes hand over an incomplete brief, thinking "we can always fix it later." The agent fills in the gaps with its own assumptions, and when I see the result, I understand better what I wanted.

**I hadn't escaped thinking. I had just postponed it to the end.**

Of course, learning by trying is valuable. But iterating to learn is different from doing the same work over and over because we postponed the thinking.

I call this **The Iteration Pit**. Working with AI, I often find myself in it: as producing a new version gets easier, I sometimes put off stopping to think about what I'm changing and why.

Just as technical debt builds up in software, a similar debt can build up in our decisions when working with AI. Architecture changes whose reasons we've forgotten and unnecessary systems come back to us later as rework.

## Getting out of The Iteration Pit

Now I try to question more before asking for a new version: Why is the current solution not enough? Do we really need to change it? What new information calls for this change?

Most importantly, I spend more time preparing the right brief before starting.

My goal is not to produce the most versions, but **to reach the right result with the fewest unnecessary loops.**

There was one more small detail in the logs.

In my work sessions, the agent said **"You're right" 48 times**.

Not every "You're right" means an unnecessary iteration. But apparently, getting out of The Iteration Pit is a little harder than writing about it.

AI is a technology that could give us more time to think.

**The irony is that sometimes we spend that time producing one more version instead of thinking.**

*See you in a Thoughtful Future.*
