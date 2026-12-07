#!/usr/bin/env python3
"""Convert public/projects/projects.csv into src/components/routes/projects/projects.json.

The CSV is the source of truth for project metadata; this script regenerates
the JSON consumed by the landing page at build time.
"""

import csv
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CSV_PATH = ROOT / "public/projects/projects.csv"
JSON_PATH = ROOT / "src/components/routes/projects/projects.json"


def main() -> None:
    with CSV_PATH.open(newline="") as f:
        rows = list(csv.DictReader(f))
    JSON_PATH.write_text(json.dumps(rows, indent=2) + "\n")
    print(f"{len(rows)} projects -> {JSON_PATH.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
