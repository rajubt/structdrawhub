---
slug: footing-design-guide
title: "Isolated Footing Design: Complete Step-by-Step Procedure"
excerpt: "Learn to design isolated column footings using IS 456 with examples for both square and rectangular footings."
category: Foundation
date: "2026-06-02"
readTime: 11 min read
featured: false
tags:
  - Foundation
  - Footing
  - IS 456
  - Soil Pressure
---

## Isolated Footing Design

An isolated footing supports a single column. It spreads the column load to a larger area to keep the soil bearing pressure within safe limits.

## Design Steps

### Step 1: Area of Footing

A = 1.1 P / qsafe

For square footing: L = B = √A

### Step 2: Net Upward Pressure

qu = Pu / (L × B)  where Pu = 1.5 P (factored)

### Step 3: Depth of Footing

**From bending moment:** Find d using Mu = 0.138 × fck × b × d²

**From punching shear:**
τpunching ≤ ks × 0.25 √fck

### Step 4: Reinforcement

Ast = 0.5 × fck/fy × [1 - √(1 - 4.6Mu/(fck × B × d²))] × B × d

Minimum steel: 0.12% of bD

### Step 5: Development Length

Ld = 0.87 fy φ / (4 τbd) — available length must be ≥ required Ld.

## Worked Example

**Given:** P = 1000 kN, Column 400×400mm, SBC = 150 kN/m², M25, Fe500

- Footing size: **2.8 × 2.8m**
- Effective depth: **400mm** (governed by punching shear)
- Reinforcement: **16φ @ 120 c/c each way**
