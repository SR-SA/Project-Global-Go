# Git Repository Cleanup Script
# This script stages the .gitignore file, removes cached files from git tracking,
# and recommits the cleaned repository

Write-Host "🚀 Starting Git Repository Cleanup..." -ForegroundColor Green
Write-Host ""

# Check if we're in a git repository
if (-not (Test-Path ".git")) {
    Write-Host "❌ Error: Not in a git repository. Please run this script from the root of your git repository." -ForegroundColor Red
    exit 1
}

# Check if git is available
try {
    git --version | Out-Null
} catch {
    Write-Host "❌ Error: Git is not installed or not available in PATH." -ForegroundColor Red
    exit 1
}

Write-Host "📋 Current git status:" -ForegroundColor Yellow
git status --short

Write-Host ""
Write-Host "📝 Staging .gitignore file..." -ForegroundColor Cyan
git add .gitignore

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ .gitignore staged successfully" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to stage .gitignore" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "🧹 Removing all files from git cache (this may take a moment)..." -ForegroundColor Cyan
git rm -r --cached .

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Git cache cleared successfully" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to clear git cache" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "📁 Re-adding files according to new .gitignore..." -ForegroundColor Cyan
git add .

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Files re-added successfully" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to re-add files" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "📊 Files that will be committed:" -ForegroundColor Yellow
git diff --cached --name-status

Write-Host ""
$commitMessage = "chore: update .gitignore and remove tracked files that should be ignored"

Write-Host "💾 Committing changes with message: '$commitMessage'" -ForegroundColor Cyan
git commit -m $commitMessage

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Changes committed successfully" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to commit changes" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "📈 Final git status:" -ForegroundColor Yellow
git status

Write-Host ""
Write-Host "🎉 Git repository cleanup completed successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Summary of actions performed:" -ForegroundColor Cyan
Write-Host "  • Enhanced .gitignore with comprehensive patterns" -ForegroundColor White
Write-Host "  • Staged .gitignore file" -ForegroundColor White
Write-Host "  • Removed all files from git cache" -ForegroundColor White
Write-Host "  • Re-added files according to new .gitignore rules" -ForegroundColor White
Write-Host "  • Committed the cleaned repository" -ForegroundColor White
Write-Host ""
Write-Host "💡 Next steps:" -ForegroundColor Yellow
Write-Host "  • Review the changes with: git log --oneline -5" -ForegroundColor White
Write-Host "  • Push changes to remote: git push origin main" -ForegroundColor White
Write-Host "  • Check repository size reduction with: git count-objects -vH" -ForegroundColor White
