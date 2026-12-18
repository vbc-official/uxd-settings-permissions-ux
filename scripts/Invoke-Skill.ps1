<#
.SYNOPSIS
PowerShell runner for standalone skill repository uxd-settings-permissions-ux.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal', 'Playbook')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/uxd-settings-permissions-ux'
)

$ErrorActionPreference = 'Stop'
$SkillId = '290'
$SkillSlug = 'uxd-settings-permissions-ux'
$RepoUrl = 'https://github.com/vbc-official/uxd-settings-permissions-ux.git'

$RequiredInputs = @(
    @{ Field = 'Role & Permission Model'; Detail = 'Roles (Owner, Admin, Editor, Viewer, Custom) and granular capabilities.' },
    @{ Field = 'Billing & Plan Rules'; Detail = 'Seat-based vs. usage-based pricing, proration rules, invoices, and payment methods.' },
    @{ Field = 'Save & Audit Pattern'; Detail = 'Auto-save vs. explicit Save/Discard bar, and audit log requirements.' },
    @{ Field = 'Security Policies'; Detail = '2FA/MFA, SSO/SAML, API key management, and session revocation needs.' }
)
$Checklist = @(
    'Settings IA separating Personal vs. Workspace scopes.',
    'RBAC role summary and permission matrix spec with last-owner guardrails.',
    'Billing & seat-proration preview flow.',
    'Save-pattern standard, dirty-form guard, and Danger Zone confirmation specs.'
)

$WorkflowSteps = @(
    @{ Step = 'Organize Settings Information Architecture'; Actions = @('Separate Personal Preferences (profile, notifications, theme) from Workspace/Organization Settings (team, billing, security).', 'Keep settings navigation shallow (1-level sidebar + tabbed sections) with clear section descriptions.') },
    @{ Step = 'Design Scannable RBAC & Member Management'; Actions = @('Display role presets with plain-language capability summaries before exposing granular permission checkboxes.', 'Show clear pending-invite status, last-active timestamp, and role-change impact (including preventing removal of the last Owner).') },
    @{ Step = 'Build Transparent Billing & Plan Controls'; Actions = @('Surface current plan, billing cycle, seat utilization (e.g., 8 of 10 seats used), and next invoice estimate upfront.', 'Show exact prorated cost or credit before confirming seat additions, upgrades, or downgrades.') },
    @{ Step = 'Standardize Save Patterns & Unsaved-Changes Guards'; Actions = @('Use instant auto-save with subtle feedback for low-risk preferences; use explicit ''Save changes'' + ''Discard'' bar for multi-field or high-impact configs.', 'Prompt users before navigating away from dirty forms.') },
    @{ Step = 'Design Danger Zones & Read-Only Permission States'; Actions = @('Isolate destructive actions (Delete workspace, Transfer ownership) in a dedicated Danger Zone requiring typed confirmation.', 'For unauthorized viewers, show disabled/read-only states with a tooltip explaining which role is needed rather than silently hiding or breaking controls.') }
)
$Rules = @(
    'Last-Owner Guard: System must block downgrading or removing the sole Owner until ownership is transferred.',
    'Typed Confirmation Rule: Irreversible deletion of a workspace/project requires typing the exact resource name (not just clicking ''Delete'').',
    'Save Pattern Consistency: Never mix auto-save toggles and manual-save text inputs inside the same form card.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Designing Clear Role Permissions, Billing, and Account Settings UI'
            Category = 'UI/UX & Design Systems'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Playbook' {
        Write-Output "Playbook for $SkillSlug ($SkillId)"
        for ($i = 0; $i -lt $WorkflowSteps.Count; $i++) {
            Write-Output ("{0}. {1}" -f ($i + 1), $WorkflowSteps[$i].Step)
            foreach ($act in $WorkflowSteps[$i].Actions) { Write-Output "   - $act" }
        }
        Write-Output "Rules:"
        foreach ($r in $Rules) { Write-Output "  * $r" }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
