---
title: Etherform
description: "Reusable GitHub Actions workflows for Foundry smart contracts: tests, coverage, static analysis, upgrade-safety checks and testnet deploys."
year: "2025–present"
status: active
role: [CI/CD]
services: [smart-contract-development]
links:
  - { label: "etherform repo", url: "https://github.com/BreadchainCoop/etherform" }
  - { label: "subgraphform repo", url: "https://github.com/BreadchainCoop/subgraphform" }
sidebar:
  order: 14
og:
  description: "Safe-by-default Solidity CI."
---

**In-house** · **Role:** CI/CD · **Years:** 2025–present

## The problem

Contract teams hand-roll deployment pipelines, and storage-layout changes can brick a live upgrade without any test failing.

## What we built

Etherform makes Solidity CI safe by default. A project adds one workflow file, and every PR is then checked for:

- build, tests and formatting
- coverage thresholds
- Slither and Halmos analysis
- OpenZeppelin upgrade-safety validation
- testnet deployment with Blockscout verification

Bread's own contract repos use it. Subgraphform does the same for The Graph subgraphs.
