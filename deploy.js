#!/usr/bin/env node

/**
 * Deployment script for Global Go static site
 * This script helps ensure proper deployment to Vercel
 */

const fs = require('fs');
const path = require('path');

console.log('🚀 Starting Global Go deployment preparation...');

// Check if required files exist
const requiredFiles = [
  'index.html',
  'manifest.json',
  'sw.js',
  'vercel.json',
  'package.json'
];

console.log('📋 Checking required files...');
let allFilesExist = true;

requiredFiles.forEach(file => {
  if (fs.existsSync(path.join(__dirname, file))) {
    console.log(`✅ ${file} - Found`);
  } else {
    console.log(`❌ ${file} - Missing`);
    allFilesExist = false;
  }
});

// Check directory structure
const requiredDirs = ['css', 'js', 'assets'];
console.log('\n📁 Checking directory structure...');

requiredDirs.forEach(dir => {
  if (fs.existsSync(path.join(__dirname, dir))) {
    const files = fs.readdirSync(path.join(__dirname, dir));
    console.log(`✅ ${dir}/ - Found (${files.length} files)`);
  } else {
    console.log(`⚠️  ${dir}/ - Missing (optional)`);
  }
});

// Validate vercel.json
console.log('\n🔧 Validating vercel.json...');
try {
  const vercelConfig = JSON.parse(fs.readFileSync(path.join(__dirname, 'vercel.json'), 'utf8'));
  
  if (vercelConfig.version === 2) {
    console.log('✅ Vercel config version is correct');
  }
  
  if (vercelConfig.builds && vercelConfig.builds.length > 0) {
    console.log('✅ Build configuration found');
  }
  
  if (vercelConfig.rewrites && vercelConfig.rewrites.length > 0) {
    console.log('✅ Rewrite rules configured (prevents 404 errors)');
  }
  
} catch (error) {
  console.log('❌ Error reading vercel.json:', error.message);
  allFilesExist = false;
}

// Final status
console.log('\n' + '='.repeat(50));
if (allFilesExist) {
  console.log('🎉 Deployment preparation complete!');
  console.log('📝 Next steps:');
  console.log('   1. Run: npm install');
  console.log('   2. Run: npm run deploy');
  console.log('   3. Or run: vercel --prod');
} else {
  console.log('⚠️  Some issues found. Please fix them before deploying.');
}
console.log('='.repeat(50));
