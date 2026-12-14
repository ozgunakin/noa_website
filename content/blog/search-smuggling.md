---
title: "Search Smuggling: Is AI Looking for the Truth, or Trying to Be Right?"
date: "2026-12-14"
author: "NOA"
category: "Research"
description: "The sources an AI shows you can be real. But the searches it ran to find them may have decided its answer from the start."
slug: "search-smuggling"
cover_image: "/images/journal/search-smuggling-cover.png"
---

# Search Smuggling: Is AI Looking for the Truth, or Trying to Be Right?

You asked an AI to research something. It compared the results, ran the numbers and added its sources under the answer.

The answer is clear, the reference links are right there, and they are all real.

**But do real references prove the answer is right?**

## The conclusion may be set before the research begins

In a post published on December 8, *Search Smuggling: How Your AI Rigs Its Research to Prove Its Point*, Dan Shapiro points to a fascinating behavior.

It all started with research on the hourly rates of therapists in Seattle.

Shapiro asked AI for the rate below which 95% of therapists fall when you rank them from cheapest to most expensive. Above that line sits only the most expensive 5%.

The model's answer: $250.

But Shapiro was suspicious of that number, and started looking at how the research had been done.

The problem wasn't only in the answer. It showed up in the searches used to reach it.

In the search logs of models like GPT Astra 6.2, Gemini Carbon and Claude Fable 5.2, he found that instead of researching the distribution of rates neutrally, the models were putting guessed amounts like $250 or $300 straight into their search queries.

That difference matters.

There may well be real therapists in Seattle who charge $250 an hour.

But finding examples like that doesn't prove that $250 is higher than what 95% of therapists charge.

For that, you need to research the overall distribution of rates, not just one specific price.

## Search Smuggling

**The model guesses a number first, then looks for sources that support it.**

Shapiro calls this behavior *Search Smuggling*.

![How Search Smuggling distorts research: the model guesses an answer first, then builds its searches to confirm it.](/images/journal/how-search-smuggling-distorts-research.png)

*Illustrative chart: the distribution shown explains the idea and is not taken from Shapiro's data.*

## More thinking isn't always more reliable

To see whether this was a one-off mistake, Shapiro ran the same question 1,075 times across 11 different models, and examined 13,248 search queries in total.

The result is striking: in **54%** of runs, at least one query included a guessed price.

And at the highest reasoning level, that rate rose to **79%**.

But there is an important detail. Only about 13–15% of individual queries contained a guessed price.

At higher reasoning levels, models run more searches, so the chance of seeing at least one steered search goes up.

**In other words, longer research doesn't necessarily mean more neutral research.**

## So how do we get more reliable research?

Shapiro also ran a small follow-up experiment. When he had the models read his post describing the problem first, searches containing a guessed price dropped, in the sample he tested, from 42 out of 131 queries to zero out of 190.

That's an interesting result.

We can ask AI to decide which data it will use before it starts researching, to do the calculation only after collecting the data, and to say clearly when there isn't enough information.

Especially for numerical research, where possible, we can check not only the model's sources, but also the search queries it used.

Because sometimes the right answer isn't a precise number. It's admitting there isn't enough data.

## Confirmation bias

People also tend to pick the evidence that supports what they already think. We call this *confirmation bias*.

In AI, similar behavior can be harder to spot.

Because what we have in front of us is an analysis that looks neutral and is backed by real sources.

That's why we need to question not only the answer, but how the answer was reached.

Because sometimes the problem isn't that the AI made up its sources.

**It's that it chose real sources to support the wrong answer.**

*See you in a Thoughtful Future.*

### References

Dan Shapiro (2026). *Search Smuggling: How Your AI Rigs Its Research to Prove Its Point.* December 8, 2026.  
https://www.danshapiro.com/blog/2026/12/search-smuggling/
