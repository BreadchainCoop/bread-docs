---
title: Sigstack
description: "A private Signal bot for voice transcription and group translation, hosted in a trusted execution environment (TEE)."
year: "2026–present"
status: active
role: [Design, Build, TEE hosting]
services: [messaging-bots-ai-assistants]
links:
  - { label: "sigstack-bot repo", url: "https://github.com/BreadchainCoop/sigstack-bot" }
  - { label: "sigstack-near repo", url: "https://github.com/BreadchainCoop/sigstack-near" }
sidebar:
  order: 10
og:
  description: "Private AI inside Signal."
---

**In-house** · **Role:** design, build, TEE hosting · **Years:** 2026–present

## The problem

Communities organise on Signal because it's private. Most AI tools would mean giving that privacy up.

## What we built

You add one bot to a Signal group, and it provides:

- voice-message transcription
- in-chat translation
- language threads and bilingual threads

It runs inside a trusted execution environment (TEE), so the bot's operators can't read messages, and anyone can verify that from the chat. A NEAR hackathon build extends that verifiability from the message to the GPU, with records on NEAR.
