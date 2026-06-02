---
slug: column-design-rcc
title: "RCC Column Design: Axial Load and Biaxial Bending"
excerpt: "Detailed guide on designing reinforced concrete columns for axial load with uniaxial and biaxial bending as per IS 456."
category: RCC Design
date: "2026-05-28"
readTime: 10 min read
featured: false
tags:
  - RCC
  - Columns
  - IS 456
  - Biaxial Bending
---

## Column Design Basics

Columns are compression members that carry axial loads, often with bending moments. Design follows IS 456:2000 Clause 39.

## Classification of Columns

**By geometry:**
- Short column: lex/D ≤ 12 and ley/b ≤ 12
- Slender (long) column: exceeds above limits

**By loading:**
- Axially loaded
- Uniaxial eccentric
- Biaxial eccentric

## Minimum Eccentricity

emin = L/500 + D/30 ≥ 20mm

## Design of Short Axially Loaded Column

Pu = 0.4 fck Ac + 0.67 fy Asc

**Limits on steel:**
- Minimum: 0.8% of Ag
- Maximum: 4% of Ag (6% at laps)

## Lateral Ties

**Pitch** (whichever is least):
- Least lateral dimension
- 16 × dia of main bar
- 300mm

## Biaxial Bending Design

Use Bresler's interaction formula:
(Mux/Mux1)^αn + (Muy/Muy1)^αn ≤ 1.0

where αn depends on Pu/Puz (1.0 to 2.0).
