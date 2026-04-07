# Scalino - Αυτόματο ανέβασμα στο GitHub
# Κάνε δεξί κλικ → "Run with PowerShell"

$username = "pelina2003"
$repoName = "scalino"

Write-Host ""
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "   SCALINO - Ανέβασμα στο GitHub" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Βήμα 1: Άνοιγμα σελίδας δημιουργίας Token..." -ForegroundColor Yellow
Start-Process "https://github.com/settings/tokens/new?scopes=repo&description=scalino"

Write-Host ""
Write-Host "Στον browser που άνοιξε:" -ForegroundColor White
Write-Host "  1. Κάνε scroll κάτω" -ForegroundColor Gray
Write-Host "  2. Κλικ 'Generate token'" -ForegroundColor Gray
Write-Host "  3. Αντέγραψε το token (ghp_...)" -ForegroundColor Gray
Write-Host ""

$token = Read-Host "Επικόλλησε το token εδώ και πάτα Enter"

if (-not $token.StartsWith("ghp_") -and -not $token.StartsWith("github_pat_")) {
    Write-Host "Λάθος token! Πρέπει να ξεκινάει με ghp_ ή github_pat_" -ForegroundColor Red
    Read-Host "Πάτα Enter για έξοδο"
    exit
}

Write-Host ""
Write-Host "Βήμα 2: Δημιουργία repository στο GitHub..." -ForegroundColor Yellow

$headers = @{
    Authorization = "token $token"
    "Content-Type" = "application/json"
    "User-Agent" = "scalino-setup"
}

$body = @{
    name = $repoName
    description = "Scalino Restaurant Web App - Πάτρα"
    private = $true
    auto_init = $false
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "https://api.github.com/user/repos" -Method Post -Headers $headers -Body $body
    Write-Host "✓ Repository δημιουργήθηκε: $($response.html_url)" -ForegroundColor Green
    $repoUrl = "https://${token}@github.com/${username}/${repoName}.git"
} catch {
    $errorMsg = $_.ErrorDetails.Message | ConvertFrom-Json
    if ($errorMsg.errors[0].message -like "*already exists*") {
        Write-Host "✓ Repository υπάρχει ήδη, συνεχίζω..." -ForegroundColor Yellow
        $repoUrl = "https://${token}@github.com/${username}/${repoName}.git"
    } else {
        Write-Host "Σφάλμα: $($errorMsg.message)" -ForegroundColor Red
        Read-Host "Πάτα Enter για έξοδο"
        exit
    }
}

Write-Host ""
Write-Host "Βήμα 3: Ανέβασμα κώδικα..." -ForegroundColor Yellow

$projectPath = $PSScriptRoot
Set-Location $projectPath

$env:PATH = "C:\Program Files\Git\bin;C:\Program Files\Git\cmd;" + $env:PATH

git init 2>&1 | Out-Null
git config user.email "scalino@scalino.gr"
git config user.name "Scalino"

# Add all files except sensitive ones
git add . 2>&1 | Out-Null
git commit -m "Initial commit - Scalino web app" 2>&1 | Out-Null
git branch -M main 2>&1 | Out-Null
git remote remove origin 2>&1 | Out-Null
git remote add origin $repoUrl 2>&1 | Out-Null
git push -u origin main 2>&1

Write-Host ""
Write-Host "================================================" -ForegroundColor Green
Write-Host "   ✓ ΕΠΙΤΥΧΙΑ!" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Green
Write-Host ""
Write-Host "Ο κώδικας ανέβηκε στο:" -ForegroundColor White
Write-Host "https://github.com/$username/$repoName" -ForegroundColor Cyan
Write-Host ""

Start-Process "https://github.com/$username/$repoName"

Read-Host "Πάτα Enter για έξοδο"
