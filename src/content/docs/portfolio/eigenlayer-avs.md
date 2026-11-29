---
title: EigenLayer AVS infrastructure
description: "Solidity and Rust building blocks for AVSs: signature-verification SDKs, BLS libraries and restaking toolkits."
year: "2024–2025"
status: completed
role: [Smart contracts, Rust middleware]
services: [smart-contract-development]
links:
  - { label: "avs-ecdsa-sol-sdk", url: "https://github.com/BreadchainCoop/avs-ecdsa-sol-sdk" }
  - { label: "bls12381-sol", url: "https://github.com/BreadchainCoop/bls12381-sol" }
  - { label: "commonware-restaking", url: "https://github.com/BreadchainCoop/commonware-restaking" }
sidebar:
  order: 6
og:
  description: "Building blocks for AVSs."
---

**Role:** Solidity contracts and Rust middleware · **Years:** 2024–2025

## The problem

Teams building AVSs (actively validated services) on EigenLayer need reliable building blocks for operator signatures and restaking.

## What we built

We contributed EigenLayer and Solidity expertise to a client's meta-AVS product, and released open-source tooling along the way:

- **avs-ecdsa-sol-sdk:** a Solidity SDK for verifying and querying AVS operator signatures
- **bls12381-sol:** a BLS12-381 Solidity library
- **commonware-restaking:** a Rust toolkit for building EigenLayer AVS applications, with companion contracts

:::draft
Confirm whether the client can be named, and which repos belong to the engagement and which to in-house R&D.
:::
