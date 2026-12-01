# Student Names: Meiirzhan Kuantay, Aidar Aubenov, Miras Kadyrkhan
# Student IDs: 240116027, 240116033, 240116074
# Course: PED 379 — Web Programming
# Section: 03
# Assignment: Midterm 2 Project

"""Synchronize StudyHub student metadata and submission links from one place.

Edit `project-metadata.json` once, then run:
  python3 scripts/sync-metadata.py          # Update headers, index.html, README.md, DESIGN-SPECIFICATION.md
  python3 scripts/sync-metadata.py --check  # Verify whether any placeholders still need manual values
  python3 scripts/sync-metadata.py --zip    # Build a clean Moodle submission ZIP in the parent folder
"""

from __future__ import annotations

import argparse
import html
import json
import re
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
METADATA_FILE = ROOT / "project-metadata.json"

EXCLUDED_ZIP_PARTS = {
    ".git",
    "__pycache__",
    "node_modules",
    ".vscode",
    ".idea",
    "dist",
    "tmp",
}
EXCLUDED_ZIP_FILES = {".DS_Store", "Thumbs.db", "desktop.ini"}


def load_metadata(metadata_path: Path = METADATA_FILE) -> dict:
    with metadata_path.open("r", encoding="utf-8") as handle:
        return json.load(handle)


def format_member_summary(metadata: dict) -> tuple[str, str]:
    members = metadata.get("members", [])
    names = ", ".join(m.get("name", "").strip() for m in members if m.get("name", "").strip())
    ids = ", ".join(m.get("id", "").strip() for m in members if m.get("id", "").strip())
    is_default_names = all(m.get("name", "").startswith("[Full Name") for m in members) if members else True
    is_default_ids = all(m.get("id", "").startswith("[Student ID") for m in members) if members else True
    return (
        "[Full names]" if is_default_names else names,
        "[Student IDs]" if is_default_ids else ids,
    )


def build_header_block(style: str, names: str, ids: str, course: str, section: str, assignment: str) -> str:
    lines = [
        f"Student Names: {names}",
        f"Student IDs: {ids}",
        f"Course: {course}",
        f"Section: {section}",
        f"Assignment: {assignment}",
    ]
    if style == "html":
        inner = "\n".join(f"  {line}" for line in lines)
        return f"<!--\n{inner}\n-->"
    if style == "css":
        inner = "\n".join(f"  {line}" for line in lines)
        return f"/*\n{inner}\n*/"
    if style == "js":
        return "\n".join(f"// {line}" for line in lines)
    if style == "py":
        return "\n".join(f"# {line}" for line in lines)
    raise ValueError(f"Unsupported header style: {style}")


def replace_top_header(file_path: Path, style: str, header_block: str) -> None:
    content = file_path.read_text(encoding="utf-8")
    patterns = {
        "html": r"^<!--\s*\n\s*Student Names:.*?\n-->",
        "css": r"^/\*\s*\n\s*Student Names:.*?\n\*/",
        "js": r"^// Student Names:.*?\n// Student IDs:.*?\n// Course:.*?\n// Section:.*?\n// Assignment:.*?\n",
        "py": r"^# Student Names:.*?\n# Student IDs:.*?\n# Course:.*?\n# Section:.*?\n# Assignment:.*?\n",
    }
    pattern = patterns[style]
    if style in {"js", "py"}:
        header_block = header_block + "\n"
    updated, count = re.subn(pattern, header_block, content, count=1, flags=re.DOTALL)
    if count != 1:
        raise RuntimeError(f"Could not find standard metadata header at top of {file_path}")
    file_path.write_text(updated, encoding="utf-8")


def replace_marked_block(file_path: Path, marker_name: str, replacement: str) -> None:
    content = file_path.read_text(encoding="utf-8")
    start_tag = f"<!-- METADATA:{marker_name}:START -->"
    end_tag = f"<!-- METADATA:{marker_name}:END -->"
    pattern = re.compile(
        re.escape(start_tag) + r".*?" + re.escape(end_tag),
        flags=re.DOTALL,
    )
    new_block = f"{start_tag}{replacement}{end_tag}"
    updated, count = pattern.subn(lambda _: new_block, content, count=1)
    if count != 1:
        raise RuntimeError(f"Missing metadata marker {marker_name} in {file_path}")
    file_path.write_text(updated, encoding="utf-8")


def sync_all(root: Path = ROOT) -> None:
    metadata = load_metadata(root / "project-metadata.json")
    names, ids = format_member_summary(metadata)
    course = metadata["course"]
    section = metadata["section"]
    assignment = metadata["assignment"]
    contact_email = metadata["contactEmail"]
    links = metadata["links"]
    members = metadata["members"]

    # 1. Source file headers
    replace_top_header(
        root / "index.html",
        "html",
        build_header_block("html", names, ids, course, section, assignment),
    )
    replace_top_header(
        root / "styles.css",
        "css",
        build_header_block("css", names, ids, course, section, assignment),
    )
    replace_top_header(
        root / "app.js",
        "js",
        build_header_block("js", names, ids, course, section, assignment),
    )
    replace_top_header(
        root / "scripts" / "sync-metadata.py",
        "py",
        build_header_block("py", names, ids, course, section, assignment),
    )

    # 2. index.html footer metadata
    safe_section = html.escape(section)
    safe_names = html.escape(names)
    safe_email = html.escape(contact_email)
    email_label = "Contact (Placeholder):" if contact_email.endswith(".example") else "Contact:"
    replace_marked_block(
        root / "index.html",
        "FOOTER_SECTION",
        f"<li><strong>Section:</strong> {safe_section}</li>",
    )
    replace_marked_block(
        root / "index.html",
        "FOOTER_TEAM",
        f"<li><strong>Team Members:</strong> {safe_names}</li>",
    )
    replace_marked_block(
        root / "index.html",
        "FOOTER_CONTACT",
        f'<li><strong>{email_label}</strong> <a href="mailto:{safe_email}">{safe_email}</a></li>',
    )

    # 3. README.md metadata blocks
    replace_marked_block(root / "README.md", "SECTION", f"`{section}`")

    rows = [
        "| Member | Full Name | Student ID | Role |",
        "| --- | --- | --- | --- |",
    ]
    for idx, member in enumerate(members, start=1):
        rows.append(
            f"| **Member {idx}** | `{member['name']}` | `{member['id']}` | {member['responsibility']} |"
        )
    replace_marked_block(root / "README.md", "MEMBERS", "\n" + "\n".join(rows) + "\n")

    canva_val = links["canva"]
    github_val = links["github"]
    live_val = links["liveApp"]
    links_md = "\n".join(
        [
            "",
            f"- **Canva Design Link:** `{canva_val}`" if canva_val.startswith("[") else f"- **Canva Design Link:** {canva_val}",
            f"- **GitHub Repository Link:** `{github_val}`" if github_val.startswith("[") else f"- **GitHub Repository Link:** {github_val}",
            f"- **Live Deployed Application Link:** `{live_val}`" if live_val.startswith("[") else f"- **Live Deployed Application Link:** {live_val}",
            "",
        ]
    )
    replace_marked_block(root / "README.md", "LINKS", links_md)

    # 4. DESIGN-SPECIFICATION.md Canva link & team members
    canva_display = f"`{canva_val}`" if canva_val.startswith("[") else canva_val
    replace_marked_block(root / "DESIGN-SPECIFICATION.md", "CANVA_LINK", canva_display)
    team_summary = ", ".join(f"{m['name']} ({m['id']})" for m in members)
    replace_marked_block(root / "DESIGN-SPECIFICATION.md", "TEAM_LINE", team_summary)


def check_placeholders(root: Path = ROOT) -> list[str]:
    metadata = load_metadata(root / "project-metadata.json")
    pending: list[str] = []

    if "[" in metadata.get("section", ""):
        pending.append("section")
    if metadata.get("contactEmail", "").endswith(".example"):
        pending.append("contactEmail (placeholder .example domain)")

    for key, val in metadata.get("links", {}).items():
        if "[" in val:
            pending.append(f"links.{key}")

    for idx, member in enumerate(metadata.get("members", []), start=1):
        if "[" in member.get("name", ""):
            pending.append(f"members[{idx}].name")
        if "[" in member.get("id", ""):
            pending.append(f"members[{idx}].id")

    return pending


def build_zip_archive(root: Path = ROOT) -> Path:
    archive_path = root.parent / f"{root.name}.zip"
    if archive_path.exists():
        archive_path.unlink()

    with zipfile.ZipFile(archive_path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for item in sorted(root.rglob("*")):
            rel_parts = item.relative_to(root).parts
            if any(part in EXCLUDED_ZIP_PARTS for part in rel_parts):
                continue
            if item.name in EXCLUDED_ZIP_FILES or item.suffix == ".zip" or item.suffix == ".pyc":
                continue
            arcname = Path(root.name) / item.relative_to(root)
            zf.write(item, arcname)

    return archive_path


def main() -> int:
    parser = argparse.ArgumentParser(description="Manage StudyHub project metadata and clean ZIP packaging.")
    parser.add_argument("--check", action="store_true", help="Report unfilled student placeholders (exits 1 if any remain).")
    parser.add_argument("--zip", action="store_true", help="Create a clean submission ZIP archive after syncing metadata.")
    args = parser.parse_args()

    sync_all(ROOT)
    print("Synchronized metadata across index.html, styles.css, app.js, scripts/sync-metadata.py, README.md, and DESIGN-SPECIFICATION.md.")

    pending = check_placeholders(ROOT)
    if args.check:
        if pending:
            print("Pending manual placeholders in project-metadata.json:")
            for item in pending:
                print(f"  - {item}")
            return 1
        print("All manual placeholders in project-metadata.json are filled.")

    if args.zip:
        archive = build_zip_archive(ROOT)
        print(f"Created clean submission archive: {archive}")

    return 0


if __name__ == "__main__":
    sys.exit(main())
