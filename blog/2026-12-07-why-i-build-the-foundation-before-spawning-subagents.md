---
slug: why-i-build-the-foundation-before-spawning-subagents
title: Why I Build the Foundation Before Spawning Subagents
date: 2026-12-07
authors: mistermunchkin
tags: [ai, ai-harnesses, engineering]
description: Why I have one AI coding agent settle shared decisions before another hands out parallel work, using a map editor’s Undo behaviour as an example.
---

When I started using AI coding agents, I thought a detailed plan was enough to get several of them working in parallel. Then I saw what happened when the first agent had to make a decision the plan didn’t cover. The others built on that decision because it was already in the code. By the time I spotted the assumption, fixing it meant redoing work across several tasks.

<!-- truncate -->

<figure style={{margin: '1.25rem 0'}}><svg viewBox="0 0 420 314" width="100%" role="img" aria-labelledby="shared-assumption-title shared-assumption-desc" style={{display: 'block', maxWidth: '28rem', margin: 'auto', fontFamily: 'system-ui, sans-serif'}}><title id="shared-assumption-title">How one unreviewed decision creates rework</title><desc id="shared-assumption-desc">A detailed plan leaves a gap. The first agent makes a decision, both parallel tasks depend on it, and correcting it later means rework.</desc><rect x="1" y="1" width="418" height="312" rx="12" fill="#f1f5f9" /><defs><marker id="shared-assumption-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#475569" /></marker></defs><g fill="none" stroke="#475569" strokeWidth="1.5" markerEnd="url(#shared-assumption-arrow)"><path d="M210 54 V69" /> <path d="M210 108 V123" /> <path d="M210 162 V176 H115 V191" /> <path d="M210 162 V176 H305 V191" /> <path d="M115 230 V244 H210 V259" /> <path d="M305 230 V244 H210 V259" /></g><rect x="116" y="16" width="188" height="38" rx="8" fill="#f8fafc" stroke="#94a3b8" /> <text x="210" y="40" textAnchor="middle" fontSize="15" fill="#0f172a">Detailed plan</text> <rect x="56" y="70" width="308" height="38" rx="8" fill="#f8fafc" stroke="#94a3b8" /> <text x="210" y="94" textAnchor="middle" fontSize="15" fill="#0f172a">First agent makes an unplanned decision</text> <rect x="57" y="124" width="306" height="38" rx="8" fill="#fee2e2" stroke="#b91c1c" /> <text x="210" y="148" textAnchor="middle" fontSize="15" fill="#0f172a">Both tasks depend on that decision</text> <rect x="44" y="192" width="142" height="38" rx="8" fill="#f8fafc" stroke="#94a3b8" /> <text x="115" y="216" textAnchor="middle" fontSize="15" fill="#0f172a">Agent A builds</text> <rect x="234" y="192" width="142" height="38" rx="8" fill="#f8fafc" stroke="#94a3b8" /> <text x="305" y="216" textAnchor="middle" fontSize="15" fill="#0f172a">Agent B builds</text> <rect x="63" y="260" width="294" height="38" rx="8" fill="#fee2e2" stroke="#b91c1c" /> <text x="210" y="284" textAnchor="middle" fontSize="15" fill="#0f172a">Late correction means rework</text></svg><figcaption style={{textAlign: 'center', marginTop: '0.5rem'}}>How one unreviewed decision creates rework</figcaption></figure>

## I settle shared decisions before starting parallel work

Now I ask one agent to build the foundation: the shared code and decisions that the rest of the work will depend on. I use Sol 6.1 for that step. It writes a handoff for a second lead agent, which divides up the remaining work and picks specialists from a list of roles I keep in a YAML file. That way, the agents working in parallel can start from the same decisions.

<figure style={{margin: '1.25rem 0'}}><svg viewBox="0 0 420 246" width="100%" role="img" aria-labelledby="foundation-handoff-title foundation-handoff-desc" style={{display: 'block', maxWidth: '28rem', margin: 'auto', fontFamily: 'system-ui, sans-serif'}}><title id="foundation-handoff-title">How I hand off the foundation before splitting work</title><desc id="foundation-handoff-desc">The first agent settles shared decisions and writes them down along with open questions. A second lead agent assigns independent tasks to specialists.</desc><rect x="1" y="1" width="418" height="244" rx="12" fill="#f1f5f9" /><defs><marker id="foundation-handoff-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#475569" /></marker></defs><g fill="none" stroke="#475569" strokeWidth="1.5" markerEnd="url(#foundation-handoff-arrow)"><path d="M210 54 V69" /> <path d="M210 108 V123" /> <path d="M210 162 V176 H115 V191" /> <path d="M210 162 V176 H305 V191" /></g><rect x="55" y="16" width="310" height="38" rx="8" fill="#f8fafc" stroke="#94a3b8" /> <text x="210" y="40" textAnchor="middle" fontSize="15" fill="#0f172a">First agent settles shared decisions</text> <rect x="35" y="70" width="350" height="38" rx="8" fill="#dbeafe" stroke="#1d4ed8" /> <text x="210" y="94" textAnchor="middle" fontSize="15" fill="#0f172a">Written handoff: decisions and open questions</text> <rect x="55" y="124" width="310" height="38" rx="8" fill="#f8fafc" stroke="#94a3b8" /> <text x="210" y="148" textAnchor="middle" fontSize="15" fill="#0f172a">Second lead agent assigns the work</text> <rect x="44" y="192" width="142" height="38" rx="8" fill="#f8fafc" stroke="#94a3b8" /> <text x="115" y="216" textAnchor="middle" fontSize="15" fill="#0f172a">Specialist A</text> <rect x="234" y="192" width="142" height="38" rx="8" fill="#f8fafc" stroke="#94a3b8" /> <text x="305" y="216" textAnchor="middle" fontSize="15" fill="#0f172a">Specialist B</text></svg><figcaption style={{textAlign: 'center', marginTop: '0.5rem'}}>How I hand off the foundation before splitting work</figcaption></figure>

## What should Undo do in a map editor

I was working on a web tool for drawing hiking routes. On the same map, you can draw a route line and drop a named pin for a campsite or water stop. If you delete that pin and press Undo, you’d expect the pin to come back. In the version I looked at, Undo only tracked changes to the route line. If you’d moved a point on the route earlier, Undo could move that point back and leave the pin deleted. The browser tests checked Undo on the route and checked that pins could be saved and exported. Neither check covered deleting a pin and then hitting Undo.

Before assigning the toolbar, keyboard shortcuts and tests to different agents, I’d settle what Undo is supposed to cover. If it applies to the whole editor, the handoff can give everyone the same check: delete a named pin, press Undo, and verify that its name, notes and position come back while the route stays put.

## The good the bad and the ugly

**The good:** Once everyone knows what Undo promises, one agent can work on the toolbar while another writes the browser test.

**The bad:** Starting with the foundation means some work waits. That’s wasted time if the tasks genuinely don’t depend on each other.

**The ugly:** The toolbar and its test can agree with each other and still disagree with the person who just deleted a pin.

## The question I ask before splitting the work

If this decision changes tomorrow, how many people or agents have to redo their work? If the answer is most of them, I settle it before handing out tasks and write it down for whoever takes over.
