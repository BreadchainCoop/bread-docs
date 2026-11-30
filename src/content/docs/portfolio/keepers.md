---
title: keepers
description: "Automation that calls maintenance functions on Bread contracts when they come due: yield distribution and savings-circle rotations."
year: "2026–present"
status: active
role: [Automation]
services: [software-smart-contracts, advisory-education-support]
links:
  - { label: "keepers repo", url: "https://github.com/BreadchainCoop/keepers" }
sidebar:
  order: 15
og:
  description: "Contract upkeep that never stalls."
---

**In-house** · **Role:** automation · **Years:** 2026–present

## The problem

Contracts with scheduled jobs stall when nobody calls them.

## What we built

A small container that polls Bread's contracts and calls their maintenance functions when they're due:

- the monthly [Solidarity Fund](/portfolio/solidarity-fund/) yield distribution on Gnosis
- [Stacks](/portfolio/stacks/) savings-circle rotations on Gnosis, Celo and Polygon

It retries safely, alerts when funds run low or a cycle is overdue, and treats "someone else called it first" as success.
