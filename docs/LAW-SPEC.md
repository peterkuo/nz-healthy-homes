# LAW-SPEC: New Zealand Healthy Homes Standards Compliance (`nz-healthy-homes`)

## 1. Metadata & Effective Window
- **App Slug**: `nz-healthy-homes`
- **Jurisdiction**: New Zealand (NZ — Ministry of Business, Innovation & Employment / Tenancy Services)
- **Statute / Scheme**: Residential Tenancies (Healthy Homes Standards) Regulations 2019 (Full Private Rental Compliance Mandatory From 1 July 2025) — 5 Pillars: Heating (18°C), Insulation (R2.9–R3.3 / R1.3), Ventilation (5% + Fans), Moisture/Drainage, & Draught Stopping (<= 3mm)
- **Active Law Window**: `2025-07-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-04-01`
- **Currency & Rounding**: Statutory thresholds (°C, R-values, %, mm) & boolean pass/fail per pillar.
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Tenancy Services (MBIE New Zealand) | Healthy Homes Standards — Heating (18°C), Insulation (R-Value), Ventilation (5% + Extractor Fans), Moisture & Draught Stopping | https://www.tenancy.govt.nz/healthy-homes/ |
| S2 | Tenancy Services (MBIE New Zealand) | Insulation Standard — Minimum Ceiling R-Values (R 2.9 Zones 1–2 / R 3.3 Zone 3) & Underfloor R 1.3 | https://www.tenancy.govt.nz/healthy-homes/insulation-standard/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `hasFixedHeater18C` | boolean | `true` \| `false` | `true` | Fixed, non-portable heater sized to heat main living room to `>= 18°C`. |
| `climateZone` | enum | `zone1_2` \| `zone3` | `zone1_2` | Determines minimum ceiling insulation R-value (`R 2.9` for Zones 1–2; `R 3.3` for Zone 3). |
| `ceilingRValue` | number | `>= 0` | `3.3` | Existing ceiling insulation thermal resistance (`R`). |
| `underfloorRValue` | number | `>= 0` | `1.3` | Accessible underfloor insulation R-value (`>= 1.3` required). |
| `openableWindowPct` | number | `0..100` | `5` | Openable window/door area as % of habitable room floor area (`>= 5%` required). |
| `hasExtractorFans` | boolean | `true` \| `false` | `true` | Outdoor-vented extractor fans in kitchens and bathrooms. |
| `hasDrainageAndMoistureBarrier` | boolean | `true` \| `false` | `true` | Efficient stormwater drainage + ground moisture barrier for enclosed subfloor. |
| `maxDraughtGapMm` | number | `>= 0` | `2` | Maximum unreasonable gap/crack width in mm (`<= 3 mm` required). |

### 3.2 Core Statutory Constants (2025–2026 Full Compliance, S1, S2)
- **Heating**: Fixed heater `>= 18°C` (portable heaters excluded).
- **Insulation**: Ceiling `>= R 2.9` (Zones 1–2) or `>= R 3.3` (Zone 3); Underfloor `>= R 1.3`.
- **Ventilation**: Openable windows `>= 5%` floor area AND outdoor-vented kitchen/bathroom extractor fans.
- **Moisture/Drainage**: Compliant guttering/drainage + ground moisture barrier where enclosed subfloor exists.
- **Draught Stopping**: Gaps `<= 3 mm` (`> 3 mm` fails).

### 3.3 Exact Calculation Algorithm
```text
reqCeilingR = (climateZone == 'zone3') ? 3.3 : 2.9
passHeating = hasFixedHeater18C
passInsulation = (ceilingRValue >= reqCeilingR) and (underfloorRValue >= 1.3)
passVentilation = (openableWindowPct >= 5) and hasExtractorFans
passMoisture = hasDrainageAndMoistureBarrier
passDraught = (maxDraughtGapMm <= 3)
overallCompliant = passHeating and passInsulation and passVentilation and passMoisture and passDraught
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (All 5 pillars met: fixed 18°C heater, Zone 3 R3.3/R1.3, 5% + fans, moisture OK, 2mm gap -> compliant)**: `overallCompliant=true` (S1, S2).
2. **Case 2 (Portable heater only -> heating fails -> overall non-compliant)**: `hasFixedHeater18C=false, passHeating=false, overallCompliant=false` (S1).
3. **Case 3 (Zone 3 ceiling R2.9 < R3.3 required -> insulation fails)**: `climateZone=zone3, ceilingRValue=2.9, underfloorRValue=1.3, passInsulation=false` (S2).
4. **Case 4 (Habitable room openable window 4% < 5% -> ventilation fails)**: `openableWindowPct=4, hasExtractorFans=true, passVentilation=false` (S1).
5. **Case 5 (Draught gap 5 mm > 3 mm threshold -> draught stopping fails)**: `maxDraughtGapMm=5, passDraught=false` (S1).

## 5. Uncertainties & Open Questions
- Runtime audit (`MISMATCH`, `HIGH`): `calc.js` (lines 6-12, 211-235) only counts manual `pass`/`fail`/`unknown` button toggles with no threshold formulas for Zone 1-2 `R2.9` vs Zone 3 `R3.3`, `5%` window area, or `<=3mm` draught gaps, and `calc.js:8` / `index.html:196` state `120mm / R1.3` instead of `R2.9`/`R3.3`.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified NZ Healthy Homes Standards 5 mandatory pillars (18°C heating, R2.9/R3.3 & R1.3 insulation, 5% ventilation + fans, moisture/drainage, 3mm draught cap) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `implementation-bug` | R0 runtime audit found MISMATCH (HIGH): calc.js only counts manual pass/fail toggles without numeric threshold logic for Zone 1-2 R2.9 vs Zone 3 R3.3, 5% window area, or <=3mm draught gaps. | S1, S2 |
