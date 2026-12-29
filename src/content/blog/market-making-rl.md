---
title: "Reinforcement Learning for Market Making"
description: "When does a learned market maker beat the best known formula, and when does it not?"
pubDate: "Mar 01 2026"
updatedDate: "Dec 29, 2026"
heroImage: "/img/market-making.webp"
badge: "PREPRINT"
---

A market maker offers to buy and sell the same asset all the time. It earns the gap between the two prices, but it takes a risk whenever it holds too much of the asset. There is a well-known formula for the best prices, and it works when its model of the market is right.

Many papers report that reinforcement learning beats such formulas. It is hard to know why, because the formula may simply have been a weak opponent. I wanted a cleaner test.

## The idea

I built a simulated market where the best possible strategy can be computed exactly with dynamic programming. Then I broke one assumption of the model at a time and compared three things: the formula, the learned strategy (PPO and SAC), and the true optimum.

## What I found

- **When the model is correct,** PPO matches the best strategy but never beats it.
- **When the model is wrong in a way that changes the best strategy,** such as a hidden price signal or a badly estimated fill rate, PPO captures about 92% of the possible gain.
- **When the possible gain is very small,** as with delays or price jumps, PPO gives no improvement, because its own error is larger than the gain.

So the useful question is not whether RL beats the formula. It is whether there is anything left to gain.

## Limits

The simulated traders do not react to the order book, and a strategy is only as good as the market it was trained in.

The preprint is on [SSRN](https://ssrn.com/abstract=7765341), and the code is on [GitHub](https://github.com/avinash-chauhan-oss/RL-for-Market-Making).
