---
title: Gas Killer
description: "An AVS that runs heavy Ethereum computation offchain and settles it onchain with one aggregate-signature write, for up to 99% gas savings."
client: "In-house, grant-funded (EigenLayer, Gitcoin GG24)"
year: "2025–2026"
status: completed
role: [Protocol design, Smart contracts, Node software]
services: [smart-contract-development]
links:
  - { label: "gaskiller.xyz", url: "https://gaskiller.xyz" }
  - { label: "gas-killer-solidity repo", url: "https://github.com/BreadchainCoop/gas-killer-solidity" }
  - { label: "gas-killer-node repo", url: "https://github.com/BreadchainCoop/gas-killer-node" }
sidebar:
  order: 5
og:
  description: "Up to 99% gas savings."
---

**In-house, grant-funded** (EigenLayer grant, Gitcoin GG24) · **Role:** protocol design, Solidity contracts, Rust node · **Years:** 2025–2026

## The problem

Complex Ethereum transactions cost too much gas to run onchain.

## What we built

Gas Killer is an AVS (actively validated service). Operators simulate a transaction offchain and settle the result with a single state write verified by a BLS aggregate signature. The live demos run on Sepolia:

- Up to 99% gas savings
- A Game of Life transaction that needs 16.6M gas natively settles for under 1% of that

**Stack:** Solidity, Rust, BLS signature aggregation, EigenLayer shared security.
