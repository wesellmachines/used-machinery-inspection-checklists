#!/usr/bin/env python3
"""Build Markdown checklists, static site data bundle, sitemap, and validate all JSON checklists.

Single source of truth: checklists/json/*.json
Outputs:
  - checklists/markdown/<id>.md
  - site/data/checklists.json
  - site/data/<id>.json
  - site/schema/checklist.schema.json
  - site/sitemap.xml
  - site/robots.txt
"""

from __future__ import annotations

import argparse
import json
import re
import shutil
import sys
import urllib.request
from pathlib import Path
from typing import Any

REPO_ROOT = Path(__file__).resolve().parent.parent
SCHEMA_PATH = REPO_ROOT / "schema" / "checklist.schema.json"
JSON_DIR = REPO_ROOT / "checklists" / "json"
MD_DIR = REPO_ROOT / "checklists" / "markdown"
SITE_DIR = REPO_ROOT / "site"
SITE_DATA_DIR = SITE_DIR / "data"
SITE_SCHEMA_DIR = SITE_DIR / "schema"

PAGES_BASE_URL = "https://wesellmachines.github.io/used-machinery-inspection-checklists"

VALID_SEVERITIES = {"deal-breaker", "critical", "major", "standard"}
VALID_POWER_STATES = {"documentation", "power-off", "power-on", "under-load"}
VALID_CATEGORIES = {
    "Metalworking",
    "Sheet Metal",
    "Woodworking",
    "Plastics",
    "Printing",
    "Construction",
}

SEVERITY_LABELS = {
    "deal-breaker": "DEAL-BREAKER",
    "critical": "CRITICAL",
    "major": "MAJOR",
    "standard": "STANDARD",
}

POWER_LABELS = {
    "documentation": "Documentation",
    "power-off": "Power OFF",
    "power-on": "Power ON",
    "under-load": "Under Load / Test Cut",
}


def validate_checklist(data: dict[str, Any], path: Path, schema: dict[str, Any]) -> list[str]:
    """Validate checklist against JSON Schema (if jsonschema installed) and strict built-in rules."""
    errors: list[str] = []

    try:
        import jsonschema  # type: ignore

        validator = jsonschema.Draft202012Validator(schema)
        for err in validator.iter_errors(data):
            loc = ".".join(str(p) for p in err.absolute_path) or "<root>"
            errors.append(f"{path.name} [{loc}]: {err.message}")
    except ImportError:
        pass

    required_top = schema["required"]
    for key in required_top:
        if key not in data:
            errors.append(f"{path.name}: missing required top-level key '{key}'")

    if data.get("id") != path.stem:
        errors.append(f"{path.name}: 'id' ({data.get('id')}) must match filename stem ({path.stem})")

    if data.get("machine_category") not in VALID_CATEGORIES:
        errors.append(f"{path.name}: invalid machine_category '{data.get('machine_category')}'")

    if data.get("license") != "CC-BY-4.0":
        errors.append(f"{path.name}: license must be CC-BY-4.0")

    author = data.get("author", {})
    if "Marcin Białczyk" not in author.get("name", ""):
        errors.append(f"{path.name}: author.name must credit inż. Marcin Białczyk")

    seen_ids: set[str] = set()
    sections = data.get("sections", [])
    if len(sections) < 5:
        errors.append(f"{path.name}: expected at least 5 sections, got {len(sections)}")

    for sec in sections:
        items = sec.get("items", [])
        if len(items) < 2:
            errors.append(f"{path.name} [{sec.get('id')}]: expected at least 2 items")
        for item in items:
            iid = item.get("id", "")
            if not re.match(r"^[A-Z0-9]+-[0-9]{2}$", iid):
                errors.append(f"{path.name}: invalid item id '{iid}'")
            if iid in seen_ids:
                errors.append(f"{path.name}: duplicate item id '{iid}'")
            seen_ids.add(iid)
            if item.get("severity") not in VALID_SEVERITIES:
                errors.append(f"{path.name} [{iid}]: invalid severity '{item.get('severity')}'")
            if item.get("power_state") not in VALID_POWER_STATES:
                errors.append(f"{path.name} [{iid}]: invalid power_state '{item.get('power_state')}'")

    return errors


def collect_urls(checklists: list[dict[str, Any]]) -> set[str]:
    urls: set[str] = set()
    for c in checklists:
        author = c["author"]
        urls.add(author["profile_url"])
        urls.add(author["linkedin_url"])
        links = c["wsm_links"]
        for k, v in links.items():
            if k.endswith("_url") and isinstance(v, str):
                urls.add(v)
    return urls


def check_urls_live(urls: set[str]) -> list[str]:
    """Verify HTTP 200 on all WeSellMachines.com URLs (skip LinkedIn which blocks automated HEAD)."""
    failures: list[str] = []
    for url in sorted(urls):
        if "linkedin.com" in url:
            continue
        req = urllib.request.Request(
            url,
            method="HEAD",
            headers={"User-Agent": "WeSellMachines-Checklist-CI/1.0"},
        )
        try:
            with urllib.request.urlopen(req, timeout=15) as resp:
                if resp.status != 200:
                    failures.append(f"HTTP {resp.status}: {url}")
        except Exception as exc:
            failures.append(f"ERR ({exc}): {url}")
    return failures


def render_markdown(c: dict[str, Any]) -> str:
    total_items = sum(len(s["items"]) for s in c["sections"])
    deal_breakers = sum(
        1 for s in c["sections"] for it in s["items"] if it["severity"] == "deal-breaker"
    )
    app_url = f"{PAGES_BASE_URL}/?checklist={c['id']}"
    author = c["author"]
    links = c["wsm_links"]

    lines: list[str] = [
        f"# {c['title']}",
        "",
        f"> {c['summary']}",
        "",
        f"**Interactive Mobile & Printable PDF Version:** [{PAGES_BASE_URL}/?checklist={c['id']}]({app_url})",
        "",
        "## Audit Metadata",
        "",
        "| Field | Value |",
        "|---|---|",
        f"| **Author & Technical Sign-Off** | [{author['name']}]({author['profile_url']}) — {author['role']}, [{author['organization']}](https://www.wesellmachines.com/) |",
        f"| **Machine Category** | {c['machine_category']} — [{links['primary_category_name']}]({links['primary_category_url']}) |",
        f"| **Checkpoints** | {total_items} engineering checks ({deal_breakers} deal-breakers) across {len(c['sections'])} sections |",
        f"| **Estimated Field Duration** | ~{c['estimated_duration_minutes']} minutes ({'Power ON required for full audit' if c['power_required_for_full_test'] else 'Power-off capable'}) |",
        f"| **Version / Updated** | v{c['version']} ({c['last_updated']}) |",
        f"| **License** | {c['license']} (Attribution required — link to WeSellMachines.com) |",
        "",
        "### Applicable Standards & Typical Brands",
        "",
        "- **Standards:** " + "; ".join(c["standards_referenced"]),
        "- **Typical OEMs:** " + ", ".join(c["typical_brands"]),
        "",
        "### Required Field Inspection Tools",
        "",
    ]
    for tool in c["required_tools"]:
        lines.append(f"- [ ] {tool}")

    lines.extend(
        [
            "",
            "---",
            "",
            "## Machine Under Inspection (Field Header)",
            "",
            "| Field | Recorded Value |",
            "|---|---|",
            "| **Manufacturer / Model** | |",
            "| **Serial Number / Year** | |",
            "| **Operating / Spindle Hours** | |",
            "| **Location / Seller** | |",
            "| **Inspector Name & Date** | |",
            "| **Power Available During Audit** | [ ] Yes (Under Power)  [ ] No (Cold Inspection Only) |",
            "",
            "---",
            "",
        ]
    )

    for sec in c["sections"]:
        lines.append(f"## {sec['title']}")
        lines.append("")
        lines.append(f"*{sec['description']}*")
        lines.append("")
        for item in sec["items"]:
            sev = SEVERITY_LABELS[item["severity"]]
            pwr = POWER_LABELS[item["power_state"]]
            lines.append(f"- [ ] **`{item['id']}` — {item['title']}** `{sev}` · `{pwr}`")
            lines.append(f"  - **How to check:** {item['how_to_check']}")
            lines.append(f"  - **Acceptance criteria:** {item['acceptance_criteria']}")
            lines.append(f"  - **Red flags:** {item['red_flags']}")
            if item.get("tools"):
                lines.append(f"  - **Tools:** {', '.join(item['tools'])}")
            if item.get("measurement_unit"):
                lines.append(
                    f"  - **Measured value:** `______________` **{item['measurement_unit']}**  |  **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`"
                )
            else:
                lines.append("  - **Status:** `[ ] Pass  [ ] Caution  [ ] Fail  [ ] N/A`")
            lines.append("  - **Notes:** ")
            lines.append("")

    lines.extend(
        [
            "---",
            "",
            "## Overall Inspection Verdict & Sign-Off",
            "",
            "- [ ] **APPROVED** — Machine meets engineering acceptance criteria for purchase",
            "- [ ] **APPROVED WITH PRICE ADJUSTMENT** — Repairs/service items deducted from offer",
            "- [ ] **REJECTED / DO NOT BUY** — Deal-breaker mechanical, geometric, or CE safety faults found",
            "",
            "**Estimated Repair / Reconditioning Reserve (EUR):** `____________________`",
            "",
            "**Inspector Signature & Date:** `________________________________________`",
            "",
            "---",
            "",
            "## Browse Verified Live Stock & Engineering Support",
            "",
            f"- **Primary Category:** [{links['primary_category_name']}]({links['primary_category_url']})",
            f"- **Parent Category:** [{links['parent_category_name']}]({links['parent_category_url']})",
        ]
    )
    if links.get("secondary_category_url"):
        lines.append(
            f"- **Related Category:** [{links['secondary_category_name']}]({links['secondary_category_url']})"
        )
    if links.get("buying_guide_url"):
        lines.append(
            f"- **Engineering Buying Guide:** [{links['buying_guide_title']}]({links['buying_guide_url']})"
        )
    lines.extend(
        [
            f"- **Independent Machine Appraisal & On-Site Inspection:** [WeSellMachines.com Machine Appraisal]({links['appraisal_url']})",
            f"- **Checklist Author:** [{author['name']}]({author['profile_url']}) — {author['organization']}",
            "",
        ]
    )

    return "\n".join(lines)


def build_sitemap(checklists: list[dict[str, Any]]) -> str:
    last_mod = max(c["last_updated"] for c in checklists)
    urls = [
        f"  <url>\n    <loc>{PAGES_BASE_URL}/</loc>\n    <lastmod>{last_mod}</lastmod>\n    <priority>1.0</priority>\n  </url>"
    ]
    for c in checklists:
        urls.append(
            f"  <url>\n    <loc>{PAGES_BASE_URL}/?checklist={c['id']}</loc>\n    <lastmod>{c['last_updated']}</lastmod>\n    <priority>0.9</priority>\n  </url>"
        )
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(urls)
        + "\n</urlset>\n"
    )


def main() -> int:
    parser = argparse.ArgumentParser(description="Build & validate WSM inspection checklists.")
    parser.add_argument("--check", action="store_true", help="Fail if generated files are out of sync.")
    parser.add_argument("--check-links", action="store_true", help="Verify HTTP 200 on all WSM URLs.")
    args = parser.parse_args()

    schema = json.loads(SCHEMA_PATH.read_text(encoding="utf-8"))
    json_files = sorted(JSON_DIR.glob("*.json"))
    if not json_files:
        print("ERROR: No checklist JSON files found.", file=sys.stderr)
        return 1

    all_errors: list[str] = []
    checklists: list[dict[str, Any]] = []
    for jf in json_files:
        data = json.loads(jf.read_text(encoding="utf-8"))
        all_errors.extend(validate_checklist(data, jf, schema))
        checklists.append(data)

    if all_errors:
        print("VALIDATION FAILED:", file=sys.stderr)
        for err in all_errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    # Preferred display order
    order = [
        "cnc-vertical-machining-center",
        "cnc-lathe-turning-center",
        "cnc-hydraulic-press-brake",
        "woodworking-cnc-machining-center",
        "industrial-edgebanding-machine",
        "plastic-injection-molding-machine",
    ]
    order_map = {cid: idx for idx, cid in enumerate(order)}
    checklists.sort(key=lambda c: (order_map.get(c["id"], 999), c["id"]))

    if args.check_links:
        urls = collect_urls(checklists)
        link_failures = check_urls_live(urls)
        if link_failures:
            print("LINK CHECK FAILED:", file=sys.stderr)
            for lf in link_failures:
                print(f"  - {lf}", file=sys.stderr)
            return 1
        print(f"Link check passed: {len(urls) - 1} live URLs returned HTTP 200.")

    MD_DIR.mkdir(parents=True, exist_ok=True)
    SITE_DATA_DIR.mkdir(parents=True, exist_ok=True)
    SITE_SCHEMA_DIR.mkdir(parents=True, exist_ok=True)

    out_of_sync: list[str] = []

    def sync_write(target: Path, content: str) -> None:
        if args.check:
            if not target.exists() or target.read_text(encoding="utf-8") != content:
                out_of_sync.append(str(target.relative_to(REPO_ROOT)))
        else:
            target.write_text(content, encoding="utf-8")

    for c in checklists:
        md_content = render_markdown(c)
        sync_write(MD_DIR / f"{c['id']}.md", md_content)
        sync_write(SITE_DATA_DIR / f"{c['id']}.json", json.dumps(c, indent=2, ensure_ascii=False) + "\n")

    bundle = {
        "schema_version": "1.0.0",
        "generated_by": "WeSellMachines.com Inspection Checklists Builder",
        "maintainer": {
            "name": "inż. Marcin Białczyk",
            "organization": "WeSellMachines.com (Spartacus Machinery Sp. z o.o.)",
            "url": "https://www.wesellmachines.com/marcin-bialczyk/",
        },
        "total_checklists": len(checklists),
        "total_checkpoints": sum(
            len(sec["items"]) for c in checklists for sec in c["sections"]
        ),
        "checklists": checklists,
    }
    sync_write(
        SITE_DATA_DIR / "checklists.json",
        json.dumps(bundle, indent=2, ensure_ascii=False) + "\n",
    )

    schema_text = SCHEMA_PATH.read_text(encoding="utf-8")
    sync_write(SITE_SCHEMA_DIR / "checklist.schema.json", schema_text)
    sync_write(SITE_DIR / "sitemap.xml", build_sitemap(checklists))
    sync_write(
        SITE_DIR / "robots.txt",
        f"User-agent: *\nAllow: /\n\nSitemap: {PAGES_BASE_URL}/sitemap.xml\n",
    )

    if args.check and out_of_sync:
        print("GENERATED FILES OUT OF SYNC (run python3 scripts/build.py):", file=sys.stderr)
        for p in out_of_sync:
            print(f"  - {p}", file=sys.stderr)
        return 1

    print(
        f"OK: Validated & built {bundle['total_checklists']} checklists "
        f"({bundle['total_checkpoints']} checkpoints)."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
