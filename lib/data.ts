export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  featured: boolean;
  content: string;
  tags: string[];
};

export type GalleryItem = {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  tags: string[];
};

export type Video = {
  id: string;
  title: string;
  description: string;
  youtubeId: string;
  duration: string;
  category: string;
  date: string;
};

export type Resource = {
  id: string;
  title: string;
  description: string;
  type: string;
  size: string;
  category: string;
  downloadUrl: string;
};

export const articles: Article[] = [
  {
    slug: "introduction-to-structural-design",
    title: "Introduction to Structural Design: Principles and Concepts",
    excerpt: "A comprehensive overview of the fundamental principles governing structural design, from load analysis to material selection.",
    category: "Fundamentals",
    date: "2026-05-20",
    readTime: "8 min read",
    featured: true,
    tags: ["Fundamentals", "Loads", "Materials"],
    content: `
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
- Reinforced concrete: 25 kN/m³
- Structural steel: 78.5 kN/m³
- Brick masonry: 20 kN/m³
- Floor finishes: 1.0 – 1.5 kN/m²

### Live Loads (LL)
Live loads are variable forces that change with usage:
- Occupancy loads (people, furniture, equipment)
- Storage loads
- Roof live loads

**IS 875 Part 2 typical values:**
- Residential floors: 2.0 kN/m²
- Office floors: 2.5 – 4.0 kN/m²
- Assembly areas: 3.0 – 5.0 kN/m²
- Storage areas: 5.0 – 7.5 kN/m²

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
    `,
  },
  {
    slug: "rcc-beam-design-guide",
    title: "RCC Beam Design: Step-by-Step Guide with IS 456",
    excerpt: "Learn how to design reinforced concrete beams using the Limit State Method as per IS 456:2000, with worked examples.",
    category: "RCC Design",
    date: "2026-05-25",
    readTime: "12 min read",
    featured: true,
    tags: ["RCC", "Beams", "IS 456", "Reinforcement"],
    content: `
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
- Self-weight = b × D × 25 kN/m (for RC)
- Slab load = ws × tributary width
- Wall load = wall thickness × wall height × 20 kN/m³

**Total factored load:**
Wu = 1.5 × (DL + LL)

## Step 3: Bending Moment & Shear Force

For simply supported beam:
- Maximum BM: Mu = Wu × L² / 8
- Maximum SF: Vu = Wu × L / 2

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
Mu,lim = 0.36 × fck × b × xu,max × (d - 0.42 xu,max)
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
Ast = 0.5 × fck/fy × [1 - √(1 - 4.6Mu/(fck×b×d²))] × b × d
\`\`\`

**Minimum Ast (IS 456 Cl. 26.5.1.1):**
\`\`\`
Ast,min = 0.85 × b × d / fy
\`\`\`

**Maximum Ast:**
\`\`\`
Ast,max = 0.04 × b × D
\`\`\`

## Step 7: Shear Design

**Nominal shear stress:**
\`\`\`
τv = Vu / (b × d)
\`\`\`

**Permissible shear stress τc** from IS 456 Table 19 (depends on pt and fck)

If τv > τc: Design shear reinforcement

**Stirrup spacing:**
\`\`\`
Sv = 0.87 × fy × Asv × d / (Vus)
\`\`\`
where Vus = Vu - τc × b × d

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
- fck = 25 N/mm², fy = 500 N/mm²

**Self-weight assumption:** 0.3 × 0.55 × 25 = 4.125 kN/m

**Total factored load:** Wu = 1.5 × (4.125 + 20) = 36.19 kN/m

**BM:** Mu = 36.19 × 6² / 8 = **163 kN·m**

**SF:** Vu = 36.19 × 6/2 = **109 kN**

**Depth:** Assume b = 300mm, d ≈ L/12 = 500mm, D = 550mm

**Mu,lim** = 0.36 × 25 × 300 × (0.456 × 500) × (500 - 0.42 × 0.456 × 500)
= 0.36 × 25 × 300 × 228 × 404 = **247 kN·m > 163 kN·m ✓** → Singly reinforced

**Ast** = 0.5 × (25/500) × [1 - √(1 - 4.6 × 163×10⁶/(25 × 300 × 500²))] × 300 × 500
= **820 mm²**

**Provide:** 3-20φ bars → Ast = 942 mm² ✓

**Shear:**
- τv = 109×10³ / (300×500) = 0.727 N/mm²
- pt = 942/(300×500) × 100 = 0.628%
- τc = 0.54 N/mm² (from IS 456 Table 19 for M25, pt=0.628%)
- Vus = (0.727 - 0.54) × 300 × 500 = 28.05 kN

Using 8φ 2-legged stirrups (Asv = 100.5 mm²):
- Sv = 0.87 × 500 × 100.5 × 500 / (28050) = **780mm**
- Maximum: 0.75 × 500 = 375mm → **Provide 8φ @ 300mm c/c**

> **Remember:** Always check your detailing against IS 13920 for seismic zones III, IV, and V.
    `,
  },
  {
    slug: "column-design-rcc",
    title: "RCC Column Design: Axial Load and Biaxial Bending",
    excerpt: "Detailed guide on designing reinforced concrete columns for axial load with uniaxial and biaxial bending as per IS 456.",
    category: "RCC Design",
    date: "2026-05-28",
    readTime: "10 min read",
    featured: false,
    tags: ["RCC", "Columns", "IS 456", "Biaxial Bending"],
    content: `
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
- ≥ 1/4 × diameter of main bar

**Pitch** (whichever is least):
- Least lateral dimension
- 16 × dia of main bar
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
    `,
  },
  {
    slug: "structural-drawing-basics",
    title: "Structural Drawing Basics: Reading and Interpreting Construction Drawings",
    excerpt: "A complete guide to understanding structural drawings — plans, sections, elevations, and reinforcement details.",
    category: "Drawings",
    date: "2026-06-01",
    readTime: "9 min read",
    featured: true,
    tags: ["Drawings", "AutoCAD", "Detailing", "Reinforcement"],
    content: `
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
- ⊕ or × : Column location
- ⌀ or φ : Diameter of bar
- c/c : Center to center spacing
- BM : Bending moment
- SF : Shear force
- EL : Elevation level

## Bar Designation System

Bars are designated as: **Number × Diameter**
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
| C1 | 300×450 | 8-20φ | 8φ@150 |
| C2 | 300×300 | 4-16φ + 4-12φ | 8φ@200 |

## Bar Bending Schedule (BBS)

BBS lists every bar with:
- Bar mark
- Diameter
- Shape code
- Cutting length
- Total quantity
- Total weight

Standard hook lengths:
- Standard 90° hook: 8d + 12d = 20d (for mild steel)
- Standard 135° hook: 10d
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
    `,
  },
  {
    slug: "footing-design-guide",
    title: "Isolated Footing Design: Complete Step-by-Step Procedure",
    excerpt: "Learn to design isolated column footings using IS 456 with examples for both square and rectangular footings.",
    category: "Foundation",
    date: "2026-06-02",
    readTime: "11 min read",
    featured: false,
    tags: ["Foundation", "Footing", "IS 456", "Soil Pressure"],
    content: `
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

qu = Pu / (L × B)

where Pu = factored column load = 1.5 P

Check: qu ≤ 1.5 × qsafe (≤ factored bearing capacity)

### Step 3: Depth of Footing

**From bending moment:**
Critical section for BM = at face of column

BM per unit width:
Mu = qu × B/2 × (L - lc)/2 × (L - lc)/4
   = qu × (L - lc)² / 8

where lc = column length in plan direction

Find d from: Mu = 0.138 × fck × b × d²

**From shear (one-way / beam shear):**
Critical section: at distance d from face

Vu = qu × B × [(L - lc)/2 - d]
τv = Vu / (B × d) ≤ τc

**From punching shear (two-way):**
Critical perimeter = at d/2 from all column faces
= 2(lc + bc + 2d) for rectangular column

Punching shear stress:
τpunching = Pu - qu × (lc+d)(bc+d) / [perimeter × d]
≤ ks × 0.25 √fck

where ks = 0.5 + βc ≤ 1.0 (βc = short/long side ratio)

### Step 4: Reinforcement

Ast = 0.5 × fck/fy × [1 - √(1 - 4.6Mu/(fck × B × d²))] × B × d

Distribute uniformly for square footing.
For rectangular footing, central band gets more steel.

**Minimum steel:** 0.12% of bD (for Fe415, slabs/footings)

### Step 5: Development Length

Ld = 0.87 fy φ / (4 τbd)

For Fe500 in M25: Ld ≈ 56φ

Available Ld = (L - lc)/2 - cover ≥ required Ld

If insufficient, provide 90° hooks.

## Worked Example

**Given:**
- Column load P = 1000 kN (working load)
- Column size: 400 × 400 mm
- SBC = 150 kN/m²
- M25 concrete, Fe500 steel

**Area:**
A = 1.1 × 1000 / 150 = 7.33 m²
B = L = √7.33 = 2.71 → Provide **2.8 × 2.8m**

**Net upward pressure:**
Pu = 1.5 × 1000 = 1500 kN
qu = 1500 / (2.8 × 2.8) = **191.3 kN/m²**

**BM at column face:**
Mu = 191.3 × 2.8 × (2.8-0.4)²/8 = **383.5 kN·m**

**Effective depth from BM:**
d = √(383.5×10⁶ / (0.138 × 25 × 2800)) = **199mm**

**Check punching:** (critical at d/2 = 100mm from face)
Perimeter = 4 × (400 + 200) = 2400mm
Area inside = 600 × 600 = 360000 mm²
Vpunch = 1500 - 191.3×0.36 = 1431 kN
τpunch = 1431×10³/(2400×200) = **2.98 N/mm²**
Allowable = 0.25√25 = 1.25 N/mm² ← **NOT OK!**

Increase d: try d = 400mm
Perimeter = 4 × (400+400) = 3200mm
τpunch = (1500-191.3×0.64)×10³/(3200×400) = **1.08 N/mm² < 1.25 ✓**

**Final depth:** D = 400 + 50 (cover) + 10 (half bar) = **460mm → Use 500mm**

**Reinforcement:**
Mu = 191.3 × 2.8 × (2.8-0.4)²/8 = 383.5 kN·m (recalculate with new d=440)
Ast = use formula → **2200 mm²**
16φ @ 120 c/c (Ast = 2234 mm²) → **Provide 16φ @ 120 c/c each way**
    `,
  },
  {
    slug: "steel-design-fundamentals",
    title: "Steel Structure Design: IS 800 Limit State Method Fundamentals",
    excerpt: "Understanding steel structural design using IS 800:2007, covering tension members, compression members, and connections.",
    category: "Steel Design",
    date: "2026-05-30",
    readTime: "10 min read",
    featured: true,
    tags: ["Steel", "IS 800", "LSM", "Connections"],
    content: `
## Steel Design per IS 800:2007

IS 800:2007 adopted the Limit State Method for steel design, moving away from the older Working Stress Method of IS 800:1984.

## Material Properties

Standard structural steel grades (IS 2062):
| Grade | fy (N/mm²) | fu (N/mm²) |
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
Tdg = Ag × fy / γm0 (gross section yielding)
Tdn = 0.9 × Anet × fu / γm1 (net section fracture)

T ≤ min(Tdg, Tdn)

**Net area with staggered holes:**
Anet = Ag - n × dh × t + Σ(s² × t)/(4g)

where s = stagger, g = gauge, dh = hole diameter = bolt hole + 2mm

## Compression Member (Column)

**Design compressive strength:**
Pd = Ae × fcd

where fcd = χ × fy/γm0

**χ** = 1/[φ + √(φ² - λ²)] ≤ 1.0
φ = 0.5[1 + α(λ - 0.2) + λ²]
λ = √(fy/fcc) = non-dimensional slenderness
fcc = π²E/(KL/r)²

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
Md = βb × Zp × fbd

fbd depends on:
- λLT = √(βb Zp fy / Mcr)
- Mcr = critical moment = function of section properties and Leff

## Bolted Connections

**Bolt in shear (bearing type):**
Vnsb = fu × Anb / (√3) [shear capacity]
Vdpb = 2.5 × kb × d × t × fu [bearing capacity]

kb = min(e/3d0, p/3d0 - 0.25, fub/fu, 1.0)

**High Strength Friction Grip (HSFG) bolts:**
Vnsf = μf × ne × Kh × Fo × Anb

## Weld Design

**Design strength of weld:**
fwd = fu / (√3 × γmw)

where γmw = 1.25

**Effective throat:** t = 0.7 × s (for fillet weld, s = weld size)

**Weld capacity:** q = t × fwd (per unit length)

> **IS 800 Key point:** Always check that the connection is ductile enough to allow redistribution — connections should not be the weak link in a seismic zone.
    `,
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    title: "Typical RCC Building Frame",
    category: "RCC Structures",
    description: "Structural framing plan and sections for a typical 5-story reinforced concrete residential building",
    imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    tags: ["RCC", "Framing", "Residential"],
  },
  {
    id: "g2",
    title: "Steel Truss Roof System",
    category: "Steel Structures",
    description: "Industrial warehouse with long-span steel roof trusses spanning 24m",
    imageUrl: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    tags: ["Steel", "Truss", "Industrial"],
  },
  {
    id: "g3",
    title: "Isolated Column Footing Detail",
    category: "Foundation",
    description: "Detailed reinforcement drawing for an isolated pad footing with column starter bars",
    imageUrl: "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?w=800&q=80",
    tags: ["Foundation", "Footing", "Detailing"],
  },
  {
    id: "g4",
    title: "Shear Wall Elevation",
    category: "RCC Structures",
    description: "Reinforced concrete shear wall with boundary elements as per IS 13920",
    imageUrl: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
    tags: ["Shear Wall", "Seismic", "IS 13920"],
  },
  {
    id: "g5",
    title: "Steel Connection Detail",
    category: "Steel Structures",
    description: "Beam-column bolted moment connection with end plate and stiffeners",
    imageUrl: "https://images.unsplash.com/photo-1565043666747-69f6646db940?w=800&q=80",
    tags: ["Steel", "Connection", "Bolts"],
  },
  {
    id: "g6",
    title: "Pre-stressed Concrete Bridge Deck",
    category: "Bridges",
    description: "Cross-section of a post-tensioned concrete bridge deck with tendon profile",
    imageUrl: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80",
    tags: ["PSC", "Bridge", "Post-tension"],
  },
  {
    id: "g7",
    title: "Raft Foundation Layout",
    category: "Foundation",
    description: "Raft foundation with thickened bands under columns for a 10-story building",
    imageUrl: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80",
    tags: ["Foundation", "Raft", "High-rise"],
  },
  {
    id: "g8",
    title: "Staircase Structural Detail",
    category: "RCC Structures",
    description: "Dog-legged staircase with waist slab design and landing reinforcement",
    imageUrl: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&q=80",
    tags: ["Staircase", "Slab", "Detailing"],
  },
];

export const videos: Video[] = [
  {
    id: "v1",
    title: "RCC Beam Design from Scratch — Full Worked Example",
    description: "Watch a complete beam design calculation following IS 456:2000, from loading to detailing.",
    youtubeId: "dQw4w9WgXcQ",
    duration: "45:30",
    category: "RCC Design",
    date: "2026-05-15",
  },
  {
    id: "v2",
    title: "AutoCAD for Structural Engineers — Drawing Setup",
    description: "Learn to set up AutoCAD layers, title blocks, and drawing standards for structural drawings.",
    youtubeId: "dQw4w9WgXcQ",
    duration: "32:15",
    category: "Drawings",
    date: "2026-05-10",
  },
  {
    id: "v3",
    title: "Column Design with Biaxial Bending — IS 456",
    description: "Step-by-step column design using Bresler's interaction equation and design charts.",
    youtubeId: "dQw4w9WgXcQ",
    duration: "38:00",
    category: "RCC Design",
    date: "2026-05-20",
  },
  {
    id: "v4",
    title: "Reading Structural Drawings — Beginner Guide",
    description: "How to read and interpret structural drawings including plans, sections, and reinforcement details.",
    youtubeId: "dQw4w9WgXcQ",
    duration: "28:45",
    category: "Drawings",
    date: "2026-05-25",
  },
  {
    id: "v5",
    title: "Steel Beam Design as per IS 800:2007",
    description: "Lateral torsional buckling, section classification, and beam design worked example.",
    youtubeId: "dQw4w9WgXcQ",
    duration: "52:10",
    category: "Steel Design",
    date: "2026-05-28",
  },
  {
    id: "v6",
    title: "Foundation Design — Isolated Footing Complete Tutorial",
    description: "Design an isolated footing for a given column load: area, depth, reinforcement, and detailing.",
    youtubeId: "dQw4w9WgXcQ",
    duration: "41:20",
    category: "Foundation",
    date: "2026-06-01",
  },
];

export const resources: Resource[] = [
  {
    id: "r1",
    title: "IS 456:2000 — Plain and Reinforced Concrete Code",
    description: "The primary Indian Standard code for design of plain and reinforced concrete structures.",
    type: "PDF",
    size: "8.2 MB",
    category: "IS Codes",
    downloadUrl: "#",
  },
  {
    id: "r2",
    title: "IS 800:2007 — General Construction in Steel",
    description: "Indian Standard code for design of steel structures using Limit State Method.",
    type: "PDF",
    size: "6.5 MB",
    category: "IS Codes",
    downloadUrl: "#",
  },
  {
    id: "r3",
    title: "SP 34 — Handbook on Concrete Reinforcement and Detailing",
    description: "Comprehensive handbook on concrete reinforcement detailing with illustrations.",
    type: "PDF",
    size: "12.1 MB",
    category: "Handbooks",
    downloadUrl: "#",
  },
  {
    id: "r4",
    title: "RCC Beam Design Spreadsheet (Excel)",
    description: "Excel spreadsheet for quick RCC beam design as per IS 456, with automatic BM diagram.",
    type: "Excel",
    size: "450 KB",
    category: "Spreadsheets",
    downloadUrl: "#",
  },
  {
    id: "r5",
    title: "Isolated Footing Design Calculator",
    description: "Step-by-step design calculator for isolated pad footings with result summary.",
    type: "Excel",
    size: "320 KB",
    category: "Spreadsheets",
    downloadUrl: "#",
  },
  {
    id: "r6",
    title: "Standard Structural Drawing Template (AutoCAD)",
    description: "AutoCAD template with standard layers, title block, and border setup for structural drawings.",
    type: "DWG",
    size: "180 KB",
    category: "Templates",
    downloadUrl: "#",
  },
  {
    id: "r7",
    title: "Bar Bending Schedule Template",
    description: "Excel template for generating bar bending schedules with automatic weight calculation.",
    type: "Excel",
    size: "280 KB",
    category: "Spreadsheets",
    downloadUrl: "#",
  },
  {
    id: "r8",
    title: "IS 875 Part 1, 2, 3 — Code of Practice for Design Loads",
    description: "Dead loads, live loads, and wind loads code for buildings and structures.",
    type: "PDF",
    size: "15.3 MB",
    category: "IS Codes",
    downloadUrl: "#",
  },
];

export const categories = [
  "All",
  "Fundamentals",
  "RCC Design",
  "Steel Design",
  "Foundation",
  "Drawings",
  "Seismic Design",
];
