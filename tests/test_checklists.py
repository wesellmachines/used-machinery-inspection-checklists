#!/usr/bin/env python3
"""Automated test suite for used-machinery-inspection-checklists."""

from __future__ import annotations

import json
import re
import unittest
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
JSON_DIR = REPO_ROOT / "checklists" / "json"
MD_DIR = REPO_ROOT / "checklists" / "markdown"
SITE_DIR = REPO_ROOT / "site"


class ChecklistSuiteTests(unittest.TestCase):
    def test_six_checklists_present(self) -> None:
        json_files = sorted(JSON_DIR.glob("*.json"))
        self.assertGreaterEqual(len(json_files), 6, "Expected at least 6 checklists")
        for jf in json_files:
            md_file = MD_DIR / f"{jf.stem}.md"
            self.assertTrue(md_file.exists(), f"Missing generated Markdown: {md_file}")

    def test_bundle_matches_sources(self) -> None:
        bundle = json.loads((SITE_DIR / "data" / "checklists.json").read_text(encoding="utf-8"))
        self.assertEqual(bundle["total_checklists"], len(list(JSON_DIR.glob("*.json"))))
        self.assertGreaterEqual(bundle["total_checkpoints"], 90)
        ids = [c["id"] for c in bundle["checklists"]]
        self.assertEqual(len(ids), len(set(ids)), "Checklist IDs must be unique")

    def test_author_and_wsm_links_present(self) -> None:
        for jf in sorted(JSON_DIR.glob("*.json")):
            data = json.loads(jf.read_text(encoding="utf-8"))
            self.assertIn("Marcin Białczyk", data["author"]["name"])
            self.assertEqual(
                data["author"]["profile_url"],
                "https://www.wesellmachines.com/marcin-bialczyk/",
            )
            self.assertTrue(
                data["wsm_links"]["primary_category_url"].startswith(
                    "https://www.wesellmachines.com/"
                )
            )
            self.assertEqual(
                data["wsm_links"]["appraisal_url"],
                "https://www.wesellmachines.com/machine-appraisal/",
            )

    def test_site_links_are_dofollow(self) -> None:
        index_html = (SITE_DIR / "index.html").read_text(encoding="utf-8")
        app_js = (SITE_DIR / "assets" / "app.js").read_text(encoding="utf-8")
        self.assertNotIn("nofollow", index_html.lower(), "Site HTML must keep links dofollow")
        self.assertNotIn("nofollow", app_js.lower(), "Site JS must keep links dofollow")
        self.assertIn("https://www.wesellmachines.com/", index_html)
        self.assertIn("https://www.wesellmachines.com/marcin-bialczyk/", index_html)

    def test_site_has_json_ld_and_print_css(self) -> None:
        index_html = (SITE_DIR / "index.html").read_text(encoding="utf-8")
        css = (SITE_DIR / "assets" / "style.css").read_text(encoding="utf-8")
        self.assertIn('type="application/ld+json"', index_html)
        self.assertIn("@media print", css)
        # Validate embedded JSON-LD parses cleanly
        ld_matches = re.findall(
            r'<script[^>]+application/ld\+json[^>]*>(.*?)</script>', index_html, re.S
        )
        self.assertGreaterEqual(len(ld_matches), 1)
        for block in ld_matches:
            parsed = json.loads(block)
            self.assertEqual(parsed.get("@context"), "https://schema.org")


if __name__ == "__main__":
    unittest.main()
