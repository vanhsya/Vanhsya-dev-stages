#!/usr/bin/env node

import fs from 'fs';
import path from 'path';

function fixAllSyntaxErrors(filePath) {
  if (!fs.existsSync(filePath)) return;

  let content = fs.readFileSync(filePath, 'utf8');
  let modified = false;

  // Fix useState declarations with broken syntax
  content = content.replace(/=\s*<([^>]+)>\s*\(/g, '= useState<$1>(');
  content = content.replace(/=\s*\(/g, '= useState(');
  
  // Fix broken JSX elements
  content = content.replace(/<key=/g, '<div key=');
  content = content.replace(/<\s*className=/g, '<div className=');
  
  // Fix broken function parameters
  content = content.replace(/\(([^,]+),\s*\1,/g, '($1, errorInfo,');
  
  // Fix broken useEffect syntax
  content = content.replace(/\}\)\(\(\)\s*=>\s*\{/g, '});\n  \n  useEffect(() => {');
  
  // Fix missing closing tags
  content = content.replace(/show\s*&&\s*\(/g, 'show && (');
  
  // Fix broken icon references
  content = content.replace(/icon:\s*\}/g, 'icon: Users }');
  content = content.replace(/icon:\s*,/g, 'icon: Users,');
  
  // Fix broken import statements
  content = content.replace(/import\s*\{\s*,\s*([^}]+)\s*\}/g, 'import { $1 }');
  content = content.replace(/import\s*\{\s*([^}]+),\s*\}/g, 'import { $1 }');
  
  // Fix broken text content
  content = content.replace(/iness/g, 'Business');
  content = content.replace(/rmation/g, 'Information');
  content = content.replace(/ting/g, 'Starting');
  content = content.replace(/eer/g, 'Career');
  content = content.replace(/Getted/g, 'Get Started');
  content = content.replace(/tot/g, 'to Start');
  content = content.replace(/us a/g, 'Send us a');
  content = content.replace(/t Live/g, 'Start Live');
  content = content.replace(/ing\.\.\./g, 'Sending...');
  content = content.replace(/Message'/g, 'Send Message');
  content = content.replace(/Contactrmation/g, 'Contact Information');
  content = content.replace(/iness Hours/g, 'Business Hours');
  content = content.replace(/Accuratermation/g, 'Accurate Information');
  
  if (content !== fs.readFileSync(filePath, 'utf8')) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Fixed: ${filePath}`);
    modified = true;
  }
  
  return modified;
}

function findAndFixAllFiles(dir) {
  const files = fs.readdirSync(dir);
  
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      if (!['node_modules', '.next', '.git', 'dist', 'build', 'out'].includes(file)) {
        findAndFixAllFiles(fullPath);
      }
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      fixAllSyntaxErrors(fullPath);
    }
  }
}

console.log('Running comprehensive syntax fixes...');
findAndFixAllFiles(process.cwd());
console.log('All syntax fixes completed.');