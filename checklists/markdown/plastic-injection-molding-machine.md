# Used Plastic Injection Molding Machine Pre-Purchase Inspection Checklist

> Engineering pre-purchase inspection protocol for used hydraulic, hybrid, and all-electric injection molding machines (Arburg, Engel, KraussMaffei, Sumitomo Demag, Wittmann Battenfeld, Haitian). Covers clamping platens & tie bars, screw/barrel wear, hydraulic oil/pumps, heater zones, Euromap robot interfaces, and dry/wet cycle testing.

**Interactive Mobile & Printable PDF Version:** [https://wesellmachines.github.io/used-machinery-inspection-checklists/?checklist=plastic-injection-molding-machine](https://wesellmachines.github.io/used-machinery-inspection-checklists/?checklist=plastic-injection-molding-machine)

## Audit Metadata

| Field | Value |
|---|---|
| **Author & Technical Sign-Off** | [inż. Marcin Białczyk](https://www.wesellmachines.com/marcin-bialczyk/) — Lead Industrial Machinery Engineer & Founder, [WeSellMachines.com (Spartacus Machinery Sp. z o.o.)](https://www.wesellmachines.com/) |
| **Machine Category** | Plastics — [Used Injection Moulding Machinery on WeSellMachines.com](https://www.wesellmachines.com/plastic-processing-machinery/injection-moulding-machinery/) |
| **Checkpoints** | 16 engineering checks (5 deal-breakers) across 6 sections |
| **Estimated Field Duration** | ~120 minutes (Power ON required for full audit) |
| **Version / Updated** | v1.0.0 (2026-12-23) |
| **License** | CC-BY-4.0 (Attribution required — link to WeSellMachines.com) |

### Applicable Standards & Typical Brands

- **Standards:** EN ISO 20430 (Plastics and rubber machines — Injection moulding machines — Safety requirements); EUROMAP 12 / EUROMAP 67 (Interface between injection moulding machines and handling devices/robots); EUROMAP 18 / EUROMAP 2 (Platen mounting & clamping specifications); EN 60204-1 (Electrical equipment of industrial machines)
- **Typical OEMs:** Arburg, Engel, KraussMaffei, Sumitomo Demag, Wittmann Battenfeld, Haitian, Netstal, Ferromatik Milacron, Fanuc Roboshot, Negri Bossi

### Required Field Inspection Tools

- [ ] 0.01 mm dial indicator with magnetic base & telescoping bore gauge / inside micrometer
- [ ] IR thermometer / thermal camera (essential for heater bands, manifolds & drives)
- [ ] Digital clamp-on ammeter & multimeter
- [ ] Precision straightedge (500–1000 mm) & feeler gauges
- [ ] Clean oil sample bottle & flashlight
- [ ] Machinist stethoscope or vibration pen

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

## 1. Machine Identity, Pump/Servo Hours & Core Specifications

*Confirm clamping force, tie-bar spacing, screw diameter, resin processing history (glass-filled/PVC causes rapid barrel wear!), and true running hours.*

- [ ] **`IMM-01` — Nameplate, clamping tonnage, screw diameter & CE conformity** `DEAL-BREAKER` · `Documentation`
  - **How to check:** Verify nameplate serial number, year, clamping force (kN), injection unit size, installed screw diameter (mm), voltage/kVA, and EU CE Declaration of Conformity (EN ISO 20430 / EN 201).
  - **Acceptance criteria:** Serial number, clamping force, and injection unit match OEM documentation; valid CE compliance paperwork.
  - **Red flags:** Mismatched clamping/injection unit serial numbers (undocumented Frankenstein swap), missing CE documentation, or history of uninhibited PVC/corrosive resin without bimetallic barrel.
  - **Tools:** Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`IMM-02` — Pump-on hours, cycle count, resin history & parameter backup** `MAJOR` · `Power ON`
  - **How to check:** Read pump-on/motor hours and total shot counter on Selogica, CC200/CC300, MC5/MC6, NC4/NC5, or Unilog control. Ask which polymers ran primarily (PP/PE vs. 30% GF PA66/PBT/PVC). Confirm electrical/hydraulic prints exist.
  - **Acceptance criteria:** Hours and cycle count align with machine wear; full OEM manuals, schematics, and controller parameter backup available.
  - **Red flags:** High hours (> 50,000–70,000 h) running abrasive glass-filled resins with original screw/barrel, or dead CMOS/CF card with no backup.
  - **Measured value:** `______________` **hrs**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 2. Clamping Unit: Platens, Tie Bars, Toggle / Direct Hydraulic & Ejector

*Platen deflection, cracked tie bars, or worn toggle bushings cause flash and uneven mold wear that no process tuning can fix.*

- [ ] **`IMM-03` — Fixed & moving platen flatness, mounting threads & center bore** `DEAL-BREAKER` · `Power OFF`
  - **How to check:** Place a precision straightedge horizontally, vertically, and diagonally across both platens and measure center concavity with feeler gauges. Inspect locating ring bore and M12/M16/M20 mold-mounting threads (or T-slots).
  - **Acceptance criteria:** Platen flatness within <= 0.05–0.10 mm across mold area; intact locating bore; < 5% stripped mounting holes.
  - **Red flags:** Severely dished/bowed platens (> 0.20 mm from undersized high-tonnage molds), cracked platen casting, or dozens of stripped mounting holes.
  - **Tools:** Precision straightedge (500–1000 mm) & feeler gauges, Inspection flashlight
  - **Measured value:** `______________` **mm**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`IMM-04` — Tie bars, bronze/linear bushings & platen parallelism (or tie-barless C-frame)** `DEAL-BREAKER` · `Power ON`
  - **How to check:** Inspect chrome surface of all 4 tie bars for scoring, galling, or cracks at thread roots (common failure point!). Measure platen-to-platen distance at all 4 corners with inside micrometer (or check Engel tie-barless flex-link deflection).
  - **Acceptance criteria:** Mirror-smooth unscored tie bars; corner-to-corner parallelism within <= 0.05–0.10 mm; moving platen slides smoothly on linear rails/shoes without rocking.
  - **Red flags:** Deeply scored tie bars, cracked tie-bar threads (catastrophic snap risk!), heavy moving-platen sag, or worn tie-bar nuts.
  - **Tools:** 0.01 mm dial indicator with magnetic base & telescoping bore gauge / inside micrometer, Inspection flashlight
  - **Measured value:** `______________` **mm**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`IMM-05` — Toggle mechanism / clamping cylinder & mold-height adjustment** `CRITICAL` · `Power ON`
  - **How to check:** On toggle machines, inspect pins/bushings and automatic grease/oil lubrication lines; check for radial play as toggle locks over-center. Cycle mold-height gear ring/drive smoothly. On hydraulic clamps, verify full lockup tonnage buildup and holding stability.
  - **Acceptance criteria:** Smooth, quiet lockup to 100% rated clamping force with zero banging; clean lube reaching every toggle pin; mold-height motor runs evenly without binding.
  - **Red flags:** Sloppy/dry rusted toggle pins, sheared grease lines, uneven tie-bar tonnage balance (> 5% spread), or hydraulic clamp pressure drop during hold.
  - **Tools:** Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`IMM-06` — Hydraulic/electric ejector & core-pull circuits** `MAJOR` · `Power ON`
  - **How to check:** Cycle ejector forward/back across full stroke at slow and fast speeds; verify position transducer readout and zero seal leakage. Confirm installed hydraulic/pneumatic core-pull valves and quick couplings.
  - **Acceptance criteria:** Smooth ejector stroke with accurate zero/end-position readout; core-pull solenoid valves present and leak-free.
  - **Red flags:** Leaking ejector cylinder rod seal, broken linear potentiometer, or stripped core-pull valves previously listed as included.
  - **Tools:** Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 3. Injection Unit: Screw, Barrel, Check Ring & Heater Zones

*Screw, barrel, and non-return valve (check ring) wear is a EUR 5,000–25,000 repair depending on tonnage and bimetallic spec.*

- [ ] **`IMM-07` — Barrel heating zones, thermocouples & thermal uniformity** `CRITICAL` · `Power ON`
  - **How to check:** Heat barrel and nozzle zones to 200 °C (if safe/permitted). Measure heater-band current draw with clamp-on ammeter and check barrel exterior temperatures with thermal camera/IR thermometer against controller setpoints.
  - **Acceptance criteria:** All zones heat steadily and stabilize within +/- 2 °C of setpoint; balanced amp draw per band; intact insulation jackets and thermocouple wiring.
  - **Red flags:** Dead heater bands or blown solid-state relays (SSRs), runaway temperature zone, broken nozzle thermocouple, or heavy burnt plastic encrusted under guards.
  - **Tools:** IR thermometer / thermal camera (essential for heater bands, manifolds & drives), Digital clamp-on ammeter & multimeter
  - **Measured value:** `______________` **°C**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`IMM-08` — Check-ring (non-return valve) leak-back & screw/barrel wear test** `DEAL-BREAKER` · `Under Load / Test Cut`
  - **How to check:** If plasticizing under power is permitted (or inspect pulled screw): perform a dynamic nozzle-blocked or cushion-hold test at moderate injection pressure (800–1000 bar) and watch screw forward creep rate; also inspect feed throat for scoring or water cooling blockage.
  - **Acceptance criteria:** Minimal screw forward bleed during hold (check ring sealing tightly); consistent dosing recovery time; dry clean feed throat with working cooling jacket.
  - **Red flags:** Rapid screw bottoming-out under hold pressure (worn check ring or scored barrel bore), loud grinding during screw rotation, or drooling/damaged nozzle seat.
  - **Tools:** Inspection flashlight
  - **Measured value:** `______________` **mm/s**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`IMM-09` — Injection sled carriage, nozzle contact force & hydraulic/electric screw drive** `CRITICAL` · `Power ON`
  - **How to check:** Move entire injection carriage forward/back on its guide bars; inspect linear rails, nozzle centering to fixed platen bore, and listen to screw-rotation motor (hydraulic motor or electric servo + belt/gearbox) and injection ballscrews (on electric machines).
  - **Acceptance criteria:** Smooth carriage movement with aligned nozzle contact; quiet screw drive; on all-electric IMMs, clean quiet high-load injection ballscrews with zero clicking.
  - **Red flags:** Weeping injection carriage cylinders, misaligned nozzle hitting mold sprue bushing, or knocking all-electric injection ballscrew (very costly EUR 10,000–30,000 repair!).
  - **Tools:** Machinist stethoscope or vibration pen, Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 4. Hydraulics / Servo-Drives, Oil Quality & Cooling Water Manifolds

*Clean hydraulic oil and unscaled cooling circuits are the lifeblood of stable molding cycles.*

- [ ] **`IMM-10` — Hydraulic oil clarity, pump acoustics, valves & hose condition** `CRITICAL` · `Power ON`
  - **How to check:** Inspect oil tank sight glass (and pull a small sample if allowed), check return/pressure filter clog indicators, listen to variable-displacement/servo pump under pressure, and inspect proportional manifolds and hoses for seepage.
  - **Acceptance criteria:** Clear straw/amber oil with zero water cloudiness or burnt odor; quiet pump at full pressure; oil cooler holds oil at 38–45 °C; dry manifolds and supple hoses.
  - **Red flags:** Dark burnt/varnished or milky oil (leaking oil-water heat exchanger!), screaming pump cavitation, or heavy oil pooling in machine drip tray.
  - **Tools:** Clean oil sample bottle & flashlight, IR thermometer / thermal camera (essential for heater bands, manifolds & drives)
  - **Measured value:** `______________` **°C**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`IMM-11` — Cooling water manifolds, heat exchanger & central lubrication** `MAJOR` · `Power ON`
  - **How to check:** Inspect mold cooling water batteries (flowmeters/rotameters, brass/stainless blocks) for lime scale or cracked sight tubes; verify central automatic lubrication pump cycles cleanly to platens/toggles.
  - **Acceptance criteria:** Clear readable flowmeters without leaks; functional auto-lube pump with full reservoir and clean distributor blocks.
  - **Red flags:** Severely calcified/plugged oil cooler or feed-throat cooling passage, leaking manifold blocks, or empty lube reservoir.
  - **Tools:** Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 5. Controller, Electrical Cabinet, Safety Interlocks & Robot Interface

*Verify EN ISO 20430 triple safety redundancy (electrical, hydraulic, mechanical drop-bar) and EUROMAP automation readiness.*

- [ ] **`IMM-12` — Operator gate safety interlocks (electrical, hydraulic & mechanical drop-bar)** `DEAL-BREAKER` · `Power ON`
  - **How to check:** Open front and rear operator safety gates and verify dual electrical limit switches, hydraulic safety dump valve actuation, and mechanical safety ratchet/drop-bar engagement (on larger machines). Check nozzle guard and purge shield interlocks.
  - **Acceptance criteria:** All redundant safety circuits open cleanly and prevent clamp close / injection; E-stop buttons drop motor & heater contactors immediately.
  - **Red flags:** Bypassed gate limit switches, missing mechanical drop-bar or purge shield, or faulty safety PLC diagnostics.
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`IMM-13` — Electrical cabinet, servo inverters (on electric/hybrid) & HMI** `CRITICAL` · `Power OFF`
  - **How to check:** Inspect electrical cabinet, SSR bank, transformer taps, cooling fans/A/C, and servo drive DC-bus status. Test HMI screen clarity, touch/keys, USB/network mold-recipe backup, and hot-runner controller zones (if integrated).
  - **Acceptance criteria:** Clean dry cabinet with working A/C/fans; responsive HMI with clean recipe I/O; zero thermal scorching on heater contactors.
  - **Red flags:** Overheated/charred heater contactors, dead cabinet A/C on all-electric IMM (rapidly kills expensive servo drives), or dim unreadable proprietary screen.
  - **Tools:** Inspection flashlight, IR thermometer / thermal camera (essential for heater bands, manifolds & drives)
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`IMM-14` — EUROMAP 67 / 12 robot interface & integrated linear robot (if equipped)** `MAJOR` · `Power ON`
  - **How to check:** Verify EUROMAP 67 (or 12) Harting connector presence and active PLC option. If a top-entry linear robot (Wittmann, Sepro, Engel Viper, KraussMaffei) is included, jog X/Y/Z axes, test vacuum circuits, and inspect wrist pneumatics.
  - **Acceptance criteria:** Working robot handshake and smooth, quiet robot servo axes with zero backlash/belt fray.
  - **Red flags:** Missing EUROMAP 67 interface (expensive OEM retrofit), worn robot timing belts/racks, or missing robot safety cage interlocks.
  - **Tools:** Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 6. Dry / Wet Cycle Verification & Ancillaries / Rigging Audit

*Run continuous cycles to confirm thermal and repeatability stability, and lock down all peripherals included in the contract.*

- [ ] **`IMM-15` — Continuous dry-cycle (or mold test) repeatability & acoustic check** `CRITICAL` · `Under Load / Test Cut`
  - **How to check:** Run at least 20–30 continuous dry cycles (or production cycles if mold is mounted) at normal production speed/pressure. Watch cycle-time consistency, clamp open/close smoothness, and position transducer curves.
  - **Acceptance criteria:** Cycle time repeats within <= +/- 0.05 s; smooth deceleration ramps without hydraulic hammer; zero alarm triggers during continuous run.
  - **Red flags:** Hydraulic hammering on clamp opening/closing, drifting linear position sensors, or pump/drive overheating within 15 minutes.
  - **Measured value:** `______________` **s**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`IMM-16` — Included peripherals (dryer, hopper loader, TCU, conveyor) & rigging audit** `MAJOR` · `Power OFF`
  - **How to check:** Itemize included peripherals (material dryer, hopper loader, mold temperature controllers, granulator, conveyor, anti-vibration pads). Confirm total machine weight, center of gravity, crane lifting points, and whether hydraulic oil will be drained before transport.
  - **Acceptance criteria:** Signed peripheral list with serial numbers/photos; verified floor load, door width, and lifting beam capacity.
  - **Red flags:** Peripherals pictured in sales listing excluded at loading; missing crane rigging bars for heavy clamping units.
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

- **Primary Category:** [Used Injection Moulding Machinery on WeSellMachines.com](https://www.wesellmachines.com/plastic-processing-machinery/injection-moulding-machinery/)
- **Parent Category:** [All Plastic Processing Machinery](https://www.wesellmachines.com/plastic-processing-machinery/)
- **Independent Machine Appraisal & On-Site Inspection:** [WeSellMachines.com Machine Appraisal](https://www.wesellmachines.com/machine-appraisal/)
- **Checklist Author:** [inż. Marcin Białczyk](https://www.wesellmachines.com/marcin-bialczyk/) — WeSellMachines.com (Spartacus Machinery Sp. z o.o.)
