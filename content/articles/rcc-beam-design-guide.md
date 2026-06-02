---
slug: rcc-beam-design-guide
title: "RCC Beam Design: Step-by-Step Guide with IS 456"
excerpt: "Learn how to design reinforced concrete beams using the Limit State Method as per IS 456:2000, with worked examples."
category: RCC Design
date: "2026-05-25"
readTime: 12 min read
featured: true
tags:
  - RCC
  - Beams
  - IS 456
  - Reinforcement
---

## RCC Beam Design Overview

A reinforced concrete beam is designed to resist bending moments and shear forces. The design follows IS 456:2000 using the Limit State Method.

## Step 1: Determine Effective Span

For simply supported beams, leff = Clear span + d or c/c distance between supports (whichever is less).

## Step 2: Load Calculation

Total factored load: Wu = 1.5 × (DL + LL)

## Step 3: Bending Moment & Shear Force

- Maximum BM: Mu = Wu × L² / 8
- Maximum SF: Vu = Wu × L / 2

## Step 4: Preliminary Section

Depth from span-to-depth ratio (IS 456 Cl. 23.2.1):
- Simply supported: L/d ≤ 20
- Continuous: L/d ≤ 26
- Cantilever: L/d ≤ 7

## Step 5: Tension Steel (Ast)

For singly reinforced beam:

Ast = 0.5 × fck/fy × [1 - √(1 - 4.6Mu/(fck×b×d²))] × b × d

**Minimum Ast:** 0.85 × b × d / fy

## Step 6: Shear Design

Nominal shear stress: τv = Vu / (b × d)

If τv > τc, provide stirrups. Spacing: Sv = 0.87 × fy × Asv × d / Vus

Maximum stirrup spacing: 0.75d or 300mm (whichever is less).

## Worked Example

**Given:** Span = 6m, LL = 20 kN/m, M25 concrete, Fe500 steel

- Wu = 36.19 kN/m
- Mu = 163 kN·m
- Provide: 3-20φ bars → Ast = 942 mm²
- Shear: 8φ @ 300mm c/c stirrups

> **Remember:** Always check detailing against IS 13920 for seismic zones III, IV, and V.
