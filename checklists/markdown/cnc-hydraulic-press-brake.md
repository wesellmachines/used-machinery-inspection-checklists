# Used Hydraulic & CNC Press Brake Pre-Purchase Inspection Checklist

> Engineering pre-purchase inspection protocol for used synchro-hydraulic and electric CNC press brakes (Y1/Y2 + X/R/Z backgauge + crowning). Covers frame fatigue/cracks, Y1/Y2 repeatability, proportional hydraulics, linear encoders, safety laser curtains (CE EN ISO 12622), and full-length test bends.

**Interactive Mobile & Printable PDF Version:** [https://wesellmachines.github.io/used-machinery-inspection-checklists/?checklist=cnc-hydraulic-press-brake](https://wesellmachines.github.io/used-machinery-inspection-checklists/?checklist=cnc-hydraulic-press-brake)

## Audit Metadata

| Field | Value |
|---|---|
| **Author & Technical Sign-Off** | [inż. Marcin Białczyk](https://www.wesellmachines.com/marcin-bialczyk/) — Lead Industrial Machinery Engineer & Founder, [WeSellMachines.com (Spartacus Machinery Sp. z o.o.)](https://www.wesellmachines.com/) |
| **Machine Category** | Sheet Metal — [Used Metal Bending Machines & Press Brakes on WeSellMachines.com](https://www.wesellmachines.com/metal-processing-machinery/metal-bending-machines/) |
| **Checkpoints** | 16 engineering checks (6 deal-breakers) across 6 sections |
| **Estimated Field Duration** | ~105 minutes (Power ON required for full audit) |
| **Version / Updated** | v1.0.0 (2026-12-23) |
| **License** | CC-BY-4.0 (Attribution required — link to WeSellMachines.com) |

### Applicable Standards & Typical Brands

- **Standards:** EN ISO 12622 (Safety of machine tools — Hydraulic press brakes); EN 60204-1 (Electrical equipment of industrial machines); EU Machinery Directive 2006/42/EC (CE & AOPD optical safety compliance); ISO 4413 (Hydraulic fluid power — general rules and safety requirements)
- **Typical OEMs:** Trumpf, Amada, Bystronic, LVD, SafanDarley, Durma, Ermaksan, Baykal, Haco, Gasparini

### Required Field Inspection Tools

- [ ] Digital angle protractor (0.1° resolution)
- [ ] 0.01 mm dial indicator with magnetic base
- [ ] Precision straightedge (1000 mm) & feeler gauge set
- [ ] Sheet metal test strips (2–3 mm mild steel, 200 mm & full-length)
- [ ] IR thermometer / thermal camera
- [ ] Inspection flashlight & magnifying mirror (for frame throat weld cracks)
- [ ] Steel tape measure & Vernier caliper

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

## 1. Documentation, Tonnage Rating & CE Safety Compliance

*In the EU, bringing a non-compliant press brake into CE/EN ISO 12622 compliance (optical laser guard + stopping-time certificate) can easily add EUR 6,000–12,000.*

- [ ] **`PRB-01` — Nameplate, nominal tonnage, bending length & CE declaration** `DEAL-BREAKER` · `Documentation`
  - **How to check:** Verify nameplate tonnage (kN/tons), working length (mm), throat depth, stroke, daylight opening, stopping time plate, and CE Declaration of Conformity.
  - **Acceptance criteria:** Serial number, tonnage, and year match documentation; valid EU CE documentation and stopping-time test label present.
  - **Red flags:** Missing CE declaration, undocumented modifications to hydraulic safety valves, or ambiguous tonnage rating.
  - **Tools:** Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`PRB-02` — Optical laser safety system (Fiessler / Lazersafe / DSP) & dual foot pedal** `DEAL-BREAKER` · `Power ON`
  - **How to check:** Interrupt the laser beam / light curtain during fast approach with a test rod. Verify immediate ram stop before mute point, box-bending mode function, and 3-position dead-man foot pedal (off / down / panic-stop).
  - **Acceptance criteria:** Fast approach halts immediately on beam break (stopping time within rated ms); panic-press on pedal reverses/stops ram; rear/side light guards interlocked.
  - **Red flags:** Disabled, missing, or unaligned laser guard; bypassed rear safety door; non-compliant 2-position foot switch.
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`PRB-03` — Controller stroke counter, operating hours & parameter backups** `MAJOR` · `Power ON`
  - **How to check:** Read total strokes and pump-on hours in Delem, Cybelec, Esa, Amada, or Trumpf TASC control. Verify electrical/hydraulic diagrams and machine-parameter backup files.
  - **Acceptance criteria:** Reasonable stroke count for age; complete hydraulic + electrical schematics and verified controller backup.
  - **Red flags:** Obsolete CRT control (e.g., early Cybelec DNC 80/880 or Delem DA-24 with dead spares) lacking any parameter backup.
  - **Measured value:** `______________` **hrs**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 2. Structural Frame, Throat, Ram & Bed Geometry

*Chronic overloading or off-center short-part bending permanently bows the bed/ram or cracks C-frame throat welds.*

- [ ] **`PRB-04` — C-frame side-throat fatigue crack inspection** `DEAL-BREAKER` · `Power OFF`
  - **How to check:** Clean and inspect inner radius of both left and right C-frame throats, cylinder mounting brackets, and bed-to-frame welds using a strong flashlight and mirror.
  - **Acceptance criteria:** Smooth, continuous OEM paint/metal with zero hairline cracks, paint flaking along stress lines, or non-OEM re-welds.
  - **Red flags:** Cracked paint or weld repairs at the throat radius or lower bed corners (irreparable structural fatigue — walk away!).
  - **Tools:** Inspection flashlight & magnifying mirror (for frame throat weld cracks)
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`PRB-05` — Lower bed & upper ram straightness (overload bow check)** `DEAL-BREAKER` · `Power OFF`
  - **How to check:** Place a 1000 mm precision straightedge along the center of the lower bed (table) and upper clamping beam; probe the center gap with feeler gauges (check for permanent 'banana' upset from short heavy bends).
  - **Acceptance criteria:** Bed and ram straightness deviation <= 0.05–0.10 mm over 1000 mm (with crowning set to zero).
  - **Red flags:** Center depression/upset > 0.20 mm (permanent plastic deformation from short-part overloading — causes inconsistent angles across length).
  - **Tools:** Precision straightedge (1000 mm) & feeler gauge set
  - **Measured value:** `______________` **mm**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`PRB-06` — Ram gibs / guideways & C-frame linear glass scales (Y1 / Y2)** `CRITICAL` · `Power ON`
  - **How to check:** Inspect ram bronze/polymer guideways for scoring and clearance. Verify that Y1/Y2 Heidenhain/Givi linear scales are mounted on independent C-frames (so frame deflection does not corrupt position feedback) and check scale cleanliness.
  - **Acceptance criteria:** Even guide clearance with clean lube; smooth, glitch-free Y1/Y2 readout to 0.01 mm across full stroke.
  - **Red flags:** Excessive lateral ram play, scored guides, oily/damaged glass scale strips, or jumping Y1/Y2 position display.
  - **Tools:** Inspection flashlight, Feeler gauge set
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 3. Hydraulic System, Y1/Y2 Synchronization & Crowning

*Proportional valves (Bosch Rexroth / Hoerbiger), main cylinders, and CNC crowning govern bending precision and oil tightness.*

- [ ] **`PRB-07` — Main hydraulic cylinders (Y1/Y2) rod condition & drift test** `DEAL-BREAKER` · `Power ON`
  - **How to check:** Inspect chrome piston rods for pitting or vertical scoring and rod seals for oil weeping. Park ram at mid-stroke, switch off hydraulic pump (or hold at BDC/TDC) and observe whether ram drifts downward over 10 minutes.
  - **Acceptance criteria:** Mirror-smooth dry chrome rods; ram holds position with < 1–2 mm drift over 10 minutes (holding valves sealing properly).
  - **Red flags:** Scored/rusted piston rods, dripping cylinder seals, or rapid ram drop when idle (faulty holding/check valves or blown piston seals).
  - **Tools:** Inspection flashlight
  - **Measured value:** `______________` **mm**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`PRB-08` — Proportional hydraulic valves, pump noise & oil condition** `CRITICAL` · `Power ON`
  - **How to check:** Listen to hydraulic pump under idle and full bending tonnage; inspect Hoerbiger/Rexroth valve manifold for leaks; check oil sight glass for level/clarity and monitor oil temperature after 20 minutes of cycling.
  - **Acceptance criteria:** Quiet pump with no cavitation whine; clean amber hydraulic oil; manifold dry; oil temp stays < 50–55 °C.
  - **Red flags:** Harsh pump cavitation/screaming under load, dark burnt or milky oil, hot proportional solenoids, or erratic ram shudder during slow bend transition.
  - **Tools:** IR thermometer / thermal camera, Inspection flashlight
  - **Measured value:** `______________` **°C**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`PRB-09` — Y1/Y2 bottom-dead-center (BDC) repeatability check** `CRITICAL` · `Power ON`
  - **How to check:** Program a slow cycle to a fixed BDC target and place 0.01 mm dial indicators on both left (Y1) and right (Y2) ends of the ram. Cycle 10 times and record repeatability.
  - **Acceptance criteria:** Y1 and Y2 BDC repeatability within <= +/- 0.01–0.02 mm; Y1-to-Y2 synchronization error stays within controller tolerance during bend.
  - **Red flags:** Scatter > 0.05 mm between cycles, Y1/Y2 tilt alarm, or delayed valve response on one side.
  - **Tools:** 0.01 mm dial indicator with magnetic base
  - **Measured value:** `______________` **mm**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`PRB-10` — CNC mechanical / hydraulic crowning system (Wila / OEM)** `MAJOR` · `Power ON`
  - **How to check:** Command crowning from 0% to 100% and back via CNC control (or handwheel on manual crowning). Verify smooth motor/wedge actuation or hydraulic cylinder pressure response.
  - **Acceptance criteria:** Smooth full-range crowning movement with accurate position feedback and no hydraulic seepage.
  - **Red flags:** Seized crowning wedge drive, stripped leadscrew, or non-responsive CNC crowning axis.
  - **Tools:** Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 4. Backgauge Axes (X, R, Z1/Z2) & Tool Clamping

*A sloppy backgauge ruins flange accuracy even if the hydraulic ram is perfect.*

- [ ] **`PRB-11` — Backgauge repeatability, backlash & parallelism to die** `CRITICAL` · `Power ON`
  - **How to check:** Command X-axis to 50 mm, 250 mm, and 500 mm repeatedly; measure finger-to-V-die center distance on both left and right sides with caliper/tape and check finger rigidity by hand.
  - **Acceptance criteria:** X-axis repeatability <= +/- 0.05 mm; left-to-right parallelism <= 0.10 mm over 2000 mm; R and Z1/Z2 axes move smoothly without binding.
  - **Red flags:** Play > 0.25 mm in X-axis ballscrew/belts, bent backgauge beam (from sheet crash), or loose/worn flip-up stop fingers.
  - **Tools:** Steel tape measure & Vernier caliper, 0.01 mm dial indicator with magnetic base
  - **Measured value:** `______________` **mm**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`PRB-12` — Upper & lower tool clamping system (Amada / Wila / Trumpf)** `MAJOR` · `Power ON`
  - **How to check:** Inspect tool holders (manual, pneumatic, or hydraulic Wila/Trumpf clamping) for cracked clamping plates, worn pins, or stripped screws. Verify included punches & V-dies condition.
  - **Acceptance criteria:** Tooling clamps uniformly with zero rocking; included punches/dies free of chipped radii or heavy V-shoulder wear.
  - **Red flags:** Leaking hydraulic clamping bladders, missing intermediate wedges, or heavily worn/chipped V-die shoulders.
  - **Tools:** Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 5. CNC Control & Electrical Cabinet

*Verify control usability, safety PLC integrity, and electrical cabinet thermal health.*

- [ ] **`PRB-13` — CNC pendant, touchscreen/keys, bend library & I/O ports** `MAJOR` · `Power ON`
  - **How to check:** Create a new 2-bend test program from scratch on the CNC control; verify 2D/3D simulation, angle correction entry, USB/network import, and screen readability.
  - **Acceptance criteria:** Responsive UI, intact membrane keys/touchscreen, clean angle calculation without controller freeze.
  - **Red flags:** Failing backlight/dead touch areas, CMOS battery errors on boot, or missing software dongle/license key.
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`PRB-14` — Electrical cabinet, safety PLC & servo drives** `CRITICAL` · `Power OFF`
  - **How to check:** Inspect cabinet for metal grinding dust, oil mist, scorched contactors, Pilz/Sick safety relay status, and cooling fan operation.
  - **Acceptance criteria:** Clean interior, properly labeled wiring, zero fault LEDs on safety relays and backgauge servo drives.
  - **Red flags:** Heavy conductive metal dust inside cabinet, jumpered safety circuits, or overheating drive modules.
  - **Tools:** Inspection flashlight, IR thermometer / thermal camera
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 6. Full-Length Test Bend & Rigging Readiness

*Always bend actual sheet metal at left, center, and right stations before committing to purchase.*

- [ ] **`PRB-15` — 3-point & full-length 90° test bend (angle & flange consistency)** `DEAL-BREAKER` · `Under Load / Test Cut`
  - **How to check:** Bend three 200 mm strips (left, center, right) and one full-length strip (2–3 mm mild steel) to 90° air bend. Measure angles with digital protractor and flange lengths with caliper.
  - **Acceptance criteria:** Angle consistency <= +/- 0.5° across left, center, and right after single crowning/Y1-Y2 trim; flange lengths within +/- 0.15 mm.
  - **Red flags:** Open center angle > 2° that crowning cannot compensate (bowed bed/ram), or erratic angle drift on consecutive hits.
  - **Tools:** Digital angle protractor (0.1° resolution), Sheet metal test strips (2–3 mm mild steel, 200 mm & full-length), Steel tape measure & Vernier caliper
  - **Measured value:** `______________` **deg**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`PRB-16` — Foundation pit check, transport height & included tooling list** `MAJOR` · `Power OFF`
  - **How to check:** Check if lower bed sits in a floor pit (common on >= 200–300t machines!), measure overall transport height for standard vs. low-loader trailer, and inventory all included punches, dies, and sheet followers.
  - **Acceptance criteria:** Exact transport height/weight confirmed; floor pit requirements known; signed list of included tooling cabinets.
  - **Red flags:** Surprise floor-pit requirement on high-tonnage brake, overall height > 2.95 m blocking standard tautliner transport without cylinder removal.
  - **Tools:** Steel tape measure & Vernier caliper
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

- **Primary Category:** [Used Metal Bending Machines & Press Brakes on WeSellMachines.com](https://www.wesellmachines.com/metal-processing-machinery/metal-bending-machines/)
- **Parent Category:** [All Metal Processing Machinery](https://www.wesellmachines.com/metal-processing-machinery/)
- **Related Category:** [Sheet Metal Working Machinery](https://www.wesellmachines.com/metal-processing-machinery/sheet-metal-working/)
- **Engineering Buying Guide:** [The Complete Guide: How to Buy a Used CNC Press Brake](https://www.wesellmachines.com/news/the-complete-guide-how-to-buy-a-used-cnc-press-brake-and-not-regret-the-investment/)
- **Independent Machine Appraisal & On-Site Inspection:** [WeSellMachines.com Machine Appraisal](https://www.wesellmachines.com/machine-appraisal/)
- **Checklist Author:** [inż. Marcin Białczyk](https://www.wesellmachines.com/marcin-bialczyk/) — WeSellMachines.com (Spartacus Machinery Sp. z o.o.)
