# Used Industrial Edgebanding Machine (Edgebander) Pre-Purchase Inspection Checklist

> Engineering pre-purchase inspection checklist for used through-feed industrial edgebanders (Homag, Brandt, Biesse, SCM Stefani, Holz-Her, IMA). Covers transport chain wear, pre-milling, EVA/PUR glue pot & roller, end-trimming, fine/corner rounding aggregates, scrapers, and live panel edge quality.

**Interactive Mobile & Printable PDF Version:** [https://wesellmachines.github.io/used-machinery-inspection-checklists/?checklist=industrial-edgebanding-machine](https://wesellmachines.github.io/used-machinery-inspection-checklists/?checklist=industrial-edgebanding-machine)

## Audit Metadata

| Field | Value |
|---|---|
| **Author & Technical Sign-Off** | [inż. Marcin Białczyk](https://www.wesellmachines.com/marcin-bialczyk/) — Lead Industrial Machinery Engineer & Founder, [WeSellMachines.com (Spartacus Machinery Sp. z o.o.)](https://www.wesellmachines.com/) |
| **Machine Category** | Woodworking — [Used Edgebanding Machines on WeSellMachines.com](https://www.wesellmachines.com/woodworking-machinery/edgebanding-machines/) |
| **Checkpoints** | 15 engineering checks (5 deal-breakers) across 6 sections |
| **Estimated Field Duration** | ~95 minutes (Power ON required for full audit) |
| **Version / Updated** | v1.0.0 (2026-12-23) |
| **License** | CC-BY-4.0 (Attribution required — link to WeSellMachines.com) |

### Applicable Standards & Typical Brands

- **Standards:** EN ISO 19085-1 / EN ISO 19085-17 (Woodworking machines — Safety — Edge banding machines fed by chain); EN 60204-1 (Electrical equipment of industrial machines); EU Machinery Directive 2006/42/EC (CE compliance)
- **Typical OEMs:** Homag, Brandt, Biesse, SCM / Stefani, Holz-Her, IMA, Ott, Felder / Format-4, Hebrock, CEHISA

### Required Field Inspection Tools

- [ ] IR thermometer / thermal camera (for glue pot & roller temperature verification)
- [ ] Digital caliper & feeler gauge set
- [ ] Machinist stethoscope or vibration pen
- [ ] Inspection flashlight & telescoping mirror
- [ ] Test melamine panels (18 mm & 36 mm, min. 800 × 300 mm) + 0.4 mm & 2 mm ABS/PVC edge coil
- [ ] Magnifying loupe (5x–10x) for glue-line inspection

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

## 1. Identity, Meters Run & Chain Feed Track

*A worn transport chain or sagging pressure beam causes wavy edge lines and stepped corner-rounding regardless of how new the aggregates are.*

- [ ] **`EDG-01` — Nameplate, CE conformity, total linear meters & controller history** `DEAL-BREAKER` · `Documentation`
  - **How to check:** Verify nameplate serial number, build year, electrical load (kW/A), compressed air consumption, and read total linear meters / operating hours on the PLC/PC control (powerControl, Sintra, Maestro, etc.).
  - **Acceptance criteria:** Serial number and year match paperwork and CE declaration; linear meter counter is plausible for machine age and visible track wear.
  - **Red flags:** Missing CE documentation, undocumented machine rebuilds, or > 3,000,000–5,000,000 linear meters without documented chain and rail replacement.
  - **Measured value:** `______________` **m**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`EDG-02` — Transport chain pads, guideways & top pressure beam** `DEAL-BREAKER` · `Power OFF`
  - **How to check:** Inspect rubber chain pads for glazing, uneven thickness, or missing pads. Check lateral play of chain links on the steel guide bar; run top pressure beam motor up/down from 8 mm to 60 mm and verify parallel height readout.
  - **Acceptance criteria:** Uniform gripping rubber pads with zero missing links; minimal lateral chain play; smooth pressure-beam height adjustment with freely spinning pressure rollers (or intact top belt).
  - **Red flags:** Deeply grooved/cracked pads causing panel skew, worn/sloppy guide rail (EUR 4,000–10,000 overhaul), or seized top pressure rollers marking glossy panels.
  - **Tools:** Inspection flashlight, Digital caliper & feeler gauge set
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`EDG-03` — Infeed fence adjustment & panel support bar** `MAJOR` · `Power ON`
  - **How to check:** Test manual or motorized infeed fence adjustment (0–3 mm pre-milling stock removal) and check rigidity of extendable panel support roller bar.
  - **Acceptance criteria:** Infeed fence moves smoothly and matches scale/CNC display accurately; extendable support bar slides freely without sag.
  - **Red flags:** Loose/bent infeed fence causing tapered pre-milling cuts, or broken support-bar rollers.
  - **Tools:** Digital caliper & feeler gauge set
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 2. Pre-Milling, Glue Application (EVA / PUR / AirTec) & Pressure Zone

*The gluing zone determines invisible glue joints and bond strength. Burned/charred glue pots or leaking Teflon coatings are very common on neglected machines.*

- [ ] **`EDG-04` — Pre-milling diamond cutter heads & high-frequency motors** `CRITICAL` · `Power ON`
  - **How to check:** Run both counter-rotating pre-milling motors (typically 12,000 RPM) and listen for bearing whine; verify pneumatic jump-in/out actuation (anti-chipping) and inspect diamond cutter insert condition.
  - **Acceptance criteria:** Quiet high-frequency motors with zero bearing rumble; smooth pneumatic jump timing; serviceable diamond tooling.
  - **Red flags:** Screaming/vibrating HF motor bearings, sluggish pneumatic jump cylinders chipping panel trailing edges, or damaged dust chutes.
  - **Tools:** Machinist stethoscope or vibration pen, Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`EDG-05` — Glue pot / cartridge system (EVA / PUR / Zero-Joint) & glue roller** `DEAL-BREAKER` · `Power ON`
  - **How to check:** Heat glue pot to working temperature (~190–200 °C EVA / ~130–140 °C PUR). Inspect Teflon pot interior for heavy charred glue buildup, check glue-roller shaft play and bottom seal for molten glue leakage, and verify real temperature against controller display with IR thermometer.
  - **Acceptance criteria:** Fast even heat-up with actual roller temperature within +/- 5 °C of display; clean knurled glue roller spinning evenly without play or bottom leakage; clean dosing doctor blade.
  - **Red flags:** Heavy black carbonized glue clogging pot, molten glue leaking underneath roller shaft into gearbox, dead heating cartridges/thermocouples, or seized PUR quick-change pot (EUR 3,500–8,000 replacement).
  - **Tools:** IR thermometer / thermal camera, Inspection flashlight & telescoping mirror
  - **Measured value:** `______________` **°C**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`EDG-06` — Edge magazine, guillotine shear & pressure roller zone** `MAJOR` · `Power ON`
  - **How to check:** Test edge tape feeding (0.4 mm and 2 mm ABS), guillotine shear crispness (especially on 3 mm PVC/solid wood), and pneumatic pressure-roller actuation (main driven roller + idle rollers). Verify pressure gauge holds steady.
  - **Acceptance criteria:** Clean square guillotine cut without tearing tape; pressure rollers spin smoothly and clean of hardened glue buildup; pneumatic clamping reacts instantly.
  - **Red flags:** Blunt/chipped guillotine blade, glue-caked pressure rollers denting thin melamine edges, or air leaks in pressure-zone cylinders.
  - **Tools:** Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 3. End-Trimming, Flush/Radius Milling & Corner Rounding Units

*High-frequency trimming and multi-function corner-rounding units (FK11/FK13/CR200/Round-K) are precision assemblies sensitive to resin buildup and crashes.*

- [ ] **`EDG-07` — End-trimming unit (linear guides, pneumatic tilt & HF saw motors)** `CRITICAL` · `Power ON`
  - **How to check:** Check smooth slide movement of end-trim carriage on its 45°/straight THK linear rails, test pneumatic chamfer/straight tilt switching, inspect copying shoes, and listen to both HF saw motors at 12,000 RPM.
  - **Acceptance criteria:** Silky low-friction carriage stroke with working end-position air cushions; crisp tilt switching; quiet saw motors.
  - **Red flags:** Slamming carriage (dead pneumatic shock absorbers!), rough/sticky linear rails causing chipped panel ends, or noisy HF saw bearings.
  - **Tools:** Machinist stethoscope or vibration pen, Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`EDG-08` — Rough/fine flush & radius trimming units (motorized/pneumatic axis positioning)** `CRITICAL` · `Power ON`
  - **How to check:** Inspect vertical and horizontal copying rollers/shoes for free rotation and zero flats. Switch CNC/pneumatic presets between thin edge (0.4 mm) and 2 mm radius; listen to top/bottom HF motors.
  - **Acceptance criteria:** Tracing rollers rotate effortlessly without radial play; servo/pneumatic profile positioning returns repeatably to 0.05 mm; quiet HF motors.
  - **Red flags:** Flat-spotted or seized tracer wheels scratching gloss panels, bent tracing brackets from panel jam, or erratic positioning servo alarms.
  - **Tools:** Inspection flashlight, Machinist stethoscope or vibration pen
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`EDG-09` — Corner rounding unit (1, 2, or 4-motor profile copying aggregate)** `DEAL-BREAKER` · `Power ON`
  - **How to check:** Inspect linear guides, pneumatic shock absorbers, tracing pads, and servo/pneumatic engagement on the corner-rounding aggregate. Run at least 5 test panels through corner rounding at production feed speed.
  - **Acceptance criteria:** Smooth, symmetric front and rear corner profiles with zero digging into face laminate or missed corners; quiet linear motion.
  - **Red flags:** Violent banging on panel entry/exit, gouged panel corners (misaligned tracing pads or worn linear guides), or disabled corner-rounding aggregate.
  - **Tools:** Magnifying loupe (5x–10x) for glue-line inspection
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 4. Radius Scraper, Flat Glue Scraper, Buffing & Spray Systems

*Finishing stations distinguish furniture-grade output from rough workshop edges.*

- [ ] **`EDG-10` — Profile (radius) scraper, flat glue-joint scraper & chip box** `MAJOR` · `Power ON`
  - **How to check:** Verify pneumatic engagement of radius and flat scrapers, inspect tracer wheels and carbide blades, and confirm air blow-off jets clear PVC shavings cleanly into the chip collection box.
  - **Acceptance criteria:** Clean continuous ribbon shaving on 2 mm ABS with zero chatter marks; flat scraper removes glue squeeze-out without scratching melamine surface.
  - **Red flags:** Clogged/missing chip extraction lines causing wrapped PVC strips around aggregates, or bent scraper holders.
  - **Tools:** Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`EDG-11` — Anti-adhesive, release & cleaning spray systems + buffing wheels** `STANDARD` · `Power ON`
  - **How to check:** Trigger spray nozzles (separating agent at infeed, coolant/lubricant before scrapers, cleaner before buffing) and inspect buffing motors and cloth discs.
  - **Acceptance criteria:** Fine even mist from every nozzle with clean fluid tanks; buffing motors run smoothly with balanced cloth pads.
  - **Red flags:** Clogged nozzles/pumps, leaking chemical lines corroding steel frame, or burnt-out buffing motors.
  - **Tools:** Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 5. Electrical Cabinet, Frequency Inverters, Pneumatics & Hood Interlocks

*Edgebanders use multiple high-frequency inverters and dozens of pneumatic solenoid valves — inspect both thoroughly.*

- [ ] **`EDG-12` — Electrical cabinet, HF inverters & wiring schematics** `CRITICAL` · `Power OFF`
  - **How to check:** Inspect cabinet for wood dust/glue fumes, check HF inverter fault histories and cooling fans, verify presence of complete electrical/pneumatic diagrams and PLC/PC backup.
  - **Acceptance criteria:** Clean cabinet with working ventilation; zero active inverter fault codes; complete wiring diagrams and parameter backup present.
  - **Red flags:** Thick wood dust packed in inverter heatsinks, missing electrical prints, or bypassed motor thermal relays.
  - **Tools:** Inspection flashlight
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`EDG-13` — Pneumatic valve island, FRL air prep & safety hood interlocks** `CRITICAL` · `Power ON`
  - **How to check:** Listen for air leaks across the solenoid valve island at 6–7 bar; verify dry FRL filter bowl; open acoustic safety hood during idle/test to verify safety interlocks and DC braking on HF motors.
  - **Acceptance criteria:** Dry air supply at steady 6–7 bar with minimal leaks; hood interlock stops/locks per EN ISO 19085-17; HF motors brake to stop within rated seconds.
  - **Red flags:** Loud continuous solenoid valve hiss, water/oil emulsion in air lines (ruins precision cylinders), or bypassed hood safety switches.
  - **Measured value:** `______________` **bar**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

## 6. Live Test Edgebanding Run & Accessory Verification

*Never buy an edgebander 'cold' if power is available — a 10-minute live panel run exposes 90% of hidden mechanical and gluing faults.*

- [ ] **`EDG-14` — Live panel test (0.4 mm thin edge & 2 mm ABS with corner rounding)** `DEAL-BREAKER` · `Under Load / Test Cut`
  - **How to check:** Run at least 3 panels through with 2 mm ABS (and switch program to 0.4 mm thin edge if possible). Inspect glue line tightness with 5x–10x loupe, check end-trim flushness, corner transitions, and peel-test bond strength after cooling.
  - **Acceptance criteria:** Tight uniform glue line along full panel length; clean flush ends with zero tear-out; smooth radius & corner transition; strong peel resistance (substrate fibers tear before glue fails).
  - **Red flags:** Open/unbonded leading or trailing edge (glue timing or pressure roller issue), scorched/melted ABS edge, wavy radius line, or scratched gloss panel face.
  - **Tools:** Test melamine panels (18 mm & 36 mm, min. 800 × 300 mm) + 0.4 mm & 2 mm ABS/PVC edge coil, Magnifying loupe (5x–10x) for glue-line inspection
  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`
  - **Notes:** 

- [ ] **`EDG-15` — Spare glue pots, tooling, return conveyor & extraction manifold** `STANDARD` · `Power OFF`
  - **How to check:** Verify whether spare EVA/PUR glue pots, PUR melting pre-melter/nitrogen tank, spare diamond pre-millers, return conveyor (if shown), and central dust-extraction manifold are included in the deal.
  - **Acceptance criteria:** Itemized written list of all included pots, pre-melters, spare cutters, and conveyors; transport length/weight verified.
  - **Red flags:** Extra PUR pot or return conveyor visible in photos removed prior to dispatch.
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

- **Primary Category:** [Used Edgebanding Machines on WeSellMachines.com](https://www.wesellmachines.com/woodworking-machinery/edgebanding-machines/)
- **Parent Category:** [All Woodworking Machinery](https://www.wesellmachines.com/woodworking-machinery/)
- **Independent Machine Appraisal & On-Site Inspection:** [WeSellMachines.com Machine Appraisal](https://www.wesellmachines.com/machine-appraisal/)
- **Checklist Author:** [inż. Marcin Białczyk](https://www.wesellmachines.com/marcin-bialczyk/) — WeSellMachines.com (Spartacus Machinery Sp. z o.o.)
