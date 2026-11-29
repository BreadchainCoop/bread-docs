---
title: Stacks
description: "Onchain savings circles: group rules in a smart contract, automatic rotations, and no single person holding the pot."
year: "2024–present"
status: active
role: [Smart contracts, Design, Web and mobile app]
services: [stablecoins-community-finance, web3-app-design-frontend]
links:
  - { label: "Stacks app", url: "https://stacks.bread.coop" }
  - { label: "saving-circles repo", url: "https://github.com/BreadchainCoop/saving-circles" }
  - { label: "app-stacks repo", url: "https://github.com/BreadchainCoop/app-stacks" }
sidebar:
  order: 4
og:
  description: "Savings circles, onchain."
---

**In-house** · **Role:** contracts, design, web and mobile app · **Years:** 2024–present

## The problem

Savings circles (ROSCAs) depend on one trusted person holding the pot, and they break down when members live in different countries.

## What we built

Stacks writes the group's rules into a smart contract: escrow nobody can tamper with, automatic rotations and deposits in BREAD. It's live on Gnosis, Celo (reachable from MiniPay) and Polygon, and there's a NEAR port. Rotations run on our [keepers](/portfolio/keepers/).

Full product docs: [Stacks](/tools/stacks/).
