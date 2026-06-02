---
slug: steel-design-fundamentals
title: "Steel Structure Design: IS 800 Limit State Method Fundamentals"
excerpt: "Understanding steel structural design using IS 800:2007, covering tension members, compression members, and connections."
category: Steel Design
date: "2026-05-30"
readTime: 10 min read
featured: true
tags:
  - Steel
  - IS 800
  - LSM
  - Connections
---

## Steel Design per IS 800:2007

IS 800:2007 adopted the Limit State Method for steel design.

## Material Properties

Standard structural steel grades (IS 2062):

| Grade | fy (N/mm²) | fu (N/mm²) |
|-------|-----------|-----------|
| E250 | 250 | 410 |
| E350 | 350 | 490 |
| E450 | 450 | 570 |

Partial safety factors: γm0 = 1.10 (yielding), γm1 = 1.25 (fracture)

## Tension Member Design

- Tdg = Ag × fy / γm0 (gross section yielding)
- Tdn = 0.9 × Anet × fu / γm1 (net section fracture)
- T ≤ min(Tdg, Tdn)

## Compression Member (Column)

Design compressive strength: Pd = Ae × fcd

Buckling curves (IS 800 Table 7):
- Curve a: α = 0.21
- Curve b: α = 0.34
- Curve c: α = 0.49
- Curve d: α = 0.76

## Beam Design

Section classification (IS 800 Table 2): Class 1 (Plastic), Class 2 (Compact), Class 3 (Semi-compact), Class 4 (Slender).

Lateral Torsional Buckling must be checked: Md = βb × Zp × fbd

## Bolted Connections

- Shear capacity: Vnsb = fu × Anb / √3
- Bearing capacity: Vdpb = 2.5 × kb × d × t × fu

## Weld Design

Design strength: fwd = fu / (√3 × γmw) where γmw = 1.25

> **IS 800 Key point:** Connections should not be the weak link — design for ductility in seismic zones.
