---
name: uxd-settings-permissions-ux
description: >-
  Use when: Designing B2B admin consoles, workspace settings, role-based access control (RBAC) matrices, or billing portals. Architects self-explanatory settings, RBAC permission matrices, team member management, and billing interfaces that prevent accidental lockouts and reduce admin support tickets. Produces: Settings IA separating Personal vs. Workspace scopes. | Kích hoạt khi cần: Thiết kế giao diện phân quyền RBAC, thanh toán và cài đặt tài khoản rõ ràng - Kiến trúc màn hình cài đặt tự giải thích, ma trận phân quyền theo vai trò (RBAC), quản lý thành viên và thanh toán giúp ngăn khóa nhầm tài khoản và giảm ticket hỗ trợ quản trị viên..
---

# Designing Clear Role Permissions, Billing, and Account Settings UI (Thiết kế giao diện phân quyền RBAC, thanh toán và cài đặt tài khoản rõ ràng)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** UI/UX & Design Systems | **Repository:** `vbc-official/uxd-settings-permissions-ux`
> **VI Summary:** Kiến trúc màn hình cài đặt tự giải thích, ma trận phân quyền theo vai trò (RBAC), quản lý thành viên và thanh toán giúp ngăn khóa nhầm tài khoản và giảm ticket hỗ trợ quản trị viên.

## 1. When to Use / Khi nào kích hoạt
- Designing B2B admin consoles, workspace settings, role-based access control (RBAC) matrices, or billing portals.
- Fixing confusing permission toggles where admins cannot tell what a role can actually see or do.
- Adding safe-guards around destructive workspace actions, ownership transfers, and seat changes.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Group settings by user mental model (Account, Team & Roles, Billing, Security, Integrations) with a persistent search or left sub-nav.
- Make permission inheritance and effective access explicit; never force admins to decode cryptic boolean grids.
- Protect irreversible actions (account deletion, SSO enforcement, ownership transfer) with explicit friction and impact previews.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Role & Permission Model** | Roles (Owner, Admin, Editor, Viewer, Custom) and granular capabilities. |
| **Billing & Plan Rules** | Seat-based vs. usage-based pricing, proration rules, invoices, and payment methods. |
| **Save & Audit Pattern** | Auto-save vs. explicit Save/Discard bar, and audit log requirements. |
| **Security Policies** | 2FA/MFA, SSO/SAML, API key management, and session revocation needs. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
### Step 1: Organize Settings Information Architecture
  - Separate Personal Preferences (profile, notifications, theme) from Workspace/Organization Settings (team, billing, security).
  - Keep settings navigation shallow (1-level sidebar + tabbed sections) with clear section descriptions.

### Step 2: Design Scannable RBAC & Member Management
  - Display role presets with plain-language capability summaries before exposing granular permission checkboxes.
  - Show clear pending-invite status, last-active timestamp, and role-change impact (including preventing removal of the last Owner).

### Step 3: Build Transparent Billing & Plan Controls
  - Surface current plan, billing cycle, seat utilization (e.g., 8 of 10 seats used), and next invoice estimate upfront.
  - Show exact prorated cost or credit before confirming seat additions, upgrades, or downgrades.

### Step 4: Standardize Save Patterns & Unsaved-Changes Guards
  - Use instant auto-save with subtle feedback for low-risk preferences; use explicit 'Save changes' + 'Discard' bar for multi-field or high-impact configs.
  - Prompt users before navigating away from dirty forms.

### Step 5: Design Danger Zones & Read-Only Permission States
  - Isolate destructive actions (Delete workspace, Transfer ownership) in a dedicated Danger Zone requiring typed confirmation.
  - For unauthorized viewers, show disabled/read-only states with a tooltip explaining which role is needed rather than silently hiding or breaking controls.

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Last-Owner Guard: System must block downgrading or removing the sole Owner until ownership is transferred.
- Typed Confirmation Rule: Irreversible deletion of a workspace/project requires typing the exact resource name (not just clicking 'Delete').
- Save Pattern Consistency: Never mix auto-save toggles and manual-save text inputs inside the same form card.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Mixing auto-saving switches with a 'Save' button at the bottom of the same page, leaving users unsure what saved.
- [!] Hiding billing cancellation or invoice history behind support contact forms, eroding trust.
- [!] Allowing admins to lock themselves out when toggling IP allowlists or SSO enforcement without a test/recovery flow.

### Verification Checklist
- [ ] Settings IA separating Personal vs. Workspace scopes.
- [ ] RBAC role summary and permission matrix spec with last-owner guardrails.
- [ ] Billing & seat-proration preview flow.
- [ ] Save-pattern standard, dirty-form guard, and Danger Zone confirmation specs.
