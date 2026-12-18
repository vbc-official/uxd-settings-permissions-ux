#!/usr/bin/env python3
"""Python runner and input validator for uxd-settings-permissions-ux."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "290",
  "slug": "uxd-settings-permissions-ux",
  "title": "Designing Clear Role Permissions, Billing, and Account Settings UI",
  "description": "Architects self-explanatory settings, RBAC permission matrices, team member management, and billing interfaces that prevent accidental lockouts and reduce admin support tickets.",
  "category": "UI/UX & Design Systems",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Role & Permission Model",
      "detail": "Roles (Owner, Admin, Editor, Viewer, Custom) and granular capabilities."
    },
    {
      "field": "Billing & Plan Rules",
      "detail": "Seat-based vs. usage-based pricing, proration rules, invoices, and payment methods."
    },
    {
      "field": "Save & Audit Pattern",
      "detail": "Auto-save vs. explicit Save/Discard bar, and audit log requirements."
    },
    {
      "field": "Security Policies",
      "detail": "2FA/MFA, SSO/SAML, API key management, and session revocation needs."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Organize Settings Information Architecture",
      "actions": [
        "Separate Personal Preferences (profile, notifications, theme) from Workspace/Organization Settings (team, billing, security).",
        "Keep settings navigation shallow (1-level sidebar + tabbed sections) with clear section descriptions."
      ]
    },
    {
      "stepTitle": "Design Scannable RBAC & Member Management",
      "actions": [
        "Display role presets with plain-language capability summaries before exposing granular permission checkboxes.",
        "Show clear pending-invite status, last-active timestamp, and role-change impact (including preventing removal of the last Owner)."
      ]
    },
    {
      "stepTitle": "Build Transparent Billing & Plan Controls",
      "actions": [
        "Surface current plan, billing cycle, seat utilization (e.g., 8 of 10 seats used), and next invoice estimate upfront.",
        "Show exact prorated cost or credit before confirming seat additions, upgrades, or downgrades."
      ]
    },
    {
      "stepTitle": "Standardize Save Patterns & Unsaved-Changes Guards",
      "actions": [
        "Use instant auto-save with subtle feedback for low-risk preferences; use explicit 'Save changes' + 'Discard' bar for multi-field or high-impact configs.",
        "Prompt users before navigating away from dirty forms."
      ]
    },
    {
      "stepTitle": "Design Danger Zones & Read-Only Permission States",
      "actions": [
        "Isolate destructive actions (Delete workspace, Transfer ownership) in a dedicated Danger Zone requiring typed confirmation.",
        "For unauthorized viewers, show disabled/read-only states with a tooltip explaining which role is needed rather than silently hiding or breaking controls."
      ]
    }
  ],
  "rules": [
    "Last-Owner Guard: System must block downgrading or removing the sole Owner until ownership is transferred.",
    "Typed Confirmation Rule: Irreversible deletion of a workspace/project requires typing the exact resource name (not just clicking 'Delete').",
    "Save Pattern Consistency: Never mix auto-save toggles and manual-save text inputs inside the same form card."
  ],
  "pitfalls": [
    "Mixing auto-saving switches with a 'Save' button at the bottom of the same page, leaving users unsure what saved.",
    "Hiding billing cancellation or invoice history behind support contact forms, eroding trust.",
    "Allowing admins to lock themselves out when toggling IP allowlists or SSO enforcement without a test/recovery flow."
  ],
  "checklist": [
    "Settings IA separating Personal vs. Workspace scopes.",
    "RBAC role summary and permission matrix spec with last-owner guardrails.",
    "Billing & seat-proration preview flow.",
    "Save-pattern standard, dirty-form guard, and Danger Zone confirmation specs."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
