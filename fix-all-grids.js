const fs = require('fs');
const path = require('path');

// Find all .tsx files recursively
function findTsxFiles(dir) {
  const files = [];
  const items = fs.readdirSync(dir);
  
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory() && !item.startsWith('.') && item !== 'node_modules') {
      files.push(...findTsxFiles(fullPath));
    } else if (item.endsWith('.tsx')) {
      files.push(fullPath);
    }
  }
  
  return files;
}

// Fix Grid components
function fixGridComponents(content) {
  // Replace Grid item with Box
  content = content.replace(/<Grid item xs={(\d+)} md={(\d+)}>/g, '<Box xs={$1} md={$2}>');
  content = content.replace(/<Grid item xs={(\d+)} sm={(\d+)} md={(\d+)}>/g, '<Box xs={$1} sm={$2} md={$3}>');
  content = content.replace(/<Grid item xs={(\d+)}>/g, '<Box xs={$1}>');
  content = content.replace(/<Grid item>/g, '<Box>');
  content = content.replace(/<\/Grid>/g, '</Box>');
  
  // Fix Grid container
  content = content.replace(/<Grid container/g, '<Box display="flex" flexWrap="wrap"');
  content = content.replace(/<Grid container spacing={(\d+)}>/g, '<Box display="flex" flexWrap="wrap" gap={$1}>');
  content = content.replace(/<Grid container spacing={(\d+)} alignItems="center">/g, '<Box display="flex" flexWrap="wrap" gap={$1} alignItems="center">');
  content = content.replace(/<Grid container spacing={(\d+)} sx={{ mb: (\d+) }}>/g, '<Box display="flex" flexWrap="wrap" gap={$1} sx={{ mb: $2 }}>');
  
  return content;
}

// Process all files
const srcDir = path.join(__dirname, 'src');
const tsxFiles = findTsxFiles(srcDir);

console.log(`Found ${tsxFiles.length} .tsx files`);

tsxFiles.forEach(file => {
  try {
    let content = fs.readFileSync(file, 'utf8');
    const originalContent = content;
    
    content = fixGridComponents(content);
    
    if (content !== originalContent) {
      fs.writeFileSync(file, content);
      console.log(`Fixed: ${path.relative(__dirname, file)}`);
    }
  } catch (error) {
    console.error(`Error processing ${file}:`, error.message);
  }
});

console.log('All Grid components have been converted to Box components!');
