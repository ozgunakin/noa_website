---
title: "Is the Internet's Lock Breaking?"
date: "2026-12-11"
author: "NOA"
category: "AI safety"
description: "AI is putting the future of the encryption we have trusted for years back on the agenda."
slug: "is-the-internets-lock-breaking"
cover_image: "/images/journal/internet-lock-cover.png"
featured: true
---

# Is the Internet's Lock Breaking?

In recent days, the tech world has been buzzing with a striking claim about RSA-2048: that AI has broken one of the strongest encryption systems in the world.

There is no evidence yet to confirm it. But there is a good reason the debate has drawn so much attention.

RSA has been one of the foundations of digital security for years. It is used everywhere, from banking systems to digital signatures. So breaking RSA-2048 wouldn't just be a mathematical achievement. It would be a turning point for digital security.

The debate brings a bigger question back to the surface: **the future of the systems we consider safe today.**

## What does RSA's security rest on?

RSA uses two keys: one that is public, and one that only its owner has. A message encrypted with the public key can only be decrypted with the matching private key.

Behind this security is a fairly simple mathematical idea.

Let's pick two prime numbers: 5 and 11.

**5 × 11 = 55**

Multiplying is easy. And if all we have is 55, a little trial and error is enough to find its prime factors.

But RSA-2048 uses a number about **617 digits** long. Finding the two large primes behind that number is practically impossible with the classical methods we know today.

![RSA in a nutshell: multiplying two primes is easy, but finding the primes behind a very large number is extremely hard.](/images/journal/rsa-in-a-nutshell.png)

RSA's mathematics goes further than this, but this is the difficulty at the heart of its security.

**RSA doesn't rely on a problem being unsolvable. It relies on that problem being extraordinarily hard to solve with the methods we have.**

As computing power and mathematical methods improve, the limits of that difficulty can shift. That is why the recent debate matters.

## AI is changing the limits of mathematics

Rumors spread that RSA-2048 had been broken by AI. But no evidence emerged to back the claim.

Around the same time, Anthropic and OpenAI announced that their cryptography research with AI models had uncovered new mathematical weaknesses. That work did not mean RSA-2048 had been broken.

Still, it pointed to an important shift.

AI is no longer only applying existing mathematical methods. It is helping discover new approaches and probe the limits of the systems we consider secure.

And AI isn't the only source of this change.

Sufficiently powerful quantum computers also have the potential to solve the mathematical problem RSA relies on. Today, there is no quantum computer that can break RSA-2048 this way.

But reaching that kind of computing power in the future poses a serious risk to today's security systems.

Because in encryption, security isn't only about today.

## Data that is safe today could be opened tomorrow

Imagine an encrypted message is intercepted today.

The attacker can't read it. But instead of deleting it, they keep it.

Years later, when a new technology appears, they may be able to read the message they couldn't decrypt today.

This approach is called *Harvest Now, Decrypt Later.*

Collect it today. Decrypt it in the future.

It is a serious risk, especially for information that must stay secret for many years: health records, trade secrets and government communications.

An encryption method that is strong enough today may not provide the same protection ten years from now. So what matters isn't only protecting data today, but making sure it stays secret in the future too.

That is why the security world is preparing to move to new systems without waiting for the current ones to break.

## New locks are being prepared

In August 2024, the US National Institute of Standards and Technology (NIST) published its first three standards for post-quantum cryptography.

The goal is to move to methods that can stay secure even once sufficiently powerful quantum computers exist.

But developing a new encryption algorithm is far easier than changing the security infrastructure of the internet.

Banks, cloud services, public institutions and millions of pieces of software all need to prepare for this transition. A shift like this can take years.

And the new methods we build today may need to be re-evaluated in the future too.

That is why we need not only strong encryption, but systems that can replace it when needed.

## Security is about being ready to change

There is no verified evidence that RSA-2048 has been broken. But the debate is a reminder of an important truth about digital security.

A technology being secure today doesn't mean it will stay secure forever.

As AI speeds up the discovery of new mathematical methods, quantum computers have the potential to change the limits of computation.

Faced with these developments, it isn't enough to judge security only by the strength of today's algorithms. Being able to change the methods we use in time is part of security too.

Because the real question for the future of internet security may not be how strong today's locks are.

**It's whether, on the day those locks can be opened, we will have already changed them.**

*See you in a Thoughtful Future.*

### References

1. [Reuters (2026) — AI Encryption Scare Ebbs, but New Security Fears Emerge](https://www.reuters.com/legal/government/ai-encryption-scare-ebbs-new-security-fears-emerge-2026-11-30/)
2. [Anthropic & OpenAI (2026) — Joint Statement on Recent Advances in Cryptography](https://www.anthropic.com/news/joint-statement-cryptography)
3. [NIST (2024) — First Three Finalized Post-Quantum Encryption Standards](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards)
4. [NIST — What Is Post-Quantum Cryptography?](https://www.nist.gov/cybersecurity-and-privacy/what-post-quantum-cryptography)
