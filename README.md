# Used Industrial Machinery Pre-Purchase Inspection Checklists

[![CI](https://github.com/wesellmachines/used-machinery-inspection-checklists/actions/workflows/ci.yml/badge.svg)](https://github.com/wesellmachines/used-machinery-inspection-checklists/actions/workflows/ci.yml)
[![Deploy GitHub Pages](https://github.com/wesellmachines/used-machinery-inspection-checklists/actions/workflows/pages.yml/badge.svg)](https://github.com/wesellmachines/used-machinery-inspection-checklists/actions/workflows/pages.yml)
[![License: CC BY 4.0](https://img.shields.io/badge/Checklists-CC%20BY%204.0-lightgrey.svg)](LICENSE)
[![License: MIT](https://img.shields.io/badge/Web%20App-MIT-blue.svg)](LICENSE)

**Live Interactive Mobile & Print-to-PDF App:** **[https://wesellmachines.github.io/used-machinery-inspection-checklists/](https://wesellmachines.github.io/used-machinery-inspection-checklists/)**

Open-source, field-ready engineering pre-purchase inspection protocols for used industrial machinery — authored and signed by **[inż. Marcin Białczyk](https://www.wesellmachines.com/marcin-bialczyk/)** at **[WeSellMachines.com](https://www.wesellmachines.com/)** (Spartacus Machinery Sp. z o.o., Poland).

Built for machinery buyers, maintenance engineers, plant managers, appraisers, and AI procurement agents who need **structured tolerances, red flags, ISO/EN safety checks, and printable shop-floor reports** — not generic blog lists.

---

## Included Engineering Checklists (6 Machine Classes · 102 Checkpoints)

| Machine Class | Sector | Checkpoints (Deal-Breakers) | Interactive App | Markdown | JSON | Live WSM Stock |
|---|---|---:|---|---|---|---|
| **CNC Vertical Machining Center (VMC)** | Metalworking | 23 (4) | [Open App](https://wesellmachines.github.io/used-machinery-inspection-checklists/?checklist=cnc-vertical-machining-center) | [MD](checklists/markdown/cnc-vertical-machining-center.md) | [JSON](checklists/json/cnc-vertical-machining-center.json) | [Vertical Machining Centers](https://www.wesellmachines.com/metal-processing-machinery/vertical-machining-centers/) |
| **CNC Lathe & Turning Center** | Metalworking | 18 (5) | [Open App](https://wesellmachines.github.io/used-machinery-inspection-checklists/?checklist=cnc-lathe-turning-center) | [MD](checklists/markdown/cnc-lathe-turning-center.md) | [JSON](checklists/json/cnc-lathe-turning-center.json) | [CNC Lathes](https://www.wesellmachines.com/metal-processing-machinery/lathes/) |
| **Hydraulic & CNC Press Brake** | Sheet Metal | 16 (6) | [Open App](https://wesellmachines.github.io/used-machinery-inspection-checklists/?checklist=cnc-hydraulic-press-brake) | [MD](checklists/markdown/cnc-hydraulic-press-brake.md) | [JSON](checklists/json/cnc-hydraulic-press-brake.json) | [Metal Bending Machines](https://www.wesellmachines.com/metal-processing-machinery/metal-bending-machines/) |
| **Woodworking CNC Machining Center** | Woodworking | 14 (4) | [Open App](https://wesellmachines.github.io/used-machinery-inspection-checklists/?checklist=woodworking-cnc-machining-center) | [MD](checklists/markdown/woodworking-cnc-machining-center.md) | [JSON](checklists/json/woodworking-cnc-machining-center.json) | [Woodworking CNC](https://www.wesellmachines.com/woodworking-machinery/cnc-processing-machines/) |
| **Industrial Edgebanding Machine** | Woodworking | 15 (5) | [Open App](https://wesellmachines.github.io/used-machinery-inspection-checklists/?checklist=industrial-edgebanding-machine) | [MD](checklists/markdown/industrial-edgebanding-machine.md) | [JSON](checklists/json/industrial-edgebanding-machine.json) | [Edgebanding Machines](https://www.wesellmachines.com/woodworking-machinery/edgebanding-machines/) |
| **Plastic Injection Molding Machine** | Plastics | 16 (5) | [Open App](https://wesellmachines.github.io/used-machinery-inspection-checklists/?checklist=plastic-injection-molding-machine) | [MD](checklists/markdown/plastic-injection-molding-machine.md) | [JSON](checklists/json/plastic-injection-molding-machine.json) | [Injection Moulding](https://www.wesellmachines.com/plastic-processing-machinery/injection-moulding-machinery/) |

---

## Interactive Web App Features (GitHub Pages)

Launch directly on mobile, tablet, or desktop — **zero login, zero tracking, zero external dependencies**:

- **Mobile-first shop-floor ergonomics:** Large `Pass` / `Caution` / `Fail` / `N/A` touch buttons with automatic `localStorage` draft saving so you never lose progress mid-audit.
- **Measured engineering values:** Dedicated numeric input fields with engineering units (`µm`, `mm`, `°C`, `bar`, `kN`, `RPM`, `deg`, `hrs`, `s`, `m`) alongside per-checkpoint notes.
- **Automated engineering risk verdict:** Highlights failed `DEAL-BREAKER` checks immediately and calculates repair-reserve guidance.
- **Clean Print-to-PDF report (`@media print`):** Generates a structured A4 pre-purchase inspection report with machine metadata, recorded measurements, inspector sign-off line, and attribution.
- **JSON report export:** Download completed inspections as structured JSON for ERP/CMMS/deal files.

---

## Structured JSON Schema & Developer Usage

Every checklist is authored once in [`checklists/json/`](checklists/json/) and validated against [`schema/checklist.schema.json`](schema/checklist.schema.json) (JSON Schema Draft 2020-12):

- **Full JSON bundle (GitHub Pages CDN):** `https://wesellmachines.github.io/used-machinery-inspection-checklists/data/checklists.json`
- **JSON Schema:** `https://wesellmachines.github.io/used-machinery-inspection-checklists/schema/checklist.schema.json`
- **Markdown source:** [`checklists/markdown/`](checklists/markdown/) (auto-generated from JSON via `scripts/build.py`)

### Build & Validate Locally

```bash
# Validate JSON checklists, rebuild Markdown & static site data bundle
python3 scripts/build.py

# Verify generated files are in sync + live HTTP 200 on all WSM links
python3 scripts/build.py --check --check-links

# Run automated tests & JS syntax check
node --check site/assets/app.js
python3 -m unittest discover -s tests -v

# Preview the GitHub Pages app locally
python3 -m http.server --directory site 8080
```

---

## Author & Engineering Services

- **Author:** [inż. Marcin Białczyk](https://www.wesellmachines.com/marcin-bialczyk/) — Lead Industrial Machinery Engineer & Founder, [WeSellMachines.com](https://www.wesellmachines.com/) (Spartacus Machinery Sp. z o.o.)
- **Need an Independent On-Site Inspection or Valuation?** [WeSellMachines.com Machine Appraisal](https://www.wesellmachines.com/machine-appraisal/)
- **Browse 1,150+ Live Verified Listings:** [WeSellMachines.com](https://www.wesellmachines.com/) · [Brands Directory](https://www.wesellmachines.com/brands/) · [Contact](https://www.wesellmachines.com/contact/)

### WeSellMachines Open-Source Ecosystem

| Repository | Purpose |
|---|---|
| [`wesellmachines/wesellmachines-mcp`](https://github.com/wesellmachines/wesellmachines-mcp) | Installable MCP server & CLI for querying live inventory & submitting RFQs |
| [`wesellmachines/used-machinery-taxonomy`](https://github.com/wesellmachines/used-machinery-taxonomy) | 33-language taxonomy of 318 machinery categories mapped to HS 2022, EU CN 2026 & UNSPSC v26 |
| [`wesellmachines/industrial-machinery-manufacturers`](https://github.com/wesellmachines/industrial-machinery-manufacturers) | Open directory of 362 global OEMs across 16 sectors with verified WSM links |
| **`wesellmachines/used-machinery-inspection-checklists`** | **This repository** — engineering pre-purchase inspection checklists & interactive PDF web app |
| [`wesellmachines/european-used-machinery-price-index`](https://github.com/wesellmachines/european-used-machinery-price-index) | Quarterly anonymized European pricing, depreciation & liquidity benchmarks (SVG charts, CSV, JSON) |
| [`Spartacus-Machinery/a2machine-agent`](https://github.com/Spartacus-Machinery/a2machine-agent) | Multi-protocol agent manifests (**A2A v1.0**, **MCP Streamable HTTP**, **OpenAPI 3.1**, **Poppy 1.0**) |

---

## License

- **Inspection Checklists, Engineering Content & JSON Schema (`checklists/`, `schema/`, `site/data/`):** Licensed under **Creative Commons Attribution 4.0 International (CC-BY-4.0)**. You are free to share, print, and adapt these checklists for commercial or internal use provided you give appropriate credit to **inż. Marcin Białczyk / [WeSellMachines.com](https://www.wesellmachines.com/)**.
- **Interactive Web App & Build Scripts (`site/index.html`, `site/assets/`, `scripts/`, `tests/`):** Licensed under the **MIT License**.

See [LICENSE](LICENSE) for full terms.
