---
title: Chronicle
summary: A meeting recorder that turns conversations into a reviewed, searchable knowledge base, and hands routine tasks to agents.
year: 2026 - now
status: In progress
stack: [TypeScript, LLMs, Vector search, Discord]
featured: false
order: 6
progress:
  - goal: Record, transcribe and summarise meetings
    status: Complete
  - goal: Split records into typed fragments (tasks, decisions)
    status: V1 complete
    notes: Uses predefined categories. Working towards arbitrary ones.
  - goal: File fragments into an organised knowledge base
    status: V1 complete
    notes: Raw signal and summaries, plus a graph store of fragments.
  - goal: Query directly
    status: Complete
  - goal: Inject context where it is needed
    status: In progress
    notes: A small supervisor classifier, fine-tuned with LoRA, that fetches compressed context from a vector store.
  - goal: Dispatch grunt work to agents
    status: V1 complete
    notes: Only a coding agent so far.
---

A tool my friends and I use to record meetings. It produces transcripts, summaries and action items, and triages tasks.

Everything is filed into a knowledge base that can be queried directly, or paired with a small, cheap model that injects only the relevant context into a coding agent's context window. The team gets one shared memory of decisions without bloating every agent session.

Nothing is filed without review. Model output lands in an inbox to be edited, approved or rejected, recording needs an explicit consent notice, and Markdown stays the source of truth.
