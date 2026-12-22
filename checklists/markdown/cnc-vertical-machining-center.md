# Used CNC Vertical Machining Center (VMC) Pre-Purchase Inspection Checklist

> Field engineering audit protocol for used 3-axis, 4-axis, and 5-axis vertical machining centers (BT40/SK40/HSK-A63). Covers spindle runout & drawbar force, linear guideways & ballscrew backlash, ATC reliability, CNC parameter backups, and live cutting verification.

**Interactive Mobile & Printable PDF Version:** [https://wesellmachines.github.io/used-machinery-inspection-checklists/?checklist=cnc-vertical-machining-center](https://wesellmachines.github.io/used-machinery-inspection-checklists/?checklist=cnc-vertical-machining-center)

## Audit Metadata

| Field | Value |
|---|---|
| **Author & Technical Sign-Off** | [inż. Marcin Białczyk](https://www.wesellmachines.com/marcin-bialczyk/) — Lead Industrial Machinery Engineer & Founder, [WeSellMachines.com (Spartacus Machinery Sp. z o.o.)](https://www.wesellmachines.com/) |
| **Machine Category** | Metalworking — [Used Vertical Machining Centers on WeSellMachines.com](https://www.wesellmachines.com/metal-processing-machinery/vertical-machining-centers/) |
| **Checkpoints** | 23 engineering checks (4 deal-breakers) across 7 sections |
| **Estimated Field Duration** | ~120 minutes (Power ON required for full audit) |
| **Version / Updated** | v1.0.0 (2026-12-23) |
| **License** | CC-BY-4.0 (Attribution required — link to WeSellMachines.com) |

### Applicable Standards & Typical Brands

- **Standards:** ISO 10791-1 / ISO 10791-2 (Test conditions for machining centres — geometric tests); ISO 10791-7 (Accuracy of finished test pieces); ISO 230-2 (Positioning accuracy and repeatability of numerically controlled axes); EN 60204-1 (Electrical equipment of industrial machines); EU Machinery Directive 2006/42/EC (CE compliance)
- **Typical OEMs:** DMG MORI, Mazak, Haas, Hermle, Makino, DN Solutions (Doosan), Okuma, Brother, Fanuc Robodrill, Hurco

### Required Field Inspection Tools

- [ ] 0.001 mm dial test indicator (DTI) with rigid magnetic base
- [ ] Certified spindle test arbor (BT40 / SK40 / HSK-A63)
- [ ] Spindle drawbar pull-force gauge (if available)
- [ ] Granite or precision master square (300 mm)
- [ ] Digital multimeter & IR thermometer / thermal camera
- [ ] Machinist stethoscope or vibration analyzer pen
- [ ] Inspection flashlight & telescoping mirror
- [ ] Feeler gauge set (0.02–1.00 mm)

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

## 1. Documentation, Identity & Hour Counters

*Verify machine provenance, true operating history, legal CE compliance, and availability of electrical schematics and CNC parameter backups before touching the controls.*

- [ ] **`VMC-01` — Nameplate, serial number & CE Declaration of Conformity** `DEAL-BREAKER` · `Documentation`
  - **How to check:** Cross-check the riveted OEM nameplate (model, serial number, manufacture year, mass, kVA, voltage/frequency) against the invoice, CE Declaration of Conformity, and CNC system info screen.
  - **Acceptance criteria:** Serial number and year match across frame plate, electrical cabinet, documentation, and CNC controller; valid EU CE documentation for post-1995 EU operation.
  - **Red flags:** Missing or freshly riveted nameplate, mismatched manufacturing year vs. controller build date, non-CE gray-market import lacking safety interlocks.
  - **Tools:** Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`VMC-02` — Power-on hours vs. spindle cutting hours ratio** `MAJOR` · `Power ON`
  - **How to check:** Read internal CNC timers (Power-On, Cycle/Run Time, Spindle On Time) in Heidenhain, Fanuc, Siemens, or Mazatrol diagnostics. Compare with stated shift history.
  - **Acceptance criteria:** Consistent ratio (typically spindle hours are 25–55% of power-on hours in job shops); counters match visible physical wear on table, door seals, and pendant keys.
  - **Red flags:** Counters reset to zero after board replacement without service logs, or >25,000 spindle hours on an original high-speed spindle with no rebuild invoice.
  - **Measured value:** `______________` **hrs**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`VMC-03` — CNC parameters, PLC ladder & OEM electrical schematics** `CRITICAL` · `Documentation`
  - **How to check:** Verify presence of machine-specific paper/PDF wiring diagrams, hydraulic/pneumatic schematics, and a verified backup of SRAM/NC parameters, pitch error compensation tables, and PLC program.
  - **Acceptance criteria:** Complete electrical schematics matching cabinet terminal tags plus a recent readable parameter backup (USB/CF/hardcopy).
  - **Red flags:** Missing electrical diagrams on older Fanuc/Siemens/Heidenhain controls or dead backup batteries with no saved SRAM/pitch-error tables.
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`VMC-04` — Maintenance records, crash history & ballbar reports** `MAJOR` · `Documentation`
  - **How to check:** Inspect OEM service reports, spindle replacement invoices, alarm history log in the CNC control, and any Renishaw QC20 ballbar or laser interferometry certificates.
  - **Acceptance criteria:** Documented preventive maintenance; alarm log shows no recurring servo overload, encoder fault, or spindle drive overcurrent errors.
  - **Red flags:** Repeated Z-axis collision alarms, frequent servo amp swaps, or freshly cleared alarm history right before inspection.
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 2. Spindle, Taper, Bearings & Drawbar

*The spindle is the highest single-item repair risk on a VMC (EUR 6,000–25,000+ for high-speed or HSK cartridges). Inspect taper geometry, thermal behavior, acoustics, and clamping force thoroughly.*

- [ ] **`VMC-05` — Spindle taper condition & radial runout (test arbor)** `DEAL-BREAKER` · `Power OFF`
  - **How to check:** Clean spindle taper and certified 300 mm test arbor thoroughly. Measure radial runout with a 0.001 mm DTI at the spindle nose and at 300 mm projection while rotating spindle slowly by hand.
  - **Acceptance criteria:** Runout <= 0.003–0.005 mm at nose and <= 0.010–0.015 mm at 300 mm (per ISO 10791-1). Taper free of fretting corrosion, galling, or drive-key impact marks.
  - **Red flags:** Blue heat discoloration, heavy fretting rings, damaged drive dogs (evidence of major crash), or nose runout > 0.010 mm.
  - **Tools:** 0.001 mm dial test indicator (DTI) with rigid magnetic base, Certified spindle test arbor (BT40 / SK40 / HSK-A63)
  - **Measured value:** `______________` **µm**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`VMC-06` — Spindle bearing acoustics & vibration across RPM ramp** `DEAL-BREAKER` · `Power ON`
  - **How to check:** Run spindle warm-up in 20% steps from 500 RPM up to 100% rated RPM (holding 3–5 min at each step). Listen with a machinist stethoscope on the lower and upper bearing housings.
  - **Acceptance criteria:** Smooth, uniform hum across full speed range; no rhythmic knocking, metallic whining, grinding, or harmonic rumble at max RPM.
  - **Red flags:** High-pitched shriek above 60% RPM, rumbling on coast-down, or rapid vibration increase indicating brinelled/spalled angular-contact bearings.
  - **Tools:** Machinist stethoscope or vibration analyzer pen
  - **Measured value:** `______________` **RPM**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`VMC-07` — Spindle thermal stabilization & chiller operation** `CRITICAL` · `Power ON`
  - **How to check:** After 15–20 minutes at 70–80% rated RPM, measure spindle nose housing temperature with an IR thermometer/thermal camera and verify oil-chiller setpoint tracking.
  - **Acceptance criteria:** Housing temperature stabilizes <= 10–15 °C above ambient (typically < 42 °C); spindle chiller holds oil within +/- 1 °C of ambient/setpoint.
  - **Red flags:** Rapid temperature climb > 50 °C within minutes (bearing preload failure or blocked oil-air lubrication), or non-functioning spindle chiller.
  - **Tools:** Digital multimeter & IR thermometer / thermal camera
  - **Measured value:** `______________` **°C**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`VMC-08` — Drawbar retention force & air-blast taper cleaning** `CRITICAL` · `Power ON`
  - **How to check:** Measure clamping force with a pull-force gauge (if available) or observe tool clamp/unclamp crispness and confirm high-pressure air blast activates during unclamping.
  - **Acceptance criteria:** Pull force within OEM spec (typically 8–12 kN for BT40/SK40, 14–18 kN for HSK-A63); crisp dry air blast with zero water/oil mist.
  - **Red flags:** Clamping force < 70% of OEM spec (fatigued Belleville washers), sluggish unclamp cylinder, or wet/rusty air blowing through the taper.
  - **Tools:** Spindle drawbar pull-force gauge (if available)
  - **Measured value:** `______________` **kN**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`VMC-09` — Through-spindle coolant (TSC) rotary union check** `MAJOR` · `Power ON`
  - **How to check:** If equipped with TSC (20–70 bar), run a coolant-through toolholder at full pressure and inspect the rotary union drain tube at the top of the spindle head.
  - **Acceptance criteria:** Stable pressure reading at gauge; rotary union drain tube emits at most occasional drops during pressure transitions, never a continuous stream.
  - **Red flags:** Steady coolant stream from rotary union leak line (risk of coolant ingress into spindle bearings!), or high-pressure pump failing to hold rated bar.
  - **Tools:** Inspection flashlight & telescoping mirror
  - **Measured value:** `______________` **bar**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 3. Axes, Guideways, Ballscrews & Table Geometry

*Assess mechanical wear, backlash, positioning repeatability, and structural crashes across X, Y, Z (and rotary A/B/C axes if present).*

- [ ] **`VMC-10` — Telescopic way covers, wipers & linear guideway / box-way surface** `CRITICAL` · `Power OFF`
  - **How to check:** Jog axes to full travel limits and inspect way cover alignment, wiper seals, and exposed linear rails/ballscrews (open inspection plates where possible).
  - **Acceptance criteria:** Way covers glide quietly without binding; wipers intact; rails/box-ways carry clean oil film with no scoring, rust pitting, or flaking chrome.
  - **Red flags:** Bent/scraping way covers, missing wipers allowing chips onto ballscrews, dry/rusty linear rails, or heavy scoring on box-way Turcite/ground surfaces.
  - **Tools:** Inspection flashlight & telescoping mirror
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`VMC-11` — X, Y, Z axis reversal backlash & lost motion** `DEAL-BREAKER` · `Power ON`
  - **How to check:** Mount 0.001 mm DTI on spindle head touching table/block. Jog in 0.001–0.010 mm increments in one direction, zero DTI, then reverse direction by 0.010 mm and read actual movement. Repeat at center and ends of travel.
  - **Acceptance criteria:** Measured reversal error <= 0.005–0.010 mm (<= 0.003 mm on linear-scale machines) and consistent across center vs. end of travel.
  - **Red flags:** Backlash > 0.020 mm, stick-slip jumping during 0.001 mm jogs, or artificially high backlash compensation values (> 0.030 mm) hidden in CNC parameters.
  - **Tools:** 0.001 mm dial test indicator (DTI) with rigid magnetic base
  - **Measured value:** `______________` **µm**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`VMC-12` — Axis servo load & drive smoothness over full stroke** `CRITICAL` · `Power ON`
  - **How to check:** Open CNC servo monitor screen and run each axis end-to-end at 10%, 50%, and 100% rapid feed while watching torque/load % and listening to ballscrew nuts and support bearings.
  - **Acceptance criteria:** Smooth, low, consistent servo load (typically < 20–30% on X/Y at steady feed); no localized torque spikes or squealing/growling from ballscrew end bearings.
  - **Red flags:** Load spikes > 50–60% at specific travel zones (bent ballscrew, misaligned gib, seized linear block) or Z-axis brake drop when servo disables.
  - **Measured value:** `______________` **%**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`VMC-13` — Worktable surface flatness, T-slots & spindle tram** `MAJOR` · `Power OFF`
  - **How to check:** Inspect table for deep drill/mill gouges and cracked T-slot edges. Sweep DTI across table in X and Y, and sweep spindle tram on a 200 mm radius circle.
  - **Acceptance criteria:** Table free of structural T-slot cracks; table flatness & tram within <= 0.015 mm over 300 mm (verify leveling before condemning minor twist).
  - **Red flags:** Severe crash divots across clamping area, cracked T-slots, or out-of-tram headstock > 0.04 mm/300 mm indicating unaligned crash repair.
  - **Tools:** 0.001 mm dial test indicator (DTI) with rigid magnetic base, Granite or precision master square (300 mm)
  - **Measured value:** `______________` **µm**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`VMC-14` — 4th / 5th rotary axis backlash & hydraulic/pneumatic brake (if equipped)** `CRITICAL` · `Power ON`
  - **How to check:** If equipped with rotary table or trunnion, test indexing accuracy, clamp/unclamp brake engagement, and measure angular play with a DTI at 150 mm radius under gentle manual torque.
  - **Acceptance criteria:** Zero perceptible play when clamped; smooth indexing with no gear chatter; clean oil level in rotary gearbox.
  - **Red flags:** Audible worm-gear clunk on reversal, weeping rotary seals, or brake failure alarm under cut.
  - **Tools:** 0.001 mm dial test indicator (DTI) with rigid magnetic base
  - **Measured value:** `______________` **µm**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 4. Automatic Tool Changer (ATC) & Chip Management

*ATC downtime is one of the most frequent shop-floor issues on used machining centers. Cycle multiple pockets with real tooling.*

- [ ] **`VMC-15` — ATC arm / carousel cycle test across multiple pockets** `CRITICAL` · `Power ON`
  - **How to check:** Execute at least 15–20 consecutive tool changes across opposite magazine pockets using heavy and light toolholders. Inspect arm grippers, detent springs, and magazine pocket clips.
  - **Acceptance criteria:** Crisp, quiet orientation and arm swing with zero hesitation, double-clunk, or tool-drop wobble; all pocket fingers and springs intact.
  - **Red flags:** Violent slamming of tool arm into spindle taper (cam wear or orientation misalignment), broken plastic/metal magazine pockets, or erratic proximity switch faults.
  - **Tools:** Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`VMC-16` — Chip conveyor, coolant tank & filtration system** `STANDARD` · `Power ON`
  - **How to check:** Run chip conveyor forward and reverse; check hinge-belt/scraper tension, coolant pump pressure, skimmer/filtration, and inspect tank interior for tramp oil/sludge.
  - **Acceptance criteria:** Conveyor runs smoothly without chain skipping or torque-limiter tripping; flood coolant and washdown pumps deliver full flow without shaft-seal leaks.
  - **Red flags:** Jammed or torn conveyor belt, rusted-through coolant tank, or seized coolant pumps.
  - **Tools:** Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 5. CNC Control, Electrical Cabinet & Safety Interlocks

*Evaluate obsolescence risk of drives/boards, thermal stress inside the cabinet, and full compliance of safety circuits.*

- [ ] **`VMC-17` — Electrical cabinet cleanliness, heat-exchanger & component health** `CRITICAL` · `Power OFF`
  - **How to check:** Open main electrical cabinet (lockout/careful with live bus) and inspect drives, relays, wiring ducts, cooling fans, cabinet A/C filters, and DC bus capacitors.
  - **Acceptance criteria:** Dry, oil-free interior; clean cooling filters; working cabinet A/C/heat exchanger; intact wire numbering with no scorched contactors or bypass jumpers.
  - **Red flags:** Oil mist/coolant residue coating PCBs, bypassed safety relays/jumpered door interlocks, burnt smells, bulging capacitors, or obsolete unrepairable proprietary drives.
  - **Tools:** Inspection flashlight, Digital multimeter & IR thermometer / thermal camera
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`VMC-18` — HMI screen, handwheel (MPG), keyboard & data interfaces** `STANDARD` · `Power ON`
  - **How to check:** Test LCD brightness/touch response, every softkey, remote MPG handwheel (X1/X10/X100 pulses), Ethernet/USB/CF program transfer, and probing cycles (Renishaw/Blum if equipped).
  - **Acceptance criteria:** Clear screen with no dead zones, clean pulse response on MPG without skipped steps, working program I/O port.
  - **Red flags:** Dim/failing CRT or cracked touchscreen membrane, erratic MPG pulses (collision risk!), or broken spindle/tool setter probes.
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`VMC-19` — E-stop circuit, door interlocks & safety glass integrity** `CRITICAL` · `Power ON`
  - **How to check:** Verify operator door interlock prevents spindle start with door open (unless in valid setup mode), test E-stop buttons, and inspect polycarbonate viewing window age/clarity.
  - **Acceptance criteria:** All E-stops drop servo enable immediately; safety door switches function per CE/ISO 16090; viewing glass intact and uncracked.
  - **Red flags:** Defeated/taped-over door switches, cracked/delaminated safety glazing (replacement cost EUR 800–2,500), or faulty safety relay module.
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 6. Lubrication, Hydraulics & Pneumatics

*Dry guideways or water-contaminated air kill precision machines quickly. Inspect all auxiliary fluid circuits.*

- [ ] **`VMC-20` — Centralized way/ballscrew lubrication & oil-air spindle lube** `CRITICAL` · `Power ON`
  - **How to check:** Trigger manual lube cycle and inspect pump pressure, metering manifold lines, oil cleanliness (correct ISO VG 68 way oil / grease cartridges), and verify oil reaches rails/nuts.
  - **Acceptance criteria:** Lube pump builds rated pressure and decays normally; clear lines free of gelled/wrong oil; fresh lube film visible on guideways.
  - **Red flags:** Empty reservoir, severed plastic lube tubes behind way covers, hydraulic oil substituted for way oil, or no flow to Z-axis ballscrew.
  - **Tools:** Inspection flashlight & telescoping mirror
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`VMC-21` — Pneumatic FRL unit, pressure switches & hydraulic counterbalance** `MAJOR` · `Power ON`
  - **How to check:** Check compressed air regulator/filter bowl for water/emulsion, listen for air leaks at 6 bar, and inspect hydraulic counterbalance/clamping pack pressure and hose age.
  - **Acceptance criteria:** Dry air filter bowl, steady 6 bar supply with minimal leakage, hydraulic hoses free of cracking/weeping, nitrogen accumulator charged (if used).
  - **Red flags:** Water in air lines (causes spindle bearing corrosion), loud continuous air leaks, or weeping hydraulic cylinders/manifolds.
  - **Tools:** Inspection flashlight
  - **Measured value:** `______________` **bar**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 7. Live Test Cut, Accessories & Rigging Readiness

*Nothing validates a machining center like cutting metal and verifying everything included in the commercial scope before deposit.*

- [ ] **`VMC-22` — Circular interpolation & square-boss test cut (NAS 979 / ISO 10791-7)** `CRITICAL` · `Under Load / Test Cut`
  - **How to check:** If permitted under power, machine a simple aluminum or mild steel test piece (circular bore + outer square + face pass). Inspect surface finish at quadrant transitions (0°/90°/180°/270°) and measure circularity/squareness.
  - **Acceptance criteria:** No visible quadrant reversal marks/steps, uniform chatter-free surface finish, circularity <= 0.015 mm (<= 0.008 mm for precision mold centers).
  - **Red flags:** Pronounced quadrant glitches (servo tuning or mechanical backlash), diagonal chatter waves (spindle bearings), or step lines across face passes (head out of tram).
  - **Tools:** 0.001 mm dial test indicator (DTI) with rigid magnetic base
  - **Measured value:** `______________` **µm**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`VMC-23` — Inventory of included accessories & transport/rigging audit** `MAJOR` · `Power OFF`
  - **How to check:** Itemize included toolholders, vises, probes, oil-mist collector, transformer, leveling pads, and shipping brackets. Measure door/aisle clearances and floor capacity for rigging.
  - **Acceptance criteria:** Written itemized accessory list signed/photographed; shipping brackets present (especially for linear-motor or heavy Z-head machines); clear forklift/crane access.
  - **Red flags:** Probes/rotary tables shown in photos removed prior to loading, missing step-down transformer for export voltage, or crane removal required through roof.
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

- **Primary Category:** [Used Vertical Machining Centers on WeSellMachines.com](https://www.wesellmachines.com/metal-processing-machinery/vertical-machining-centers/)
- **Parent Category:** [All Metal Processing Machinery](https://www.wesellmachines.com/metal-processing-machinery/)
- **Independent Machine Appraisal & On-Site Inspection:** [WeSellMachines.com Machine Appraisal](https://www.wesellmachines.com/machine-appraisal/)
- **Checklist Author:** [inż. Marcin Białczyk](https://www.wesellmachines.com/marcin-bialczyk/) — WeSellMachines.com (Spartacus Machinery Sp. z o.o.)
