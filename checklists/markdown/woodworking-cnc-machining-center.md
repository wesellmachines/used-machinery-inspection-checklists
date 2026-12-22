# Used Woodworking CNC Machining Center (3/4/5-Axis & Nesting) Pre-Purchase Inspection Checklist

> Field engineering inspection protocol for used woodworking CNC routers and pod-and-rail / nesting machining centers (Homag, Weeke, Biesse, SCM, Morbidelli, Holz-Her). Covers HSK-F63 electrospindle, multi-spindle boring head, vacuum table/Becker pumps, software dongles, and safety bumpers/mats.

**Interactive Mobile & Printable PDF Version:** [https://wesellmachines.github.io/used-machinery-inspection-checklists/?checklist=woodworking-cnc-machining-center](https://wesellmachines.github.io/used-machinery-inspection-checklists/?checklist=woodworking-cnc-machining-center)

## Audit Metadata

| Field | Value |
|---|---|
| **Author & Technical Sign-Off** | [inż. Marcin Białczyk](https://www.wesellmachines.com/marcin-bialczyk/) — Lead Industrial Machinery Engineer & Founder, [WeSellMachines.com (Spartacus Machinery Sp. z o.o.)](https://www.wesellmachines.com/) |
| **Machine Category** | Woodworking — [Used Woodworking CNC Processing Machines on WeSellMachines.com](https://www.wesellmachines.com/woodworking-machinery/cnc-processing-machines/) |
| **Checkpoints** | 14 engineering checks (4 deal-breakers) across 6 sections |
| **Estimated Field Duration** | ~120 minutes (Power ON required for full audit) |
| **Version / Updated** | v1.0.0 (2026-12-23) |
| **License** | CC-BY-4.0 (Attribution required — link to WeSellMachines.com) |

### Applicable Standards & Typical Brands

- **Standards:** EN ISO 19085-1 / EN ISO 19085-11 (Woodworking machines — Safety — CNC machining centres); EN 848-3 (Safety of woodworking machines — NC boring and routing machines); EN 60204-1 (Electrical equipment of industrial machines); EU Machinery Directive 2006/42/EC (CE compliance & dust extraction ATEX/fire safety)
- **Typical OEMs:** Homag, Weeke, Biesse, SCM, Morbidelli, Holz-Her, Felder / Format-4, IMA, Masterwood, Reichenbacher

### Required Field Inspection Tools

- [ ] 0.01 mm dial indicator with magnetic base
- [ ] Vacuum gauge (if not fitted on manifold)
- [ ] IR thermometer / thermal camera
- [ ] Machinist stethoscope or vibration pen
- [ ] Digital caliper & 1000 mm straightedge / framing square
- [ ] Inspection flashlight & telescoping mirror
- [ ] Test MDF/melamine panel (min. 600 × 600 × 18 mm)

---

## Machine Under Inspection (Field Header)

| Field | Recorded Value |
|---|---|
| **Manufacturer / Model** | |
| **Serial Number / Year** | |
| **Operating / Spindle Hours** | |
| **Location / Seller** | |
| **Inspector Name & Date** | |
| **Power Available During Audit** | [ ] Yes (Under Power)  [ ] No (Cold Inspection Only) |

---

## 1. Identity, Operating Hours & CAD/CAM Software Licenses

*On woodworking CNCs, missing CAD/CAM dongles (woodWOP, bSolid, Maestro, Campus) or expired OEM licenses can cost EUR 3,000–10,000 to replace.*

- [ ] **`WCN-01` — Nameplate, CE compliance & machine configuration verification** `DEAL-BREAKER` · `Documentation`
  - **How to check:** Verify OEM nameplate (serial number, year, kW, air & dust extraction m³/h requirements), CE Declaration of Conformity, and installed options (C-axis, 5-axis head, aggregate interface, edgebanding unit).
  - **Acceptance criteria:** Serial number matches documentation and controller; valid CE paperwork; working field X/Y/Z dimensions confirmed.
  - **Red flags:** Missing CE declaration, stripped aggregate options, or mismatched controller software vs. nameplate year.
  - **Tools:** Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`WCN-02` — CAD/CAM software dongles, PC image & OEM license transfer** `DEAL-BREAKER` · `Power ON`
  - **How to check:** Verify physical USB/parallel license dongles (woodWOP, bSolid/BiesseWorks, Xilog/Maestro, Campus), Windows/OS boot health, hard-drive backup image, and post-processor/macro library availability.
  - **Acceptance criteria:** All hardware dongles present and recognized; machine PC boots cleanly with verified backup disk/image; OEM license transfer status clarified.
  - **Red flags:** Missing USB dongle, cracked/unlicensed software, dying legacy Windows XP/7 IPC with no disk clone, or missing machine-specific PLC/macro files.
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`WCN-03` — Total operating hours, spindle hours & alarm history** `MAJOR` · `Power ON`
  - **How to check:** Inspect controller diagnostics for machine power-on hours, electrospindle running hours, drilling head hours, and recent inverter/servo fault logs.
  - **Acceptance criteria:** Consistent hour counters matching physical wear on table and covers; no recurring inverter overcurrent or safety-bus faults.
  - **Red flags:** Spindle hours > 8,000–12,000 h without documented bearing rebuild (high-RPM 24,000 RPM ceramic bearings wear faster than metalworking spindles).
  - **Measured value:** `______________` **hrs**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 2. Main Electrospindle, C/5-Axis Head & Multi-Spindle Boring Block

*High-frequency wood electrospindles (18,000–24,000 RPM) and multi-spindle drilling blocks are the primary mechanical cost centers.*

- [ ] **`WCN-04` — HSK-F63 / ISO30 electrospindle bearings, acoustics & taper wear** `DEAL-BREAKER` · `Power ON`
  - **How to check:** Inspect HSK-F63/ISO30 taper for resin buildup, fretting, or burn marks; verify drawbar clamping sensor and air purge. Ramp spindle from 6,000 to 18,000–24,000 RPM and monitor acoustics and nose temperature.
  - **Acceptance criteria:** Clean unscored taper; smooth, whistle-free acoustic ramp to max RPM; spindle body stabilizes < 45–50 °C (check liquid chiller if water-cooled).
  - **Red flags:** High-pitched bearing whine or rough coast-down vibration, failed HSK clamping-sensor interlock, or coolant leak in water-cooled spindle jacket.
  - **Tools:** Machinist stethoscope or vibration pen, IR thermometer / thermal camera
  - **Measured value:** `______________` **°C**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`WCN-05` — C-axis / 5-axis cardanic head play & aggregate drive** `CRITICAL` · `Power ON`
  - **How to check:** If equipped with a 4th (C) or 5th (A/B) axis head, check angular backlash by hand/DTI when servo-locked, run full rotational range, and verify torque-support ring for angle aggregates.
  - **Acceptance criteria:** Smooth silent interpolation across full A/C range; zero noticeable gear play; clean aggregate torque-pin bore.
  - **Red flags:** Backlash clunk in 5-axis harmonic/cyclo gearbox (EUR 8,000–20,000 repair), leaking gearbox oil seals, or damaged C-axis encoder cable.
  - **Tools:** 0.01 mm dial indicator with magnetic base
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`WCN-06` — Multi-spindle drilling block & grooving saw unit** `CRITICAL` · `Power ON`
  - **How to check:** Actuate every vertical and horizontal drilling spindle pneumatically and run the boring block motor at rated RPM. Check chuck radial play on each drill spindle and test integrated grooving saw (X/Y).
  - **Acceptance criteria:** Every pneumatic drop-cylinder extends/retracts crisply; low even gear noise with no rattling; minimal radial play on drill spindles.
  - **Red flags:** Loud gear-train knocking inside boring gearbox, stuck/leaking pneumatic spindle cylinders, or missing/seized horizontal drill spindles.
  - **Tools:** Machinist stethoscope or vibration pen, Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 3. Linear Guideways, Rack & Pinion Drives & Tool Changers

*MDF dust is highly abrasive. Combined with missed greasing intervals, it rapidly destroys linear carriages and helical racks.*

- [ ] **`WCN-07` — X/Y/Z linear rails, helical racks, pinions & ballscrews** `CRITICAL` · `Power OFF`
  - **How to check:** Inspect X/Y/Z linear guideways, carriage wipers, X-axis helical rack teeth, and Z-axis ballscrew under dust covers. Jog full travel at slow and rapid feed listening for dry grinding or clicking.
  - **Acceptance criteria:** Clean grease film on rails and racks; intact carriage wipers; smooth rapid motion without surging or rack-mesh clatter.
  - **Red flags:** Packed hardened MDF dust mixed with dry grease inside linear blocks, rusted/pitted rails, or excessive X-axis rack backlash.
  - **Tools:** Inspection flashlight & telescoping mirror
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`WCN-08` — Tool magazines (ride-along & stationary) & tool-change cycle** `MAJOR` · `Power ON`
  - **How to check:** Cycle tool changes from both ride-along disk changer and stationary side/pickup racks using real HSK-F63 holders. Inspect plastic/metal fork grippers and pickup cover cylinders.
  - **Acceptance criteria:** Smooth, aligned tool pickup/drop without snapping fork clips; dust hood opens/closes cleanly.
  - **Red flags:** Broken/cracked tool forks, misaligned pickup coordinates hitting holder flanges, or sluggish magazine indexing.
  - **Tools:** Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 4. Worktable (Pod & Rail / Nesting Matrix) & Vacuum System

*Vacuum loss causes parts to shift mid-cut, ruining panels and breaking cutters. Vacuum pumps (Becker/Busch) are expensive to rebuild.*

- [ ] **`WCN-09` — Vacuum pump(s) performance, vane wear & manifold pressure** `CRITICAL` · `Power ON`
  - **How to check:** Start all vacuum pumps (Becker dry-vane / Busch oil-lubricated), inspect intake filters, listen for rotor knocking, and measure dead-head vacuum on the table gauge with zones closed.
  - **Acceptance criteria:** Achieves <= -0.80 to -0.90 bar (-80 to -90 kPa) rapidly; clean air filters; steady exhaust temperature without smoking or harsh knocking.
  - **Red flags:** Weak vacuum (< -0.65 bar), heavy carbon-vane dust/knocking in dry pumps, oil mist blow-by in wet pumps, or leaking vacuum zone solenoid valves.
  - **Tools:** Vacuum gauge (if not fitted on manifold), IR thermometer / thermal camera
  - **Measured value:** `______________` **bar**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`WCN-10` — Consoles, vacuum pods / nesting phenolic grid & reference stops** `MAJOR` · `Power ON`
  - **How to check:** Test pneumatic rail clamping, LED/laser pod-positioning assists (if equipped), pop-up reference pin repeatability, and inspect phenolic nesting table or vacuum pod rubber seals for deep cutter gouges.
  - **Acceptance criteria:** Consoles lock rigidly under air pressure; pop-up reference pins rise straight without play; intact vacuum hoses and non-cut phenolic matrix/pods.
  - **Red flags:** Severely routed-into aluminum consoles or phenolic bed, missing vacuum pods (EUR 150–400 each), or bent pneumatic reference stops.
  - **Tools:** Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 5. Safety Mats/Bumpers, Electrical Cabinet & Dust Extraction

*Woodworking CNC safety zones and clean electrical cooling are mandatory for EU workplace approval and fire prevention.*

- [ ] **`WCN-11` — Safety mats / light barriers, gantry bumper & fencing** `DEAL-BREAKER` · `Power ON`
  - **How to check:** Step on each pressure-sensitive safety mat zone (or break light curtain) and press the gantry soft-bumper strip during dry-run cycle. Verify pendulum-mode zone switching.
  - **Acceptance criteria:** Immediate controlled stop on every mat zone and bumper strip; pendulum loading alternates cleanly; perimeter fence interlocks active.
  - **Red flags:** Dead/delaminated safety mat zones (EUR 1,500–4,000 per mat), bypassed light curtains, or torn gantry bumper sensors.
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`WCN-12` — Electrical cabinet, inverters, drag chains & dust extraction hood** `CRITICAL` · `Power OFF`
  - **How to check:** Inspect electrical cabinet for fine wood dust accumulation (fire hazard!), check cabinet cooling filters/A/C, inspect flexible energy drag chains for cracked/stiff cables, and verify dust hood brush & extraction gate valve.
  - **Acceptance criteria:** Clean dust-free cabinet interior; intact drag-chain cables with no exposed copper/cracked sheaths; functional automatic dust-hood positioning.
  - **Red flags:** Heavy MDF dust coating frequency inverters, brittle/spliced servo cables in X-axis drag chain (frequent intermittent encoder faults), or shattered extraction manifold.
  - **Tools:** Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 6. Live Test Routing/Boring & Accessories Inventory

*Validate squareness, bore-to-edge alignment, and exact scope of tooling and aggregates included.*

- [ ] **`WCN-13` — Test panel cut: diagonal squareness, pocket depth & boring alignment** `CRITICAL` · `Under Load / Test Cut`
  - **How to check:** Clamp a test MDF/melamine panel, route a 500 × 500 mm square perimeter, drill vertical + horizontal dowel holes, and measure diagonals, dimensions, and Z-depth consistency.
  - **Acceptance criteria:** Diagonal difference <= 0.3 mm over 700 mm; Z-depth uniform within <= 0.15 mm; horizontal/vertical dowel bores align cleanly with routed edges.
  - **Red flags:** Out-of-square gantry (dual-drive Y synchronization drift), tear-out/chatter marks (spindle runout), or offset boring head calibration.
  - **Tools:** Digital caliper & 1000 mm straightedge / framing square, Test MDF/melamine panel (min. 600 × 600 × 18 mm)
  - **Measured value:** `______________` **mm**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`WCN-14` — Inventory of aggregates, HSK holders, vacuum pods & extraction ducts** `MAJOR` · `Power OFF`
  - **How to check:** Document exact count and condition of HSK-F63 toolholders, angle/lock-case aggregates (EUR 2,500–6,000 each!), vacuum pods/clamps, vacuum pumps, and transport brackets.
  - **Acceptance criteria:** Signed itemized list with photos of every aggregate, pod type, and software dongle included in sale.
  - **Red flags:** Aggregates or pneumatic frame clamps shown in listing excluded from final contract.
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

---

## Overall Inspection Verdict & Sign-Off

- [ ] **APPROVED** — Machine meets engineering acceptance criteria for purchase
- [ ] **APPROVED WITH PRICE ADJUSTMENT** — Repairs/service items deducted from offer
- [ ] **REJECTED / DO NOT BUY** — Deal-breaker mechanical, geometric, or CE safety faults found

**Estimated Repair / Reconditioning Reserve (EUR):** `____________________`

**Inspector Signature & Date:** `________________________________________`

---

## Browse Verified Live Stock & Engineering Support

- **Primary Category:** [Used Woodworking CNC Processing Machines on WeSellMachines.com](https://www.wesellmachines.com/woodworking-machinery/cnc-processing-machines/)
- **Parent Category:** [All Woodworking Machinery](https://www.wesellmachines.com/woodworking-machinery/)
- **Engineering Buying Guide:** [How to Choose a Used Wood CNC Machining Center: Complete Machine Audit Step by Step](https://www.wesellmachines.com/news/how-to-choose-a-used-wood-cnc-machining-center-a-complete-machine-audit-step-by-step/)
- **Independent Machine Appraisal & On-Site Inspection:** [WeSellMachines.com Machine Appraisal](https://www.wesellmachines.com/machine-appraisal/)
- **Checklist Author:** [inż. Marcin Białczyk](https://www.wesellmachines.com/marcin-bialczyk/) — WeSellMachines.com (Spartacus Machinery Sp. z o.o.)
