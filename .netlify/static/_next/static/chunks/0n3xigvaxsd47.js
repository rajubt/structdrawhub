(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,31487,31190,e=>{"use strict";let t=[{slug:"introduction-to-structural-design",title:"Introduction to Structural Design: Principles and Concepts",excerpt:"A comprehensive overview of the fundamental principles governing structural design, from load analysis to material selection.",category:"Fundamentals",date:"2026-05-20",readTime:"8 min read",featured:!0,tags:["Fundamentals","Loads","Materials"],content:`
## What is Structural Design?

Structural design is the methodical investigation of the stability, strength, and rigidity of structures. The basic objective is to produce a structure capable of resisting all applied loads without failure during its intended life.

A structural engineer must ensure that:
- The structure is **safe** — it won't collapse under design loads
- The structure is **serviceable** — deflections and vibrations stay within acceptable limits
- The structure is **durable** — it performs well over its design life
- The structure is **economical** — materials and construction costs are optimized

## Types of Structural Loads

Understanding loads is the first step in structural design. Loads are broadly classified as:

### Dead Loads (DL)
Dead loads are permanent, static forces from the weight of the structure itself and any permanently attached components:
- Self-weight of beams, columns, slabs
- Weight of finishes (tiles, screed, plaster)
- Weight of permanent partitions
- Weight of mechanical and electrical installations

**Typical values:**
- Reinforced concrete: 25 kN/m\xb3
- Structural steel: 78.5 kN/m\xb3
- Brick masonry: 20 kN/m\xb3
- Floor finishes: 1.0 – 1.5 kN/m\xb2

### Live Loads (LL)
Live loads are variable forces that change with usage:
- Occupancy loads (people, furniture, equipment)
- Storage loads
- Roof live loads

**IS 875 Part 2 typical values:**
- Residential floors: 2.0 kN/m\xb2
- Office floors: 2.5 – 4.0 kN/m\xb2
- Assembly areas: 3.0 – 5.0 kN/m\xb2
- Storage areas: 5.0 – 7.5 kN/m\xb2

### Wind Loads
Wind exerts both pressure and suction on structures. Per IS 875 Part 3, design wind speed depends on:
- Basic wind speed Vb (from wind map)
- Risk coefficient k1
- Terrain factor k2
- Topography factor k3

### Seismic Loads
In earthquake-prone regions, seismic forces must be considered. IS 1893 provides the methodology:
- Zone factor Z
- Importance factor I
- Response reduction factor R
- Spectral acceleration Sa/g

## Load Combinations

Structural elements must be designed for the most critical combination of loads. As per IS 456 and IS 800:

**For Limit State Design (RCC):**
- 1.5 (DL + LL)
- 1.2 (DL + LL + WL/EL)
- 1.5 (DL + WL/EL)
- 0.9 DL + 1.5 WL/EL

## Structural Analysis Methods

### Linear Elastic Analysis
The most common method, assuming materials behave elastically. Used for most routine structures.

### Plastic Analysis
Considers redistribution of forces after yielding. Used for steel structures and allows more economical designs.

### Non-Linear Analysis
Accounts for large deformations and material non-linearity. Required for complex or critical structures.

## Material Selection

The choice of structural material depends on:
- **Span requirements** — steel for long spans
- **Load intensity** — RCC for heavy loads
- **Environment** — corrosion resistance needs
- **Economics** — material cost vs. construction time
- **Aesthetics** — exposed structure requirements

> **Key Principle:** Good structural design is not just about making things strong enough — it's about understanding the flow of forces and creating efficient load paths.

## Design Philosophies

### Working Stress Method (WSM)
Traditional method where stresses under working loads must not exceed permissible stresses. Simple but conservative.

### Limit State Method (LSM)
Modern approach that checks:
- **Ultimate Limit State (ULS):** Structure won't collapse
- **Serviceability Limit State (SLS):** Structure remains functional

LSM is now preferred as it gives a more rational and economical design.

## Conclusion

Structural design combines physics, mathematics, and engineering judgment. A thorough understanding of loads, structural behavior, and material properties forms the foundation. In subsequent articles, we will explore RCC design, steel design, and detailed drawing requirements.
    `},{slug:"rcc-beam-design-guide",title:"RCC Beam Design: Step-by-Step Guide with IS 456",excerpt:"Learn how to design reinforced concrete beams using the Limit State Method as per IS 456:2000, with worked examples.",category:"RCC Design",date:"2026-05-25",readTime:"12 min read",featured:!0,tags:["RCC","Beams","IS 456","Reinforcement"],content:`
## RCC Beam Design Overview

A reinforced concrete beam is designed to resist bending moments and shear forces. The design follows IS 456:2000 using the Limit State Method.

## Design Parameters

Before starting, establish:
- **Span (L):** Clear span + effective depth
- **Loading:** Dead load + Live load
- **Material grades:** Concrete (M20, M25, M30) and Steel (Fe415, Fe500)
- **Cover requirements:** Nominal cover as per exposure condition

## Step 1: Determine Effective Span

For simply supported beams:
\`\`\`
leff = Clear span + d (effective depth)
     or
leff = c/c distance between supports
(whichever is less)
\`\`\`

## Step 2: Load Calculation

**Dead load on beam:**
- Self-weight = b \xd7 D \xd7 25 kN/m (for RC)
- Slab load = ws \xd7 tributary width
- Wall load = wall thickness \xd7 wall height \xd7 20 kN/m\xb3

**Total factored load:**
Wu = 1.5 \xd7 (DL + LL)

## Step 3: Bending Moment & Shear Force

For simply supported beam:
- Maximum BM: Mu = Wu \xd7 L\xb2 / 8
- Maximum SF: Vu = Wu \xd7 L / 2

## Step 4: Preliminary Section

**Depth from span-to-depth ratio (IS 456 Cl. 23.2.1):**
- Simply supported: L/d ≤ 20 (basic ratio)
- Continuous: L/d ≤ 26
- Cantilever: L/d ≤ 7

Modify for:
- Steel percentage > 0.3%: multiply by (0.3/pt)^0.5... up to 1.2
- Compression steel: multiply by √(1 + 0.5pc/(3+pc))

**Recommended b/D ratio:** 0.3 to 0.5

## Step 5: Check for Singly or Doubly Reinforced

Calculate limiting moment:
\`\`\`
Mu,lim = 0.36 \xd7 fck \xd7 b \xd7 xu,max \xd7 (d - 0.42 xu,max)
\`\`\`

Where xu,max/d:
- Fe415: 0.479
- Fe500: 0.456
- Fe550: 0.445

If Mu < Mu,lim → **Singly reinforced beam**
If Mu > Mu,lim → **Doubly reinforced beam** (add compression steel)

## Step 6: Tension Steel (Ast)

For singly reinforced:
\`\`\`
Ast = 0.5 \xd7 fck/fy \xd7 [1 - √(1 - 4.6Mu/(fck\xd7b\xd7d\xb2))] \xd7 b \xd7 d
\`\`\`

**Minimum Ast (IS 456 Cl. 26.5.1.1):**
\`\`\`
Ast,min = 0.85 \xd7 b \xd7 d / fy
\`\`\`

**Maximum Ast:**
\`\`\`
Ast,max = 0.04 \xd7 b \xd7 D
\`\`\`

## Step 7: Shear Design

**Nominal shear stress:**
\`\`\`
τv = Vu / (b \xd7 d)
\`\`\`

**Permissible shear stress τc** from IS 456 Table 19 (depends on pt and fck)

If τv > τc: Design shear reinforcement

**Stirrup spacing:**
\`\`\`
Sv = 0.87 \xd7 fy \xd7 Asv \xd7 d / (Vus)
\`\`\`
where Vus = Vu - τc \xd7 b \xd7 d

**Minimum stirrup spacing (IS 456 Cl. 26.5.1.6):**
\`\`\`
Sv ≤ 0.75d or 300mm (whichever is less) for vertical stirrups
\`\`\`

## Step 8: Check Deflection

Already done in Step 4 via span/depth ratio check.

## Step 9: Check for Cracking

Bar spacing should satisfy IS 456 Cl. 26.3.2:
- Clear distance between bars ≤ 3d or 300mm

## Worked Example

**Problem:** Design a simply supported RCC beam for a span of 6m carrying a superimposed load of 20 kN/m. Use M25 concrete and Fe500 steel.

**Solution:**

Given:
- L = 6m, w = 20 kN/m (LL)
- fck = 25 N/mm\xb2, fy = 500 N/mm\xb2

**Self-weight assumption:** 0.3 \xd7 0.55 \xd7 25 = 4.125 kN/m

**Total factored load:** Wu = 1.5 \xd7 (4.125 + 20) = 36.19 kN/m

**BM:** Mu = 36.19 \xd7 6\xb2 / 8 = **163 kN\xb7m**

**SF:** Vu = 36.19 \xd7 6/2 = **109 kN**

**Depth:** Assume b = 300mm, d ≈ L/12 = 500mm, D = 550mm

**Mu,lim** = 0.36 \xd7 25 \xd7 300 \xd7 (0.456 \xd7 500) \xd7 (500 - 0.42 \xd7 0.456 \xd7 500)
= 0.36 \xd7 25 \xd7 300 \xd7 228 \xd7 404 = **247 kN\xb7m > 163 kN\xb7m ✓** → Singly reinforced

**Ast** = 0.5 \xd7 (25/500) \xd7 [1 - √(1 - 4.6 \xd7 163\xd710⁶/(25 \xd7 300 \xd7 500\xb2))] \xd7 300 \xd7 500
= **820 mm\xb2**

**Provide:** 3-20φ bars → Ast = 942 mm\xb2 ✓

**Shear:**
- τv = 109\xd710\xb3 / (300\xd7500) = 0.727 N/mm\xb2
- pt = 942/(300\xd7500) \xd7 100 = 0.628%
- τc = 0.54 N/mm\xb2 (from IS 456 Table 19 for M25, pt=0.628%)
- Vus = (0.727 - 0.54) \xd7 300 \xd7 500 = 28.05 kN

Using 8φ 2-legged stirrups (Asv = 100.5 mm\xb2):
- Sv = 0.87 \xd7 500 \xd7 100.5 \xd7 500 / (28050) = **780mm**
- Maximum: 0.75 \xd7 500 = 375mm → **Provide 8φ @ 300mm c/c**

> **Remember:** Always check your detailing against IS 13920 for seismic zones III, IV, and V.
    `},{slug:"column-design-rcc",title:"RCC Column Design: Axial Load and Biaxial Bending",excerpt:"Detailed guide on designing reinforced concrete columns for axial load with uniaxial and biaxial bending as per IS 456.",category:"RCC Design",date:"2026-05-28",readTime:"10 min read",featured:!1,tags:["RCC","Columns","IS 456","Biaxial Bending"],content:`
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

## Minimum Eccentricity (IS 456 Cl. 25.4)

emin = L/500 + D/30 ≥ 20mm

where L = unsupported length, D = lateral dimension

## Design of Short Axially Loaded Column

Pu = 0.4 fck Ac + 0.67 fy Asc

where Ac = gross area - steel area

Rearranging for steel area:
Asc = (Pu - 0.4 fck Ag) / (0.67 fy - 0.4 fck)

**Limits on steel:**
- Minimum: 0.8% of Ag (or 0.4% if not in seismic zone)
- Maximum: 4% of Ag (6% at laps)

## Lateral Ties / Stirrups

**Diameter** (IS 456 Cl. 26.5.3.2):
- ≥ 6mm
- ≥ 1/4 \xd7 diameter of main bar

**Pitch** (whichever is least):
- Least lateral dimension
- 16 \xd7 dia of main bar
- 300mm

## Biaxial Bending Design

Use Bresler's interaction formula:
\`\`\`
(Mux/Mux1)^αn + (Muy/Muy1)^αn ≤ 1.0
\`\`\`

where αn depends on Pu/Puz:
- Pu/Puz ≤ 0.2 → αn = 1.0
- Pu/Puz = 0.8 → αn = 2.0
- Interpolate in between

Puz = 0.45 fck Ac + 0.75 fy Asc

This interaction check must be satisfied in addition to uniaxial design.
    `},{slug:"structural-drawing-basics",title:"Structural Drawing Basics: Reading and Interpreting Construction Drawings",excerpt:"A complete guide to understanding structural drawings — plans, sections, elevations, and reinforcement details.",category:"Drawings",date:"2026-06-01",readTime:"9 min read",featured:!0,tags:["Drawings","AutoCAD","Detailing","Reinforcement"],content:`
## Understanding Structural Drawings

Structural drawings are the communication link between the structural engineer and the contractor. They must be clear, accurate, and complete.

## Types of Structural Drawings

### 1. Foundation Plans
Show layout and dimensions of all foundation elements:
- Isolated footings
- Combined footings
- Raft/mat foundations
- Pile caps and pile layout

Key information:
- Footing sizes and depths
- Column grid lines
- Reinforcement details
- Soil bearing capacity note

### 2. Column Layout Plans
Floor-by-floor showing:
- Column positions on grid
- Column sizes and shapes
- Column schedule reference

### 3. Beam Layout Plans / Framing Plans
- Beam grid with designations (B1, B2...)
- Beam sizes
- Slab thickness and type
- Loading notes

### 4. Slab Plans
- Slab thickness zones
- Reinforcement layout (top and bottom)
- Opening locations
- Staircase openings

### 5. Sections and Elevations
- Shear wall elevations with reinforcement
- Staircase sections
- Typical section through building

### 6. Reinforcement Details
- Bar bending schedules
- Standard hooks and laps
- Column-beam junction details

## Drawing Conventions

### Grid Lines
Numbered (1,2,3...) in one direction, lettered (A,B,C...) in the other. All structural elements referenced to grid intersections.

### Scales
- Foundation plan: 1:100 or 1:200
- Reinforcement details: 1:20 or 1:25
- Typical details: 1:5 or 1:10

### Line Types
- **Continuous thick:** Visible outlines of structural elements
- **Dashed:** Hidden lines, elements below
- **Chain-dot:** Center lines, grid lines
- **Thin continuous:** Dimension lines, leader lines

### Symbols
- ⊕ or \xd7 : Column location
- ⌀ or φ : Diameter of bar
- c/c : Center to center spacing
- BM : Bending moment
- SF : Shear force
- EL : Elevation level

## Bar Designation System

Bars are designated as: **Number \xd7 Diameter**
- 3-20φ = 3 bars of 20mm diameter
- T12@150 = 12mm dia bars at 150mm spacing (Top)
- B16@200 = 16mm dia bars at 200mm spacing (Bottom)

## Reading Beam Reinforcement

A typical beam detail shows:
1. **Section view** with overall dimensions
2. **Top bars** (hogging reinforcement)
3. **Bottom bars** (sagging reinforcement)
4. **Stirrups** with spacing zones
5. **Cover blocks** location

Spacing of stirrups usually:
- Dense at supports (shear zone): e.g., 8φ @ 100mm for L/4
- Moderate at midspan: e.g., 8φ @ 200mm for L/2

## Reading Column Details

Column schedule format:
| Column | Size | Longitudinal | Ties |
|--------|------|-------------|------|
| C1 | 300\xd7450 | 8-20φ | 8φ@150 |
| C2 | 300\xd7300 | 4-16φ + 4-12φ | 8φ@200 |

## Bar Bending Schedule (BBS)

BBS lists every bar with:
- Bar mark
- Diameter
- Shape code
- Cutting length
- Total quantity
- Total weight

Standard hook lengths:
- Standard 90\xb0 hook: 8d + 12d = 20d (for mild steel)
- Standard 135\xb0 hook: 10d
- For Fe415/Fe500: 12d anchorage

## Common Drawing Mistakes to Avoid

1. **Incorrect cover** — always check exposure conditions (IS 456 Table 16)
2. **Insufficient lap length** — minimum 45d for tension, 24d for compression
3. **Missing cranking details** — bars must be cranked at column offsets
4. **No construction joint notes** — specify where joints are allowed
5. **Unclear dimension strings** — every dimension must be independently verifiable

> **Pro Tip:** Always read structural drawings alongside the soil investigation report, architectural drawings, and specifications for complete understanding.

## AutoCAD Tips for Structural Drafting

- Use dedicated layers for each element type
- Keep a standard layer file (LWT file)
- Use blocks for standard details
- Always dimension from the same reference point
- Use proper line weights: 0.5mm for main outlines, 0.25mm for detail lines

## IS Codes for Drawing Standards

- **IS 962:** Code of practice for architectural and building drawings
- **SP 34:** Handbook on concrete reinforcement and detailing
- **IS 456:** Relevant clauses on bar spacing, cover, etc.
    `},{slug:"footing-design-guide",title:"Isolated Footing Design: Complete Step-by-Step Procedure",excerpt:"Learn to design isolated column footings using IS 456 with examples for both square and rectangular footings.",category:"Foundation",date:"2026-06-02",readTime:"11 min read",featured:!1,tags:["Foundation","Footing","IS 456","Soil Pressure"],content:`
## Isolated Footing Design

An isolated footing supports a single column. It spreads the column load to a larger area to keep the soil bearing pressure within safe limits.

## Design Steps

### Step 1: Area of Footing

Safe bearing capacity from soil investigation report: qsafe

Area required = (P + self-weight of footing) / qsafe

Assume self-weight = 10% of column load initially.

A = 1.1 P / qsafe

For square footing: L = B = √A

### Step 2: Net Upward Pressure

qu = Pu / (L \xd7 B)

where Pu = factored column load = 1.5 P

Check: qu ≤ 1.5 \xd7 qsafe (≤ factored bearing capacity)

### Step 3: Depth of Footing

**From bending moment:**
Critical section for BM = at face of column

BM per unit width:
Mu = qu \xd7 B/2 \xd7 (L - lc)/2 \xd7 (L - lc)/4
   = qu \xd7 (L - lc)\xb2 / 8

where lc = column length in plan direction

Find d from: Mu = 0.138 \xd7 fck \xd7 b \xd7 d\xb2

**From shear (one-way / beam shear):**
Critical section: at distance d from face

Vu = qu \xd7 B \xd7 [(L - lc)/2 - d]
τv = Vu / (B \xd7 d) ≤ τc

**From punching shear (two-way):**
Critical perimeter = at d/2 from all column faces
= 2(lc + bc + 2d) for rectangular column

Punching shear stress:
τpunching = Pu - qu \xd7 (lc+d)(bc+d) / [perimeter \xd7 d]
≤ ks \xd7 0.25 √fck

where ks = 0.5 + βc ≤ 1.0 (βc = short/long side ratio)

### Step 4: Reinforcement

Ast = 0.5 \xd7 fck/fy \xd7 [1 - √(1 - 4.6Mu/(fck \xd7 B \xd7 d\xb2))] \xd7 B \xd7 d

Distribute uniformly for square footing.
For rectangular footing, central band gets more steel.

**Minimum steel:** 0.12% of bD (for Fe415, slabs/footings)

### Step 5: Development Length

Ld = 0.87 fy φ / (4 τbd)

For Fe500 in M25: Ld ≈ 56φ

Available Ld = (L - lc)/2 - cover ≥ required Ld

If insufficient, provide 90\xb0 hooks.

## Worked Example

**Given:**
- Column load P = 1000 kN (working load)
- Column size: 400 \xd7 400 mm
- SBC = 150 kN/m\xb2
- M25 concrete, Fe500 steel

**Area:**
A = 1.1 \xd7 1000 / 150 = 7.33 m\xb2
B = L = √7.33 = 2.71 → Provide **2.8 \xd7 2.8m**

**Net upward pressure:**
Pu = 1.5 \xd7 1000 = 1500 kN
qu = 1500 / (2.8 \xd7 2.8) = **191.3 kN/m\xb2**

**BM at column face:**
Mu = 191.3 \xd7 2.8 \xd7 (2.8-0.4)\xb2/8 = **383.5 kN\xb7m**

**Effective depth from BM:**
d = √(383.5\xd710⁶ / (0.138 \xd7 25 \xd7 2800)) = **199mm**

**Check punching:** (critical at d/2 = 100mm from face)
Perimeter = 4 \xd7 (400 + 200) = 2400mm
Area inside = 600 \xd7 600 = 360000 mm\xb2
Vpunch = 1500 - 191.3\xd70.36 = 1431 kN
τpunch = 1431\xd710\xb3/(2400\xd7200) = **2.98 N/mm\xb2**
Allowable = 0.25√25 = 1.25 N/mm\xb2 ← **NOT OK!**

Increase d: try d = 400mm
Perimeter = 4 \xd7 (400+400) = 3200mm
τpunch = (1500-191.3\xd70.64)\xd710\xb3/(3200\xd7400) = **1.08 N/mm\xb2 < 1.25 ✓**

**Final depth:** D = 400 + 50 (cover) + 10 (half bar) = **460mm → Use 500mm**

**Reinforcement:**
Mu = 191.3 \xd7 2.8 \xd7 (2.8-0.4)\xb2/8 = 383.5 kN\xb7m (recalculate with new d=440)
Ast = use formula → **2200 mm\xb2**
16φ @ 120 c/c (Ast = 2234 mm\xb2) → **Provide 16φ @ 120 c/c each way**
    `},{slug:"steel-design-fundamentals",title:"Steel Structure Design: IS 800 Limit State Method Fundamentals",excerpt:"Understanding steel structural design using IS 800:2007, covering tension members, compression members, and connections.",category:"Steel Design",date:"2026-05-30",readTime:"10 min read",featured:!0,tags:["Steel","IS 800","LSM","Connections"],content:`
## Steel Design per IS 800:2007

IS 800:2007 adopted the Limit State Method for steel design, moving away from the older Working Stress Method of IS 800:1984.

## Material Properties

Standard structural steel grades (IS 2062):
| Grade | fy (N/mm\xb2) | fu (N/mm\xb2) |
|-------|-----------|-----------|
| E165 | 165 | 290 |
| E250 | 250 | 410 |
| E350 | 350 | 490 |
| E450 | 450 | 570 |

For IS 800 design:
- γm0 = 1.10 (partial safety factor for yielding)
- γm1 = 1.25 (partial safety factor for fracture)

## Tension Member Design

**Design strength:**
Tdg = Ag \xd7 fy / γm0 (gross section yielding)
Tdn = 0.9 \xd7 Anet \xd7 fu / γm1 (net section fracture)

T ≤ min(Tdg, Tdn)

**Net area with staggered holes:**
Anet = Ag - n \xd7 dh \xd7 t + Σ(s\xb2 \xd7 t)/(4g)

where s = stagger, g = gauge, dh = hole diameter = bolt hole + 2mm

## Compression Member (Column)

**Design compressive strength:**
Pd = Ae \xd7 fcd

where fcd = χ \xd7 fy/γm0

**χ** = 1/[φ + √(φ\xb2 - λ\xb2)] ≤ 1.0
φ = 0.5[1 + α(λ - 0.2) + λ\xb2]
λ = √(fy/fcc) = non-dimensional slenderness
fcc = π\xb2E/(KL/r)\xb2

**Buckling curves** (IS 800 Table 7):
- Curve a: α = 0.21 (welded sections about strong axis)
- Curve b: α = 0.34 (rolled H, strong axis)
- Curve c: α = 0.49 (rolled H, weak axis)
- Curve d: α = 0.76 (thick flanges)

## Beam Design

**Section classification** (IS 800 Table 2):
- Class 1 (Plastic): Can form plastic hinge
- Class 2 (Compact): Can reach Mp but limited rotation
- Class 3 (Semi-compact): Can reach My
- Class 4 (Slender): Local buckling before yield

**Lateral Torsional Buckling:**
Md = βb \xd7 Zp \xd7 fbd

fbd depends on:
- λLT = √(βb Zp fy / Mcr)
- Mcr = critical moment = function of section properties and Leff

## Bolted Connections

**Bolt in shear (bearing type):**
Vnsb = fu \xd7 Anb / (√3) [shear capacity]
Vdpb = 2.5 \xd7 kb \xd7 d \xd7 t \xd7 fu [bearing capacity]

kb = min(e/3d0, p/3d0 - 0.25, fub/fu, 1.0)

**High Strength Friction Grip (HSFG) bolts:**
Vnsf = μf \xd7 ne \xd7 Kh \xd7 Fo \xd7 Anb

## Weld Design

**Design strength of weld:**
fwd = fu / (√3 \xd7 γmw)

where γmw = 1.25

**Effective throat:** t = 0.7 \xd7 s (for fillet weld, s = weld size)

**Weld capacity:** q = t \xd7 fwd (per unit length)

> **IS 800 Key point:** Always check that the connection is ductile enough to allow redistribution — connections should not be the weak link in a seismic zone.
    `}];e.s(["articles",0,t,"categories",0,["All","Fundamentals","RCC Design","Steel Design","Foundation","Drawings","Seismic Design"],"galleryItems",0,[{id:"g1",title:"Typical RCC Building Frame",category:"RCC Structures",description:"Structural framing plan and sections for a typical 5-story reinforced concrete residential building",imageUrl:"https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",tags:["RCC","Framing","Residential"]},{id:"g2",title:"Steel Truss Roof System",category:"Steel Structures",description:"Industrial warehouse with long-span steel roof trusses spanning 24m",imageUrl:"https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",tags:["Steel","Truss","Industrial"]},{id:"g3",title:"Isolated Column Footing Detail",category:"Foundation",description:"Detailed reinforcement drawing for an isolated pad footing with column starter bars",imageUrl:"https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?w=800&q=80",tags:["Foundation","Footing","Detailing"]},{id:"g4",title:"Shear Wall Elevation",category:"RCC Structures",description:"Reinforced concrete shear wall with boundary elements as per IS 13920",imageUrl:"https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",tags:["Shear Wall","Seismic","IS 13920"]},{id:"g5",title:"Steel Connection Detail",category:"Steel Structures",description:"Beam-column bolted moment connection with end plate and stiffeners",imageUrl:"https://images.unsplash.com/photo-1565043666747-69f6646db940?w=800&q=80",tags:["Steel","Connection","Bolts"]},{id:"g6",title:"Pre-stressed Concrete Bridge Deck",category:"Bridges",description:"Cross-section of a post-tensioned concrete bridge deck with tendon profile",imageUrl:"https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80",tags:["PSC","Bridge","Post-tension"]},{id:"g7",title:"Raft Foundation Layout",category:"Foundation",description:"Raft foundation with thickened bands under columns for a 10-story building",imageUrl:"https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80",tags:["Foundation","Raft","High-rise"]},{id:"g8",title:"Staircase Structural Detail",category:"RCC Structures",description:"Dog-legged staircase with waist slab design and landing reinforcement",imageUrl:"https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&q=80",tags:["Staircase","Slab","Detailing"]}],"resources",0,[{id:"r1",title:"IS 456:2000 — Plain and Reinforced Concrete Code",description:"The primary Indian Standard code for design of plain and reinforced concrete structures.",type:"PDF",size:"8.2 MB",category:"IS Codes",downloadUrl:"#"},{id:"r2",title:"IS 800:2007 — General Construction in Steel",description:"Indian Standard code for design of steel structures using Limit State Method.",type:"PDF",size:"6.5 MB",category:"IS Codes",downloadUrl:"#"},{id:"r3",title:"SP 34 — Handbook on Concrete Reinforcement and Detailing",description:"Comprehensive handbook on concrete reinforcement detailing with illustrations.",type:"PDF",size:"12.1 MB",category:"Handbooks",downloadUrl:"#"},{id:"r4",title:"RCC Beam Design Spreadsheet (Excel)",description:"Excel spreadsheet for quick RCC beam design as per IS 456, with automatic BM diagram.",type:"Excel",size:"450 KB",category:"Spreadsheets",downloadUrl:"#"},{id:"r5",title:"Isolated Footing Design Calculator",description:"Step-by-step design calculator for isolated pad footings with result summary.",type:"Excel",size:"320 KB",category:"Spreadsheets",downloadUrl:"#"},{id:"r6",title:"Standard Structural Drawing Template (AutoCAD)",description:"AutoCAD template with standard layers, title block, and border setup for structural drawings.",type:"DWG",size:"180 KB",category:"Templates",downloadUrl:"#"},{id:"r7",title:"Bar Bending Schedule Template",description:"Excel template for generating bar bending schedules with automatic weight calculation.",type:"Excel",size:"280 KB",category:"Spreadsheets",downloadUrl:"#"},{id:"r8",title:"IS 875 Part 1, 2, 3 — Code of Practice for Design Loads",description:"Dead loads, live loads, and wind loads code for buildings and structures.",type:"PDF",size:"15.3 MB",category:"IS Codes",downloadUrl:"#"}],"videos",0,[{id:"v1",title:"RCC Beam Design from Scratch — Full Worked Example",description:"Watch a complete beam design calculation following IS 456:2000, from loading to detailing.",youtubeId:"dQw4w9WgXcQ",duration:"45:30",category:"RCC Design",date:"2026-05-15"},{id:"v2",title:"AutoCAD for Structural Engineers — Drawing Setup",description:"Learn to set up AutoCAD layers, title blocks, and drawing standards for structural drawings.",youtubeId:"dQw4w9WgXcQ",duration:"32:15",category:"Drawings",date:"2026-05-10"},{id:"v3",title:"Column Design with Biaxial Bending — IS 456",description:"Step-by-step column design using Bresler's interaction equation and design charts.",youtubeId:"dQw4w9WgXcQ",duration:"38:00",category:"RCC Design",date:"2026-05-20"},{id:"v4",title:"Reading Structural Drawings — Beginner Guide",description:"How to read and interpret structural drawings including plans, sections, and reinforcement details.",youtubeId:"dQw4w9WgXcQ",duration:"28:45",category:"Drawings",date:"2026-05-25"},{id:"v5",title:"Steel Beam Design as per IS 800:2007",description:"Lateral torsional buckling, section classification, and beam design worked example.",youtubeId:"dQw4w9WgXcQ",duration:"52:10",category:"Steel Design",date:"2026-05-28"},{id:"v6",title:"Foundation Design — Isolated Footing Complete Tutorial",description:"Design an isolated footing for a given column load: area, depth, reinforcement, and detailing.",youtubeId:"dQw4w9WgXcQ",duration:"41:20",category:"Foundation",date:"2026-06-01"}]],31487);var i=e.i(43476);let r={banner:{label:"728×90 Leaderboard Ad",h:"h-24"},leaderboard:{label:"970×90 Billboard Ad",h:"h-24"},rectangle:{label:"300×250 Medium Rectangle Ad",h:"h-64"},sidebar:{label:"160×600 Wide Skyscraper Ad",h:"h-96"}};e.s(["default",0,function({size:e="banner"}){let{label:t,h:a}=r[e];return(0,i.jsx)("div",{className:`w-full ${a} bg-gray-100 border border-dashed border-gray-300 flex items-center justify-center rounded-lg my-4`,"aria-label":"Advertisement",children:(0,i.jsx)("span",{className:"text-xs text-gray-400 font-medium",children:t})})}],31190)},88143,(e,t,i)=>{"use strict";function r({widthInt:e,heightInt:t,blurWidth:i,blurHeight:a,blurDataURL:n,objectFit:s}){let o=i?40*i:e,l=a?40*a:t,d=o&&l?`viewBox='0 0 ${o} ${l}'`:"";return`%3Csvg xmlns='http://www.w3.org/2000/svg' ${d}%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='${d?"none":"contain"===s?"xMidYMid":"cover"===s?"xMidYMid slice":"none"}' style='filter: url(%23b);' href='${n}'/%3E%3C/svg%3E`}Object.defineProperty(i,"__esModule",{value:!0}),Object.defineProperty(i,"getImageBlurSvg",{enumerable:!0,get:function(){return r}})},87690,(e,t,i)=>{"use strict";Object.defineProperty(i,"__esModule",{value:!0});var r={VALID_LOADERS:function(){return n},imageConfigDefault:function(){return s}};for(var a in r)Object.defineProperty(i,a,{enumerable:!0,get:r[a]});let n=["default","imgix","cloudinary","akamai","custom"],s={deviceSizes:[640,750,828,1080,1200,1920,2048,3840],imageSizes:[32,48,64,96,128,256,384],path:"/_next/image",loader:"default",loaderFile:"",domains:[],disableStaticImages:!1,minimumCacheTTL:14400,formats:["image/webp"],maximumDiskCacheSize:void 0,maximumRedirects:3,maximumResponseBody:5e7,dangerouslyAllowLocalIP:!1,dangerouslyAllowSVG:!1,contentSecurityPolicy:"script-src 'none'; frame-src 'none'; sandbox;",contentDispositionType:"attachment",localPatterns:void 0,remotePatterns:[],qualities:[75],unoptimized:!1,customCacheHandler:!1}},8927,(e,t,i)=>{"use strict";Object.defineProperty(i,"__esModule",{value:!0}),Object.defineProperty(i,"getImgProps",{enumerable:!0,get:function(){return d}}),e.r(33525);let r=e.r(43369),a=e.r(88143),n=e.r(87690),s=["-moz-initial","fill","none","scale-down",void 0];function o(e){return void 0!==e.default}function l(e){return void 0===e?e:"number"==typeof e?Number.isFinite(e)?e:NaN:"string"==typeof e&&/^[0-9]+$/.test(e)?parseInt(e,10):NaN}function d({src:e,sizes:t,unoptimized:i=!1,priority:c=!1,preload:u=!1,loading:m,className:g,quality:f,width:p,height:h,fill:b=!1,style:x,overrideSrc:y,onLoad:S,onLoadingComplete:w,placeholder:v="empty",blurDataURL:C,fetchPriority:D,decoding:k="async",layout:P,objectFit:I,objectPosition:L,lazyBoundary:M,lazyRoot:A,...R},j){var B;let N,_,F,{imgConf:T,showAltText:E,blurComplete:O,defaultLoader:z}=j,U=T||n.imageConfigDefault;if("allSizes"in U)N=U;else{let e=[...U.deviceSizes,...U.imageSizes].sort((e,t)=>e-t),t=U.deviceSizes.sort((e,t)=>e-t),i=U.qualities?.sort((e,t)=>e-t);N={...U,allSizes:e,deviceSizes:t,qualities:i}}if(void 0===z)throw Object.defineProperty(Error("images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config"),"__NEXT_ERROR_CODE",{value:"E163",enumerable:!1,configurable:!0});let q=R.loader||z;delete R.loader,delete R.srcSet;let W="__next_img_default"in q;if(W){if("custom"===N.loader)throw Object.defineProperty(Error(`Image with src "${e}" is missing "loader" prop.
Read more: https://nextjs.org/docs/messages/next-image-missing-loader`),"__NEXT_ERROR_CODE",{value:"E252",enumerable:!1,configurable:!0})}else{let e=q;q=t=>{let{config:i,...r}=t;return e(r)}}if(P){"fill"===P&&(b=!0);let e={intrinsic:{maxWidth:"100%",height:"auto"},responsive:{width:"100%",height:"auto"}}[P];e&&(x={...x,...e});let i={responsive:"100vw",fill:"100vw"}[P];i&&!t&&(t=i)}let $="",V=l(p),G=l(h);if((B=e)&&"object"==typeof B&&(o(B)||void 0!==B.src)){let t=o(e)?e.default:e;if(!t.src)throw Object.defineProperty(Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received ${JSON.stringify(t)}`),"__NEXT_ERROR_CODE",{value:"E460",enumerable:!1,configurable:!0});if(!t.height||!t.width)throw Object.defineProperty(Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received ${JSON.stringify(t)}`),"__NEXT_ERROR_CODE",{value:"E48",enumerable:!1,configurable:!0});if(_=t.blurWidth,F=t.blurHeight,C=C||t.blurDataURL,$=t.src,!b)if(V||G){if(V&&!G){let e=V/t.width;G=Math.round(t.height*e)}else if(!V&&G){let e=G/t.height;V=Math.round(t.width*e)}}else V=t.width,G=t.height}let H=!c&&!u&&("lazy"===m||void 0===m);(!(e="string"==typeof e?e:$)||e.startsWith("data:")||e.startsWith("blob:"))&&(i=!0,H=!1),N.unoptimized&&(i=!0),W&&!N.dangerouslyAllowSVG&&e.split("?",1)[0].endsWith(".svg")&&(i=!0);let Q=l(f),K=Object.assign(b?{position:"absolute",height:"100%",width:"100%",left:0,top:0,right:0,bottom:0,objectFit:I,objectPosition:L}:{},E?{}:{color:"transparent"},x),X=O||"empty"===v?null:"blur"===v?`url("data:image/svg+xml;charset=utf-8,${(0,a.getImageBlurSvg)({widthInt:V,heightInt:G,blurWidth:_,blurHeight:F,blurDataURL:C||"",objectFit:K.objectFit})}")`:`url("${v}")`,Z=s.includes(K.objectFit)?"fill"===K.objectFit?"100% 100%":"cover":K.objectFit,J=X?{backgroundSize:Z,backgroundPosition:K.objectPosition||"50% 50%",backgroundRepeat:"no-repeat",backgroundImage:X}:{},Y=function({config:e,src:t,unoptimized:i,width:a,quality:n,sizes:s,loader:o}){if(i){if(t.startsWith("/")&&!t.startsWith("//")){let e=(0,r.getDeploymentId)();if(e){let i=t.indexOf("?");if(-1!==i){let r=new URLSearchParams(t.slice(i+1));r.get("dpl")||(r.append("dpl",e),t=t.slice(0,i)+"?"+r.toString())}else t+=`?dpl=${e}`}}return{src:t,srcSet:void 0,sizes:void 0}}let{widths:l,kind:d}=function({deviceSizes:e,allSizes:t},i,r){if(r){let i=/(^|\s)(1?\d?\d)vw/g,a=[];for(let e;e=i.exec(r);)a.push(parseInt(e[2]));if(a.length){let i=.01*Math.min(...a);return{widths:t.filter(t=>t>=e[0]*i),kind:"w"}}return{widths:t,kind:"w"}}return"number"!=typeof i?{widths:e,kind:"w"}:{widths:[...new Set([i,2*i].map(e=>t.find(t=>t>=e)||t[t.length-1]))],kind:"x"}}(e,a,s),c=l.length-1;return{sizes:s||"w"!==d?s:"100vw",srcSet:l.map((i,r)=>`${o({config:e,src:t,quality:n,width:i})} ${"w"===d?i:r+1}${d}`).join(", "),src:o({config:e,src:t,quality:n,width:l[c]})}}({config:N,src:e,unoptimized:i,width:V,quality:Q,sizes:t,loader:q}),ee=H?"lazy":m;return{props:{...R,loading:ee,fetchPriority:D,width:V,height:G,decoding:k,className:g,style:{...K,...J},sizes:Y.sizes,srcSet:Y.srcSet,src:y||Y.src},meta:{unoptimized:i,preload:u||c,placeholder:v,fill:b}}}},98879,(e,t,i)=>{"use strict";Object.defineProperty(i,"__esModule",{value:!0}),Object.defineProperty(i,"default",{enumerable:!0,get:function(){return o}});let r=e.r(71645),a="u"<typeof window,n=a?()=>{}:r.useLayoutEffect,s=a?()=>{}:r.useEffect;function o(e){let{headManager:t,reduceComponentsToState:i}=e;function o(){if(t&&t.mountedInstances){let e=r.Children.toArray(Array.from(t.mountedInstances).filter(Boolean));t.updateHead(i(e))}}return a&&(t?.mountedInstances?.add(e.children),o()),n(()=>(t?.mountedInstances?.add(e.children),()=>{t?.mountedInstances?.delete(e.children)})),n(()=>(t&&(t._pendingUpdate=o),()=>{t&&(t._pendingUpdate=o)})),s(()=>(t&&t._pendingUpdate&&(t._pendingUpdate(),t._pendingUpdate=null),()=>{t&&t._pendingUpdate&&(t._pendingUpdate(),t._pendingUpdate=null)})),null}},25633,(e,t,i)=>{"use strict";Object.defineProperty(i,"__esModule",{value:!0});var r={default:function(){return p},defaultHead:function(){return u}};for(var a in r)Object.defineProperty(i,a,{enumerable:!0,get:r[a]});let n=e.r(55682),s=e.r(90809),o=e.r(43476),l=s._(e.r(71645)),d=n._(e.r(98879)),c=e.r(42732);function u(){return[(0,o.jsx)("meta",{charSet:"utf-8"},"charset"),(0,o.jsx)("meta",{name:"viewport",content:"width=device-width"},"viewport")]}function m(e,t){return"string"==typeof t||"number"==typeof t?e:t.type===l.default.Fragment?e.concat(l.default.Children.toArray(t.props.children).reduce((e,t)=>"string"==typeof t||"number"==typeof t?e:e.concat(t),[])):e.concat(t)}e.r(33525);let g=["name","httpEquiv","charSet","itemProp"];function f(e){let t,i,r,a;return e.reduce(m,[]).reverse().concat(u().reverse()).filter((t=new Set,i=new Set,r=new Set,a={},e=>{let n=!0,s=!1;if(e.key&&"number"!=typeof e.key&&e.key.indexOf("$")>0){s=!0;let i=e.key.slice(e.key.indexOf("$")+1);t.has(i)?n=!1:t.add(i)}switch(e.type){case"title":case"base":i.has(e.type)?n=!1:i.add(e.type);break;case"meta":for(let t=0,i=g.length;t<i;t++){let i=g[t];if(e.props.hasOwnProperty(i))if("charSet"===i)r.has(i)?n=!1:r.add(i);else{let t=e.props[i],r=a[i]||new Set;("name"!==i||!s)&&r.has(t)?n=!1:(r.add(t),a[i]=r)}}}return n})).reverse().map((e,t)=>{let i=e.key||t;return l.default.cloneElement(e,{key:i})})}let p=function({children:e}){let t=(0,l.useContext)(c.HeadManagerContext);return(0,o.jsx)(d.default,{reduceComponentsToState:f,headManager:t,children:e})};("function"==typeof i.default||"object"==typeof i.default&&null!==i.default)&&void 0===i.default.__esModule&&(Object.defineProperty(i.default,"__esModule",{value:!0}),Object.assign(i.default,i),t.exports=i.default)},18556,(e,t,i)=>{"use strict";Object.defineProperty(i,"__esModule",{value:!0}),Object.defineProperty(i,"ImageConfigContext",{enumerable:!0,get:function(){return n}});let r=e.r(55682)._(e.r(71645)),a=e.r(87690),n=r.default.createContext(a.imageConfigDefault)},65856,(e,t,i)=>{"use strict";Object.defineProperty(i,"__esModule",{value:!0}),Object.defineProperty(i,"RouterContext",{enumerable:!0,get:function(){return r}});let r=e.r(55682)._(e.r(71645)).default.createContext(null)},70965,(e,t,i)=>{"use strict";function r(e,t){let i=e||75;return t?.qualities?.length?t.qualities.reduce((e,t)=>Math.abs(t-i)<Math.abs(e-i)?t:e,t.qualities[0]):i}Object.defineProperty(i,"__esModule",{value:!0}),Object.defineProperty(i,"findClosestQuality",{enumerable:!0,get:function(){return r}})},1948,(e,t,i)=>{"use strict";Object.defineProperty(i,"__esModule",{value:!0}),Object.defineProperty(i,"default",{enumerable:!0,get:function(){return s}});let r=e.r(70965),a=e.r(43369);function n({config:e,src:t,width:i,quality:s}){let o=(0,a.getDeploymentId)();if(t.startsWith("/")&&!t.startsWith("//")){let e=t.indexOf("?");if(-1!==e){let i=new URLSearchParams(t.slice(e+1)),r=i.get("dpl");if(r){o=r,i.delete("dpl");let a=i.toString();t=t.slice(0,e)+(a?"?"+a:"")}}}if(t.startsWith("/")&&t.includes("?")&&e.localPatterns?.length===1&&"**"===e.localPatterns[0].pathname&&""===e.localPatterns[0].search)throw Object.defineProperty(Error(`Image with src "${t}" is using a query string which is not configured in images.localPatterns.
Read more: https://nextjs.org/docs/messages/next-image-unconfigured-localpatterns`),"__NEXT_ERROR_CODE",{value:"E871",enumerable:!1,configurable:!0});let l=(0,r.findClosestQuality)(s,e);return`${e.path}?url=${encodeURIComponent(t)}&w=${i}&q=${l}${t.startsWith("/")&&o?`&dpl=${o}`:""}`}n.__next_img_default=!0;let s=n},5500,(e,t,i)=>{"use strict";Object.defineProperty(i,"__esModule",{value:!0}),Object.defineProperty(i,"Image",{enumerable:!0,get:function(){return S}});let r=e.r(55682),a=e.r(90809),n=e.r(43476),s=a._(e.r(71645)),o=r._(e.r(74080)),l=r._(e.r(25633)),d=e.r(8927),c=e.r(87690),u=e.r(18556);e.r(33525);let m=e.r(65856),g=r._(e.r(1948)),f=e.r(18581),p={deviceSizes:[640,750,828,1080,1200,1920,2048,3840],imageSizes:[32,48,64,96,128,256,384],qualities:[75],path:"/_next/image",loader:"default",dangerouslyAllowSVG:!1,unoptimized:!0};function h(e,t,i,r,a,n,s){let o=e?.src;e&&e["data-loaded-src"]!==o&&(e["data-loaded-src"]=o,("decode"in e?e.decode():Promise.resolve()).catch(()=>{}).then(()=>{if(e.parentElement&&e.isConnected){if("empty"!==t&&a(!0),i?.current){let t=new Event("load");Object.defineProperty(t,"target",{writable:!1,value:e});let r=!1,a=!1;i.current({...t,nativeEvent:t,currentTarget:e,target:e,isDefaultPrevented:()=>r,isPropagationStopped:()=>a,persist:()=>{},preventDefault:()=>{r=!0,t.preventDefault()},stopPropagation:()=>{a=!0,t.stopPropagation()}})}r?.current&&r.current(e)}}))}function b(e){return s.use?{fetchPriority:e}:{fetchpriority:e}}"u"<typeof window&&(globalThis.__NEXT_IMAGE_IMPORTED=!0);let x=(0,s.forwardRef)(({src:e,srcSet:t,sizes:i,height:r,width:a,decoding:o,className:l,style:d,fetchPriority:c,placeholder:u,loading:m,unoptimized:g,fill:p,onLoadRef:x,onLoadingCompleteRef:y,setBlurComplete:S,setShowAltText:w,sizesInput:v,onLoad:C,onError:D,...k},P)=>{let I=(0,s.useCallback)(e=>{e&&(D&&(e.src=e.src),e.complete&&h(e,u,x,y,S,g,v))},[e,u,x,y,S,D,g,v]),L=(0,f.useMergedRef)(P,I);return(0,n.jsx)("img",{...k,...b(c),loading:m,width:a,height:r,decoding:o,"data-nimg":p?"fill":"1",className:l,style:d,sizes:i,srcSet:t,src:e,ref:L,onLoad:e=>{h(e.currentTarget,u,x,y,S,g,v)},onError:e=>{w(!0),"empty"!==u&&S(!0),D&&D(e)}})});function y({isAppRouter:e,imgAttributes:t}){let i={as:"image",imageSrcSet:t.srcSet,imageSizes:t.sizes,crossOrigin:t.crossOrigin,referrerPolicy:t.referrerPolicy,...b(t.fetchPriority)};return e&&o.default.preload?(o.default.preload(t.src,i),null):(0,n.jsx)(l.default,{children:(0,n.jsx)("link",{rel:"preload",href:t.srcSet?void 0:t.src,...i},"__nimg-"+t.src+t.srcSet+t.sizes)})}let S=(0,s.forwardRef)((e,t)=>{let i=(0,s.useContext)(m.RouterContext),r=(0,s.useContext)(u.ImageConfigContext),a=(0,s.useMemo)(()=>{let e=p||r||c.imageConfigDefault,t=[...e.deviceSizes,...e.imageSizes].sort((e,t)=>e-t),i=e.deviceSizes.sort((e,t)=>e-t),a=e.qualities?.sort((e,t)=>e-t);return{...e,allSizes:t,deviceSizes:i,qualities:a,localPatterns:"u"<typeof window?r?.localPatterns:e.localPatterns}},[r]),{onLoad:o,onLoadingComplete:l}=e,f=(0,s.useRef)(o);(0,s.useEffect)(()=>{f.current=o},[o]);let h=(0,s.useRef)(l);(0,s.useEffect)(()=>{h.current=l},[l]);let[b,S]=(0,s.useState)(!1),[w,v]=(0,s.useState)(!1),{props:C,meta:D}=(0,d.getImgProps)(e,{defaultLoader:g.default,imgConf:a,blurComplete:b,showAltText:w});return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(x,{...C,unoptimized:D.unoptimized,placeholder:D.placeholder,fill:D.fill,onLoadRef:f,onLoadingCompleteRef:h,setBlurComplete:S,setShowAltText:v,sizesInput:e.sizes,ref:t}),D.preload?(0,n.jsx)(y,{isAppRouter:!i,imgAttributes:C}):null]})});("function"==typeof i.default||"object"==typeof i.default&&null!==i.default)&&void 0===i.default.__esModule&&(Object.defineProperty(i.default,"__esModule",{value:!0}),Object.assign(i.default,i),t.exports=i.default)},94909,(e,t,i)=>{"use strict";Object.defineProperty(i,"__esModule",{value:!0});var r={default:function(){return c},getImageProps:function(){return d}};for(var a in r)Object.defineProperty(i,a,{enumerable:!0,get:r[a]});let n=e.r(55682),s=e.r(8927),o=e.r(5500),l=n._(e.r(1948));function d(e){let{props:t}=(0,s.getImgProps)(e,{defaultLoader:l.default,imgConf:{deviceSizes:[640,750,828,1080,1200,1920,2048,3840],imageSizes:[32,48,64,96,128,256,384],qualities:[75],path:"/_next/image",loader:"default",dangerouslyAllowSVG:!1,unoptimized:!0}});for(let[e,i]of Object.entries(t))void 0===i&&delete t[e];return{props:t}}let c=o.Image},57688,(e,t,i)=>{t.exports=e.r(94909)},67271,e=>{"use strict";var t=e.i(43476),i=e.i(71645),r=e.i(31487),a=e.i(31190),n=e.i(57688);let s=["All","RCC Structures","Steel Structures","Foundation","Bridges"];e.s(["default",0,function(){let[e,o]=(0,i.useState)("All"),[l,d]=(0,i.useState)(null),c="All"===e?r.galleryItems:r.galleryItems.filter(t=>t.category===e),u=r.galleryItems.find(e=>e.id===l);return(0,t.jsxs)("div",{className:"max-w-7xl mx-auto px-4 py-10",children:[(0,t.jsxs)("div",{className:"mb-8",children:[(0,t.jsx)("h1",{className:"text-3xl font-extrabold text-[#1e3a5f] mb-2",children:"Structural Drawing Gallery"}),(0,t.jsx)("p",{className:"text-gray-600",children:"Browse structural drawings, details, and construction images across different structure types."})]}),(0,t.jsx)(a.default,{size:"banner"}),(0,t.jsx)("div",{className:"flex flex-wrap gap-2 my-6",children:s.map(i=>(0,t.jsx)("button",{onClick:()=>o(i),className:`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${e===i?"bg-[#1e3a5f] text-white":"bg-white text-gray-600 border border-gray-200 hover:border-[#1e3a5f]"}`,children:i},i))}),(0,t.jsx)("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5",children:c.map(e=>(0,t.jsxs)("div",{className:"bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer group",onClick:()=>d(e.id),children:[(0,t.jsxs)("div",{className:"relative h-48 overflow-hidden",children:[(0,t.jsx)(n.default,{src:e.imageUrl,alt:e.title,fill:!0,className:"object-cover group-hover:scale-105 transition-transform duration-300",sizes:"(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"}),(0,t.jsx)("div",{className:"absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"}),(0,t.jsx)("span",{className:"absolute bottom-2 left-2 text-xs text-white bg-black/50 px-2 py-0.5 rounded-full",children:e.category})]}),(0,t.jsxs)("div",{className:"p-4",children:[(0,t.jsx)("h3",{className:"font-bold text-[#1e3a5f] text-sm mb-1 line-clamp-2",children:e.title}),(0,t.jsx)("p",{className:"text-xs text-gray-500 line-clamp-2",children:e.description}),(0,t.jsx)("div",{className:"flex flex-wrap gap-1 mt-2",children:e.tags.slice(0,2).map(e=>(0,t.jsx)("span",{className:"text-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded",children:e},e))})]})]},e.id))}),(0,t.jsx)("div",{className:"mt-8",children:(0,t.jsx)(a.default,{size:"banner"})}),u&&(0,t.jsx)("div",{className:"fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4",onClick:()=>d(null),children:(0,t.jsxs)("div",{className:"bg-white rounded-2xl max-w-3xl w-full overflow-hidden",onClick:e=>e.stopPropagation(),children:[(0,t.jsx)("div",{className:"relative h-80",children:(0,t.jsx)(n.default,{src:u.imageUrl,alt:u.title,fill:!0,className:"object-cover"})}),(0,t.jsxs)("div",{className:"p-6",children:[(0,t.jsx)("span",{className:"text-xs font-semibold text-[#e67e22] bg-orange-50 px-2 py-0.5 rounded-full",children:u.category}),(0,t.jsx)("h2",{className:"text-xl font-bold text-[#1e3a5f] mt-2 mb-2",children:u.title}),(0,t.jsx)("p",{className:"text-gray-600 text-sm leading-relaxed",children:u.description}),(0,t.jsx)("div",{className:"flex flex-wrap gap-2 mt-3",children:u.tags.map(e=>(0,t.jsx)("span",{className:"text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full",children:e},e))}),(0,t.jsx)("button",{onClick:()=>d(null),className:"mt-4 px-4 py-2 bg-[#1e3a5f] text-white rounded-lg text-sm font-semibold hover:bg-[#2c5282] transition-colors",children:"Close"})]})]})})]})}])}]);