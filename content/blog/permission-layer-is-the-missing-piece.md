---
title: The permission layer is the missing piece for autonomous agents
slug: permission-layer-is-the-missing-piece
date: 2026-07-15
dateDisplay: July 2026
summary: Agents got good at reading. They still can't be trusted to act. The thing standing between a clever demo and an agent you'd actually hand the keys to isn't a bigger model. It's a boundary you can trust.
tags: [ai agents, agent safety, infrastructure]
---

An AI agent can read every page on the internet, summarize your inbox, and reason its way through a codebase it has never seen. Ask that same agent to send one email on your behalf, and you hesitate. You should.

That hesitation is the whole problem. And it is not going away because the model gets smarter.

## Reading is reversible. Writing is not.

The reason we let agents read but not act comes down to one asymmetry: reading is reversible, writing is not. If an agent reads the wrong document, nothing happens. If it sends the wrong wire, drops the wrong table, or emails the wrong customer, you cannot take it back. Nearly everything useful an agent could do for a business is on the write side of that line.

So the interesting question was never "is the model capable enough." It is "what is this thing allowed to do, and who decided that."

## Both defaults are bad

Most teams today pick one of two defaults, and both of them waste the agent.

The first is approve-everything. A human sits in the loop and signs off on each action. It is safe, and it is also pointless. You have hired a very expensive autocomplete, because the point of autonomy is gone the moment a person has to watch every step.

The second is let-it-rip. You hand the agent its tools and trust the prompt to hold. This works beautifully in a demo and terrifies anyone who has run one in production, because you are one confident hallucination away from a side effect you cannot undo.

## I built a company factory to see what breaks

At a hackathon, my cofounder Mateo and I built AutoFoundry, a system where agents start companies on their own. They look for demand, spin up a venture, fund the ones that show traction, and kill the ones that don't. It is a fun toy and a useful stress test, because the moment agents can actually act, spend money, create things, shut things down, the question stops being whether the model is smart enough and becomes what it is permitted to do.

That question has no home in the current stack. The model doesn't own it. The agent framework doesn't own it. The tool being called doesn't own it. It falls through the cracks, and the cracks are exactly where the expensive mistakes happen.

## The bottleneck moved

For a few years the binding constraint on agents was capability. The model wasn't good enough, so we made it bigger. For the actions businesses actually care about, that constraint is mostly gone. The new one is trust. Not whether the agent can do something, but whether I can let it.

You do not fix a trust problem by making the model smarter. A smarter model that is still allowed to do anything is a more capable liability. You fix it by making the boundary of allowed actions precise, fast, and enforceable. That boundary is the permission layer, and almost nobody is building it as a first-class thing.

## What a permission layer actually is

A permission layer sits between what the agent intends to do and the thing actually happening. Not a log you read afterward. A checkpoint the action has to clear first. The difference between a firewall and an audit trail is that only one of them can still say no.

When I built Relynt, the write-action firewall I've been working on, a few properties turned out to be non-negotiable.

**It intercepts writes before execution.** Catching a bad action after it fired is incident response, not safety. The decision has to land before the side effect.

**It returns one of three answers, not two.** Allow and block are obvious. The one that makes partial autonomy actually work is escalate: when an action is ambiguous or high-stakes, pause it, hand a human just enough context to decide in a few seconds (for us, a Slack approval), then let the agent carry on. The agent runs free inside a safe envelope and only stops at the edges. That is the behavior you want. Not a babysitter, not a loose cannon, but something that knows where its own edges are.

**The policy is declarative and sits apart from the agent.** The person who owns the risk writes the rules, in a form they can read and change, separate from whoever wrote the agent's code. "Refunds under fifty dollars are fine, over that ask a human, never touch payroll" should be a policy you can state plainly, not a branch buried in a prompt.

**It has to be invisible.** An agent loop that stalls for a human-noticeable beat on every tool call is dead on arrival. Relynt returns its allow, block, or escalate decision in under 40 milliseconds. Safety that is slow doesn't get adopted. It gets ripped out.

**Every decision is logged with its reason.** When someone asks why the agent did that, or more often why it didn't, you need an answer that isn't a shrug. My time at Morgan Stanley beat this into me: if you cannot trace why a system made a decision, you don't really operate it.

## This is IAM for agents

We have seen this shape before. We did not scale the internet by trusting every service to behave. We built identity and access management, network policy, and firewalls, and then we let things talk to each other because the boundaries were explicit and enforced. Agents need the same thing, with one twist: the unit of control is no longer a user or a service, it is a single action, judged in real time, with a human reachable when it counts.

Whoever builds that layer well ends up holding the thing that actually lets a business hand an agent the keys. The models will keep improving and, honestly, keep converging. The frameworks will commoditize. The durable question is the one from the hackathon: what is this thing allowed to do, and can I prove it.

## The part we still have to build

This is why I keep landing in the same place across everything I build, whether that is Relynt or the agent-safety work on Audrey. The next wave of genuinely useful agents won't be unlocked by a bigger model. It'll be unlocked by a boundary you can trust.

The intelligence is here. The permission layer is the part we still have to build.
