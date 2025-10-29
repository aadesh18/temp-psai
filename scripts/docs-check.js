#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

function checkDocumentation() {
  console.log('📋 Checking documentation completeness...');
  
  let issues = [];
  
  // Check if README.md exists
  const readmePath = path.join(process.cwd(), 'README.md');
  if (!fs.existsSync(readmePath)) {
    issues.push('❌ README.md is missing');
  } else {
    const readme = fs.readFileSync(readmePath, 'utf-8');
    if (readme.length < 100) {
      issues.push('⚠️ README.md is too short (less than 100 characters)');
    }
    if (!readme.includes('# ')) {
      issues.push('⚠️ README.md missing main heading');
    }
    if (!readme.includes('## ')) {
      issues.push('⚠️ README.md missing section headings');
    }
  }
  
  // Check if API documentation was generated
  const apiDocsPath = path.join(process.cwd(), 'docs/api');
  if (!fs.existsSync(apiDocsPath)) {
    issues.push('❌ API documentation directory missing');
  }
  
  // Check if component documentation exists
  const componentDocsPath = path.join(process.cwd(), 'docs/components.md');
  if (!fs.existsSync(componentDocsPath)) {
    issues.push('❌ Component documentation missing');
  }
  
  // Check for JSDoc comments in components
  const componentsDir = path.join(process.cwd(), 'src/components');
  if (fs.existsSync(componentsDir)) {
    const componentFiles = findFiles(componentsDir, '.tsx');
    let undocumentedComponents = 0;
    
    componentFiles.forEach(file => {
      const content = fs.readFileSync(file, 'utf-8');
      if (!content.includes('/**') && !content.includes('//')) {
        undocumentedComponents++;
      }
    });
    
    if (undocumentedComponents > 0) {
      issues.push(`⚠️ ${undocumentedComponents} component(s) lack documentation comments`);
    }
  }
  
  // Check for CHANGELOG.md
  const changelogPath = path.join(process.cwd(), 'CHANGELOG.md');
  if (!fs.existsSync(changelogPath)) {
    issues.push('ℹ️ CHANGELOG.md not found (will be auto-generated on release)');
  }
  
  // Report results
  if (issues.length === 0) {
    console.log('✅ Documentation check passed!');
    process.exit(0);
  } else {
    console.log('\n📋 Documentation Issues Found:');
    issues.forEach(issue => console.log(`  ${issue}`));
    
    const errors = issues.filter(issue => issue.startsWith('❌'));
    if (errors.length > 0) {
      console.log(`\n❌ ${errors.length} critical documentation issue(s) found.`);
      process.exit(1);
    } else {
      console.log('\n⚠️ Documentation warnings found, but build can continue.');
      process.exit(0);
    }
  }
}

function findFiles(dir, extension) {
  let files = [];
  const items = fs.readdirSync(dir);
  
  items.forEach(item => {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory() && !item.startsWith('.') && item !== 'node_modules') {
      files = files.concat(findFiles(fullPath, extension));
    } else if (item.endsWith(extension)) {
      files.push(fullPath);
    }
  });
  
  return files;
}

checkDocumentation();