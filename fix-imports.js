#!/usr/bin/env node

import fs from 'fs';
import path from 'path';

// Function to fix broken imports in a file
function fixImports(filePath) {
  if (!fs.existsSync(filePath)) {
    return;
  }

  let content = fs.readFileSync(filePath, 'utf8');
  let modified = false;

  // Fix broken framer-motion imports
  if (content.includes("from 'framer-'")) {
    content = content.replace(/from 'framer-'/g, "from 'framer-motion'");
    modified = true;
  }

  // Fix broken React imports with empty destructuring
  if (content.includes('import { } from \'react\'') || content.includes('import {,') || content.includes('import { ,')) {
    content = content.replace(/import\s*\{\s*,?\s*\}\s*from\s*'react'/g, "import React from 'react'");
    content = content.replace(/import\s*\{\s*,\s*/g, 'import { ');
    content = content.replace(/,\s*\}\s*from/g, ' } from');
    modified = true;
  }

  // Fix broken lucide-react imports
  const lucideImportRegex = /import\s*\{\s*([^}]*)\s*\}\s*from\s*'lucide-react'/g;
  content = content.replace(lucideImportRegex, (match, imports) => {
    // Clean up empty imports
    const cleanImports = imports
      .split(',')
      .map(imp => imp.trim())
      .filter(imp => imp && imp !== '')
      .join(', ');
    
    if (!cleanImports) {
      return "import { Users, MapPin, Star, Shield, Globe, Award, Phone, Mail, Clock, DollarSign, TrendingUp, ChevronDown, ChevronUp, Circle, Briefcase, Heart } from 'lucide-react'";
    }
    
    return `import { ${cleanImports} } from 'lucide-react'`;
  });

  // Fix broken framer-motion imports
  const framerImportRegex = /import\s*\{\s*([^}]*)\s*\}\s*from\s*'framer-motion'/g;
  content = content.replace(framerImportRegex, (match, imports) => {
    const cleanImports = imports
      .split(',')
      .map(imp => imp.trim())
      .filter(imp => imp && imp !== '')
      .join(', ');
    
    if (!cleanImports) {
      return "import { motion, AnimatePresence } from 'framer-motion'";
    }
    
    return `import { ${cleanImports} } from 'framer-motion'`;
  });

  // Fix broken useState/useEffect imports
  if (content.includes('useState') && !content.includes('import { useState')) {
    if (content.includes("import React from 'react'")) {
      content = content.replace("import React from 'react'", "import React, { useState, useEffect } from 'react'");
    } else if (content.includes("import { ") && content.includes("} from 'react'")) {
      content = content.replace(/import\s*\{\s*([^}]*)\s*\}\s*from\s*'react'/, (match, imports) => {
        const importList = imports.split(',').map(imp => imp.trim()).filter(imp => imp);
        if (!importList.includes('useState')) importList.push('useState');
        if (!importList.includes('useEffect')) importList.push('useEffect');
        return `import { ${importList.join(', ')} } from 'react'`;
      });
    }
    modified = true;
  }

  // Fix broken icon references in JSX
  content = content.replace(/icon:\s*,/g, 'icon: Users,');
  content = content.replace(/<\s*className=/g, '<div className=');
  content = content.replace(/<\/\s*>/g, '</div>');

  // Fix broken Next.js imports
  if (content.includes('importfrom')) {
    content = content.replace(/importfrom/g, 'import Link from');
    modified = true;
  }

  // Fix broken component names in JSX
  content = content.replace(/<\.(\w+)/g, '<motion.$1');
  content = content.replace(/<\/\.(\w+)>/g, '</motion.$1>');

  if (modified) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Fixed imports in: ${filePath}`);
  }
}

// Function to recursively find and fix files
function findAndFixFiles(dir) {
  const files = fs.readdirSync(dir);
  
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      if (!['node_modules', '.next', '.git', 'dist', 'build'].includes(file)) {
        findAndFixFiles(fullPath);
      }
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      fixImports(fullPath);
    }
  }
}

// Main execution
const projectRoot = process.cwd();
console.log('Fixing broken imports...');
findAndFixFiles(path.join(projectRoot, 'src'));
console.log('Import fixes completed.');