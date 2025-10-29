#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

async function generateDocs() {
  console.log('📚 Generating API documentation...');

  try {
    // Create docs directory if it doesn't exist
    const docsDir = path.join(process.cwd(), 'docs');
    if (!fs.existsSync(docsDir)) {
      fs.mkdirSync(docsDir, { recursive: true });
    }

    // Generate TypeDoc documentation
    console.log('📖 Generating TypeScript API docs...');
    execSync('npx typedoc', { stdio: 'inherit' });

    // Generate component documentation
    console.log('⚛️ Generating component documentation...');
    generateComponentDocs();

    // Generate README table of contents
    console.log('📝 Updating README table of contents...');
    generateReadmeTOC();

    console.log('✅ Documentation generation complete!');
    console.log('📁 Documentation available in: docs/');
  } catch (error) {
    console.error('❌ Documentation generation failed:', error.message);
    process.exit(1);
  }
}

function generateComponentDocs() {
  const componentsDir = path.join(process.cwd(), 'src/components');
  const docsDir = path.join(process.cwd(), 'docs');
  
  if (!fs.existsSync(componentsDir)) {
    return;
  }

  const componentsMd = path.join(docsDir, 'components.md');
  let content = '# Components Documentation\n\n';
  content += 'This document provides an overview of all available components in the PropertyShield AI application.\n\n';

  // Recursively find all component files
  function findComponents(dir, prefix = '') {
    const files = fs.readdirSync(dir);
    const components = [];

    files.forEach(file => {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);

      if (stat.isDirectory() && file !== '__tests__') {
        components.push(...findComponents(filePath, prefix + file + '/'));
      } else if (file.endsWith('.tsx') && !file.includes('.test.') && !file.includes('.spec.')) {
        const componentName = file.replace('.tsx', '');
        components.push({
          name: componentName,
          path: prefix + file,
          relativePath: path.relative(process.cwd(), filePath)
        });
      }
    });

    return components;
  }

  const components = findComponents(componentsDir);
  
  if (components.length > 0) {
    content += '## Available Components\n\n';
    components.forEach(component => {
      content += `### ${component.name}\n\n`;
      content += `**File:** \`${component.relativePath}\`\n\n`;
      
      // Try to extract JSDoc comments if they exist
      try {
        const fileContent = fs.readFileSync(path.join(process.cwd(), component.relativePath), 'utf-8');
        const jsdocMatch = fileContent.match(/\/\*\*\s*\n([^*]|\*(?!\/))*\*\//);
        if (jsdocMatch) {
          const jsdoc = jsdocMatch[0]
            .replace(/\/\*\*\s*\n/, '')
            .replace(/\s*\*\//, '')
            .split('\n')
            .map(line => line.replace(/^\s*\*\s?/, ''))
            .join('\n')
            .trim();
          content += `**Description:** ${jsdoc}\n\n`;
        }
      } catch (error) {
        // Ignore errors reading file
      }
    });
  }

  fs.writeFileSync(componentsMd, content);
}

function generateReadmeTOC() {
  const readmePath = path.join(process.cwd(), 'README.md');
  
  if (!fs.existsSync(readmePath)) {
    console.log('ℹ️ README.md not found, skipping TOC generation');
    return;
  }

  // This is a simple TOC generator - in a real project you might want to use a library
  console.log('ℹ️ README TOC generation placeholder - implement based on your README structure');
}

generateDocs();