$commitMessage = Read-Host "Enter commit message"
$repoUrl = Read-Host "Enter GitHub repository URL"

if ([string]::IsNullOrWhiteSpace($commitMessage)) {
    Write-Host "Commit message is required." -ForegroundColor Red
    exit
}

if ([string]::IsNullOrWhiteSpace($repoUrl)) {
    Write-Host "Repository URL is required." -ForegroundColor Red
    exit
}

if (-not (Test-Path ".git")) {
    git init
}

git add .

$status = git status --porcelain

if ([string]::IsNullOrWhiteSpace($status)) {
    Write-Host "No changes to commit." -ForegroundColor Yellow
} else {
    git commit -m "$commitMessage"
}

git branch -M main

$remoteExists = git remote get-url origin 2>$null

if ([string]::IsNullOrWhiteSpace($remoteExists)) {
    git remote add origin $repoUrl
} else {
    git remote set-url origin $repoUrl
}

git push -u origin main

Write-Host "Project pushed to GitHub successfully." -ForegroundColor Green
