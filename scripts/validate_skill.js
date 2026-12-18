#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
