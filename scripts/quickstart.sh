#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="290"
SKILL_SLUG="uxd-settings-permissions-ux"
REPO_URL="https://github.com/vbc-official/uxd-settings-permissions-ux.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Role & Permission Model" "Roles (Owner, Admin, Editor, Viewer, Custom) and granular capabilities."
  printf '  - %s: %s\n' "Billing & Plan Rules" "Seat-based vs. usage-based pricing, proration rules, invoices, and payment methods."
  printf '  - %s: %s\n' "Save & Audit Pattern" "Auto-save vs. explicit Save/Discard bar, and audit log requirements."
  printf '  - %s: %s\n' "Security Policies" "2FA/MFA, SSO/SAML, API key management, and session revocation needs."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Settings IA separating Personal vs. Workspace scopes."
  printf '%s\n' "2. [ ] RBAC role summary and permission matrix spec with last-owner guardrails."
  printf '%s\n' "3. [ ] Billing & seat-proration preview flow."
  printf '%s\n' "4. [ ] Save-pattern standard, dirty-form guard, and Danger Zone confirmation specs."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
