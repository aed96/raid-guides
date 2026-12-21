# One-time setup, per computer, for syncing the git-ignored private notes
# (CLAUDE.md, .todo, sources/, TFA/) through a separate private GitHub repo.
# The repo is the site's own address with "-notes" added. Safe to run again.
#
#   powershell -ExecutionPolicy Bypass -File tools\notes-setup.ps1
#       Sets it up and lists any note files that differ from GitHub's copy. Changes nothing else.
#   powershell -ExecutionPolicy Bypass -File tools\notes-setup.ps1 -UseGitHubCopy
#       Same, then replaces the differing files with GitHub's copy.
#
# Afterwards: git notes-get to start, git notes-save to finish, git notes-status to see changes.

param([switch]$UseGitHubCopy)

function Invoke-Git { git @args; if ($LASTEXITCODE -ne 0) { throw "git $($args -join ' ') failed" } }

Set-Location (Split-Path $PSScriptRoot -Parent)
$notesUrl = ((git remote get-url origin) -replace '\.git$', '') + '-notes.git'

if (-not (Test-Path .notes)) {
    "Getting the notes from $notesUrl"
    Invoke-Git clone -q --bare $notesUrl .notes
    Invoke-Git --git-dir=.notes config core.bare false
    Invoke-Git --git-dir=.notes config core.worktree ..
    Invoke-Git --git-dir=.notes config status.showUntrackedFiles no
    Invoke-Git --git-dir=.notes config remote.origin.fetch '+refs/heads/*:refs/remotes/origin/*'
    Invoke-Git --git-dir=.notes fetch -q
    Invoke-Git --git-dir=.notes branch -q -u origin/main main
    Invoke-Git --git-dir=.notes reset -q
}

# Keep .notes out of the public site repo
if (-not (Select-String -Path .git\info\exclude -Pattern '^/\.notes/$' -Quiet)) {
    Add-Content .git\info\exclude "`n/.notes/"
}

$n = '!git --git-dir=.notes --work-tree=.'
Invoke-Git config --global alias.notes-git $n
Invoke-Git config --global alias.notes-status "$n status --short"
Invoke-Git config --global alias.notes-get "$n pull --ff-only"
Invoke-Git config --global alias.notes-save "$n add -A -f -- CLAUDE.md .todo sources TFA && { git --git-dir=.notes --work-tree=. commit -q -m notes || true; } && git --git-dir=.notes --work-tree=. push -q"

$changed = git notes-status
if (-not $changed) {
    "Done. The notes match GitHub."
} elseif ($UseGitHubCopy) {
    Invoke-Git notes-git checkout -- .
    "Done. Replaced with GitHub's copy:"
    $changed
} else {
    "Set up. These note files differ from GitHub's copy (M = different, D = missing here):"
    $changed
    ""
    "If GitHub's copy is the newer one, run this again with -UseGitHubCopy."
    "If yours is newer, run: git notes-save"
}
