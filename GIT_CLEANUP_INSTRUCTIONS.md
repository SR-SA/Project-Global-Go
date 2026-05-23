# Git Repository Cleanup Instructions

This guide provides step-by-step instructions for cleaning up your git repository using the enhanced `.gitignore` file.

## 🎯 What This Does

- Stages the updated `.gitignore` file
- Removes all currently tracked files from git cache (without deleting them locally)
- Re-adds files according to the new `.gitignore` rules
- Commits the cleaned repository
- Removes bulky files like `node_modules`, build outputs, and temporary files from git tracking

## 🚀 Method 1: Using PowerShell Script (Recommended)

### Prerequisites
- Git installed and available in PATH
- PowerShell (comes with Windows)
- Be in the root directory of your git repository

### Steps
1. **Open PowerShell in VS Code:**
   - Press `Ctrl + Shift + `` (backtick) to open integrated terminal
   - Or go to `Terminal > New Terminal`

2. **Navigate to your project directory:**
   ```powershell
   cd "c:\Users\hp\OneDrive\Desktop\GG\global-go"
   ```

3. **Run the cleanup script:**
   ```powershell
   .\cleanup-git-repo.ps1
   ```

4. **If you get execution policy error, run:**
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   .\cleanup-git-repo.ps1
   ```

## 🛠️ Method 2: Manual VS Code Git Integration

### Using VS Code's Built-in Git Features

1. **Open Source Control Panel:**
   - Press `Ctrl + Shift + G`
   - Or click the Source Control icon in the sidebar

2. **Stage .gitignore:**
   - Find `.gitignore` in the changes list
   - Click the `+` button next to it to stage

3. **Open VS Code Terminal:**
   - Press `Ctrl + Shift + `` (backtick)

4. **Clear git cache:**
   ```bash
   git rm -r --cached .
   ```

5. **Re-add files:**
   ```bash
   git add .
   ```

6. **Commit changes:**
   - In Source Control panel, type commit message: "chore: update .gitignore and remove tracked files that should be ignored"
   - Press `Ctrl + Enter` or click the checkmark button

## 🖥️ Method 3: Command Line (Manual)

```powershell
# Navigate to project directory
cd "c:\Users\hp\OneDrive\Desktop\GG\global-go"

# Stage .gitignore
git add .gitignore

# Remove all files from cache
git rm -r --cached .

# Re-add files according to new .gitignore
git add .

# Commit changes
git commit -m "chore: update .gitignore and remove tracked files that should be ignored"

# Push to remote (if needed)
git push origin main
```

## 📋 Enhanced .gitignore Features

Your `.gitignore` now includes patterns for:

### Core JavaScript/Node.js
- `node_modules/` - Dependencies
- `npm-debug.log*`, `yarn-debug.log*` - Debug logs
- `.env*` - Environment files

### Build Outputs
- `build/`, `dist/`, `out/` - Build directories
- `.next/` - Next.js build output
- `storybook-static/` - Storybook builds

### Development Tools
- `.eslintcache` - ESLint cache
- `.prettiercache` - Prettier cache
- `coverage/` - Test coverage reports
- `.vscode/` - VS Code settings (optional)

### OS-Specific Files
- `.DS_Store` - macOS
- `Thumbs.db`, `Desktop.ini` - Windows
- `*~` - Linux temporary files

### Package Managers
- `.yarn/` - Yarn v2 cache
- `.pnpm-store/` - PNPM cache
- Lock files (commented out by default)

### Cloud & Deployment
- `.vercel/`, `.netlify/` - Deployment platforms
- `.firebase/` - Firebase
- `.serverless/` - Serverless framework

## ✅ Verification Steps

After running the cleanup:

1. **Check git status:**
   ```bash
   git status
   ```

2. **Verify ignored files:**
   ```bash
   git check-ignore node_modules/
   git check-ignore .env
   ```

3. **Check repository size:**
   ```bash
   git count-objects -vH
   ```

4. **View recent commits:**
   ```bash
   git log --oneline -5
   ```

## 🚨 Important Notes

- **Files are NOT deleted locally** - only removed from git tracking
- **Backup your work** before running if you're unsure
- **Review changes** before pushing to remote repository
- **Team coordination** - inform team members about .gitignore changes

## 🔧 Troubleshooting

### PowerShell Execution Policy Error
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Git Not Found Error
- Ensure Git is installed: [Download Git](https://git-scm.com/download/windows)
- Restart VS Code after installing Git

### Permission Denied
- Run PowerShell as Administrator
- Or use Git Bash instead of PowerShell

### Large Repository Warning
If your repository is very large, the cleanup might take several minutes. This is normal.

## 📞 Need Help?

If you encounter issues:
1. Check the error message carefully
2. Ensure you're in the correct directory
3. Verify git is properly installed
4. Try the manual method if the script fails

## 🎉 Benefits After Cleanup

- ✅ Smaller repository size
- ✅ Faster clone/pull operations  
- ✅ No more accidental commits of build files
- ✅ Cleaner git history
- ✅ Better collaboration experience
