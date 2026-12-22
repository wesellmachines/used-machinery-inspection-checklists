# Used CNC Lathe & Turning Center Pre-Purchase Inspection Checklist

> Engineering pre-purchase inspection protocol for used slant-bed and flat-bed CNC lathes and multi-axis turning centers (with live tooling, C/Y-axis, sub-spindle, or bar feeder). Focuses on headstock spindle runout, turret indexing/crash alignment, tailstock concentricity, chuck hydraulics, and guideway wear.

**Interactive Mobile & Printable PDF Version:** [https://wesellmachines.github.io/used-machinery-inspection-checklists/?checklist=cnc-lathe-turning-center](https://wesellmachines.github.io/used-machinery-inspection-checklists/?checklist=cnc-lathe-turning-center)

## Audit Metadata

| Field | Value |
|---|---|
| **Author & Technical Sign-Off** | [inż. Marcin Białczyk](https://www.wesellmachines.com/marcin-bialczyk/) — Lead Industrial Machinery Engineer & Founder, [WeSellMachines.com (Spartacus Machinery Sp. z o.o.)](https://www.wesellmachines.com/) |
| **Machine Category** | Metalworking — [Used CNC Lathes & Turning Centers on WeSellMachines.com](https://www.wesellmachines.com/metal-processing-machinery/lathes/) |
| **Checkpoints** | 18 engineering checks (5 deal-breakers) across 6 sections |
| **Estimated Field Duration** | ~120 minutes (Power ON required for full audit) |
| **Version / Updated** | v1.0.0 (2026-12-23) |
| **License** | CC-BY-4.0 (Attribution required — link to WeSellMachines.com) |

### Applicable Standards & Typical Brands

- **Standards:** ISO 13041-1 / ISO 13041-4 (Test conditions for numerically controlled turning machines and turning centres); ISO 13041-6 (Accuracy of a finished test piece); ISO 230-2 (Axis positioning accuracy and repeatability); EN ISO 23125 (Safety of turning machines); EN 60204-1 (Electrical equipment of industrial machines)
- **Typical OEMs:** DMG MORI (Gildemeister), Mazak, Okuma, DN Solutions (Doosan), Index / Traub, Nakamura-Tome, Haas, Biglia, Goodway, Hyundai WIA

### Required Field Inspection Tools

- [ ] 0.001 mm dial test indicator (DTI) with rigid magnetic base
- [ ] Ground cylindrical test bar (300 mm)
- [ ] Coaxial indicator (for turret-to-spindle alignment)
- [ ] Outside micrometer (25–75 mm) for test-turn taper check
- [ ] Machinist stethoscope or vibration pen
- [ ] IR thermometer / thermal camera
- [ ] Digital multimeter & inspection flashlight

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

## 1. Documentation, Identity & Operating History

*Confirm machine configuration (bar capacity, chuck size, C/Y-axis options, sub-spindle), true operating hours, and CNC software backups.*

- [ ] **`LAT-01` — Nameplate, serial number, CE documentation & machine configuration** `DEAL-BREAKER` · `Documentation`
  - **How to check:** Verify OEM nameplate against CE Declaration of Conformity, control option sheet, and advertised specs (swing over bed, turning length, bar bore, spindle nose A2-6/A2-8).
  - **Acceptance criteria:** Exact match on serial number, build year, electrical supply, and installed hardware/software options.
  - **Red flags:** Unverified build year, missing CE conformity for EU deployment, or advertised Y-axis/C-axis options absent in CNC parameter options.
  - **Tools:** Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`LAT-02` — CNC hour counters, alarm history & SRAM/parameter backups** `CRITICAL` · `Power ON`
  - **How to check:** Check Power-On and Cutting hours in CNC diagnostics; review alarm log for turret clamp, spindle drive, or servo overload faults; confirm electrical schematics and parameter backup exist.
  - **Acceptance criteria:** Consistent hour ratios matching physical wear; complete wiring diagrams and verified NC/PLC parameter backup on hand.
  - **Red flags:** Repeated turret collision or spindle inverter alarms, missing electrical prints, or weak/expired absolute encoder batteries.
  - **Measured value:** `______________` **hrs**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 2. Main Spindle, Hydraulic Chuck & Sub-Spindle

*Headstock bearing condition and chuck clamping reliability directly determine roundness, surface finish, and operator safety.*

- [ ] **`LAT-03` — Main spindle nose radial & axial runout** `DEAL-BREAKER` · `Power OFF`
  - **How to check:** Remove chuck (if feasible) or clean chuck mounting register/reference band. Measure radial runout and axial camming with 0.001 mm DTI while rotating spindle by hand; check radial lift using light leverage.
  - **Acceptance criteria:** Spindle nose radial runout <= 0.003–0.005 mm; axial play <= 0.005 mm; zero perceptible bearing lift.
  - **Red flags:** Runout > 0.010 mm, noticeable axial end-play (worn thrust bearings), or crash-dented spindle flange.
  - **Tools:** 0.001 mm dial test indicator (DTI) with rigid magnetic base
  - **Measured value:** `______________` **µm**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`LAT-04` — Spindle acoustics, gearbox shifting & thermal stability** `DEAL-BREAKER` · `Power ON`
  - **How to check:** Run spindle from 300 RPM to 100% max RPM in steps (test both low and high gear ranges if equipped with a gearbox). Monitor bearing sound with stethoscope and housing temperature after 15 minutes.
  - **Acceptance criteria:** Smooth, quiet transition across all RPMs and gear ranges; front bearing temperature stabilizes <= 15 °C above ambient; belt/drive free of whipping.
  - **Red flags:** Growling/whining bearings above 2,500 RPM, grinding gearbox shift, or rapid front-bearing overheating > 55 °C.
  - **Tools:** Machinist stethoscope or vibration pen, IR thermometer / thermal camera
  - **Measured value:** `______________` **°C**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`LAT-05` — Hydraulic chuck, drawtube cylinder & clamping pressure** `CRITICAL` · `Power ON`
  - **How to check:** Inspect chuck jaws, master jaw serrations, and body for crash damage. Cycle foot pedal open/close multiple times, test pressure regulator adjustment (5–30 bar), and verify chuck-clamp confirmation switches.
  - **Acceptance criteria:** Smooth full-stroke jaw movement with zero sticking; steady pressure gauge reading; spindle interlock prevents rotation when chuck is unclamped or at stroke limit.
  - **Red flags:** Excessive master-jaw bell-mouthing/play, oil spray from rear rotating hydraulic union, or disabled chuck-open safety interlock.
  - **Tools:** Inspection flashlight
  - **Measured value:** `______________` **bar**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`LAT-06` — Sub-spindle alignment & synchronous handoff (if equipped)** `CRITICAL` · `Power ON`
  - **How to check:** If equipped with a sub-spindle, sweep coaxial alignment between main spindle and sub-spindle with DTI and test synchronized RPM handoff (M-code sync) and part ejector.
  - **Acceptance criteria:** Coaxiality within <= 0.015 mm; smooth synchronized rotation without phase-error alarms.
  - **Red flags:** Misalignment > 0.030 mm (previous part-transfer crash), noisy sub-spindle bearings, or faulty B-axis ballscrew.
  - **Tools:** 0.001 mm dial test indicator (DTI) with rigid magnetic base
  - **Measured value:** `______________` **µm**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 3. Tool Turret, Live Tooling & Alignment

*Turrets take the brunt of programming crashes. A knocked-out-of-alignment turret or worn Curvic coupling causes taper and drill breakage.*

- [ ] **`LAT-07` — Turret indexing, Curvic coupling & clamping repeatability** `DEAL-BREAKER` · `Power ON`
  - **How to check:** Index through every station in both CW and CCW directions. Mount DTI on chuck/spindle against a turret boring-bar pocket, index away and back 5 times, and measure repeatability.
  - **Acceptance criteria:** Crisp, quiet indexing and clamping without banging or hunting; indexing repeatability <= 0.005–0.010 mm; zero play when pushing turret radially.
  - **Red flags:** Slamming/overshooting turret stations, hydraulic clamp oil leaks, cracked VDI/BMT mounting faces, or repeatability worse than 0.020 mm.
  - **Tools:** 0.001 mm dial test indicator (DTI) with rigid magnetic base
  - **Measured value:** `______________` **µm**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`LAT-08` — Turret-to-spindle center height & bore coaxiality** `CRITICAL` · `Power OFF`
  - **How to check:** Mount a coaxial indicator or DTI in the main spindle and sweep at least two opposite ID boring-bar sockets (VDI or BMT) at X0 (and Y0 if Y-axis equipped).
  - **Acceptance criteria:** Centerline offset <= 0.020 mm across checked stations; turret disk perpendicular to Z-axis.
  - **Red flags:** Consistent > 0.050 mm Y-height drop or tilted turret disk (classic sign of unaligned turret crash or sheared taper pins).
  - **Tools:** Coaxial indicator (for turret-to-spindle alignment), 0.001 mm dial test indicator (DTI) with rigid magnetic base
  - **Measured value:** `______________` **µm**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`LAT-09` — Live tooling drive & C-axis brake/contouring (if equipped)** `CRITICAL` · `Power ON`
  - **How to check:** Engage live-tool clutch across 2–3 driven stations from 500 to max live-tool RPM. Engage C-axis positioning and spindle disk brake; test holding rigidity.
  - **Acceptance criteria:** Clean clutch engagement without grinding; quiet bevel-gear drive at max live RPM; C-axis locks rigidly without servo hunting.
  - **Red flags:** Metallic rattling in turret drive coupling, overheating turret housing, or C-axis encoder/brake alarms.
  - **Tools:** Machinist stethoscope or vibration pen
  - **Measured value:** `______________` **RPM**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 4. X/Z/Y Guideways, Ballscrews & Tailstock

*Turning centers experience heavy wear near the chuck end of Z-axis and in the primary X-axis cutting zone.*

- [ ] **`LAT-10` — X and Z axis backlash & chuck-zone wear check** `DEAL-BREAKER` · `Power ON`
  - **How to check:** Measure reversal backlash on X and Z (and Y if equipped) with 0.001 mm DTI both near the chuck (primary wear zone) and near the tailstock end.
  - **Acceptance criteria:** Backlash <= 0.005–0.010 mm on X (radial) and <= 0.010 mm on Z; no significant difference between chuck end and tailstock end.
  - **Red flags:** X-axis backlash > 0.015 mm (doubles on part diameter -> > 0.030 mm error!), uneven wear near chuck, or stick-slip on box ways.
  - **Tools:** 0.001 mm dial test indicator (DTI) with rigid magnetic base
  - **Measured value:** `______________` **µm**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`LAT-11` — Way covers, guideways & Z-axis parallelism** `CRITICAL` · `Power OFF`
  - **How to check:** Inspect X/Z telescopic covers and wiper blades; expose ways where possible to inspect for scoring and oil film; check servo load % across full stroke.
  - **Acceptance criteria:** Intact wipers, smooth unscored ways with continuous oil film, steady low servo torque across travel.
  - **Red flags:** Deep scoring on front box way, rusted linear rails under torn covers, or high servo current spikes.
  - **Tools:** Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`LAT-12` — Tailstock quill hydraulic thrust, taper & concentricity** `MAJOR` · `Power ON`
  - **How to check:** Cycle tailstock body positioning and hydraulic quill advance/retract. Inspect Morse taper bore for galling and sweep quill OD/center alignment against main spindle.
  - **Acceptance criteria:** Smooth quill stroke with adjustable pressure holding steady; taper clean; alignment within <= 0.020–0.030 mm.
  - **Red flags:** Leaking tailstock cylinder, seized quill lock, spun-center damage inside Morse taper, or loose base clamp.
  - **Tools:** 0.001 mm dial test indicator (DTI) with rigid magnetic base
  - **Measured value:** `______________` **µm**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 5. Hydraulics, Lubrication, Electrical Cabinet & Bar Feeder

*Inspect hydraulic power pack, centralized lube, CNC electronics, and automation peripherals.*

- [ ] **`LAT-13` — Hydraulic power unit, oil condition & hose integrity** `MAJOR` · `Power ON`
  - **How to check:** Check hydraulic tank oil level, color/clarity, system pressure, oil temperature after 20 min runtime, and inspect all flexible hoses for cracks or weeping fittings.
  - **Acceptance criteria:** Clear amber oil (not milky/dark burnt), steady system pressure (typically 40–50 bar), oil temperature < 50 °C, dry manifold and hoses.
  - **Red flags:** Milky oil (coolant contamination), loud cavitating hydraulic pump, or weeping turret/chuck solenoid block.
  - **Tools:** IR thermometer / thermal camera, Inspection flashlight
  - **Measured value:** `______________` **bar**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`LAT-14` — Way lubrication, coolant system & chip conveyor** `MAJOR` · `Power ON`
  - **How to check:** Trigger central lube pump and confirm pressure build/flow; test high-pressure/flood coolant pumps through turret nozzles; run chip conveyor in forward and reverse.
  - **Acceptance criteria:** Clean way oil reaching all slides; turret coolant ports unobstructed; chip conveyor belt/auger tracks cleanly.
  - **Red flags:** Blocked way-lube metering valves, burnt coolant pump seals, or damaged conveyor hinge belt.
  - **Tools:** Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`LAT-15` — Electrical cabinet, drives, safety interlocks & tool setter** `CRITICAL` · `Power ON`
  - **How to check:** Inspect cabinet cleanliness, cooling fans, drive status LEDs, door interlock switch, chuck-guard safety glass, and test swing-down tool presetter arm (if equipped).
  - **Acceptance criteria:** Clean dry cabinet with working fans/A/C; functioning door interlock and E-stop; tool presetter triggers repeatably in X and Z.
  - **Red flags:** Coolant/oil ingress inside cabinet, bypassed door switches, cracked safety glass, or dead presetter probe.
  - **Tools:** Digital multimeter & inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`LAT-16` — Bar feeder / parts catcher interface (if included)** `STANDARD` · `Power ON`
  - **How to check:** Verify bar feeder alignment to spindle bore, guide channel set inventory, pusher movement, and CNC handshake signals (M-codes, end-of-bar signal). Cycle parts catcher.
  - **Acceptance criteria:** Smooth bar advance and retraction without vibration; parts catcher extends/retracts cleanly without colliding with chuck.
  - **Red flags:** Missing guide channels/spindle liners (expensive OEM sets), bent pusher rod, or disconnected CNC interface.
  - **Tools:** Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 6. Live Test Turn, Tooling Inventory & Rigging

*Verify real cutting geometry (taper, roundness, surface finish) and lock down the included tooling package.*

- [ ] **`LAT-17` — Test turn: cylindricity, taper & surface finish (ISO 13041-6)** `CRITICAL` · `Under Load / Test Cut`
  - **How to check:** Chuck a ~Ø50 × 150 mm aluminum or free-machining steel bar unsupported (no tailstock). Take a light finish pass (0.25 mm DOC) over 100 mm length and measure front vs. rear diameter with a micrometer.
  - **Acceptance criteria:** Taper <= 0.010 mm over 100 mm; roundness <= 0.005 mm; uniform glossy finish free of chatter or feed marks.
  - **Red flags:** Severe taper > 0.030 mm/100 mm (misaligned headstock or worn bed), spiral chatter (spindle bearing play), or dimensional drift between identical passes.
  - **Tools:** Outside micrometer (25–75 mm) for test-turn taper check
  - **Measured value:** `______________` **µm**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`LAT-18` — Included static/driven toolholders, chucks & transport prep** `MAJOR` · `Power OFF`
  - **How to check:** Count and photograph all included VDI/BMT static and driven holders (driven holders cost EUR 1,200–3,000 each!), collet chucks, soft/hard jaws, steady rest, and confirm rigging weight/dimensions.
  - **Acceptance criteria:** Signed itemized list of driven/static holders, chucks, and steady rests; oil/coolant drain plan and lifting lugs verified.
  - **Red flags:** Ambiguous 'tooling as seen' verbal promises without itemized inventory; missing lifting eyebolts or shipping brackets.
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

- **Primary Category:** [Used CNC Lathes & Turning Centers on WeSellMachines.com](https://www.wesellmachines.com/metal-processing-machinery/lathes/)
- **Parent Category:** [All Metal Processing Machinery](https://www.wesellmachines.com/metal-processing-machinery/)
- **Engineering Buying Guide:** [Buyer's Guide: How to Choose the Right CNC Lathe for Your Shop](https://www.wesellmachines.com/news/buyers-guide-how-to-choose-the-right-cnc-lathe-for-your-shop/)
- **Independent Machine Appraisal & On-Site Inspection:** [WeSellMachines.com Machine Appraisal](https://www.wesellmachines.com/machine-appraisal/)
- **Checklist Author:** [inż. Marcin Białczyk](https://www.wesellmachines.com/marcin-bialczyk/) — WeSellMachines.com (Spartacus Machinery Sp. z o.o.)
