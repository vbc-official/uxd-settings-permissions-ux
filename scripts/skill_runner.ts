import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
