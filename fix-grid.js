const fs = require('fs');
const path = require('path');

// Files to fix
const files = [
  'src/pages/Candidates.tsx',
  'src/pages/Interviews.tsx',
  'src/pages/CreateInterview.tsx',
  'src/pages/Settings.tsx',
  'src/pages/Reports.tsx',
  'src/pages/IntervieweeLogin.tsx',
  'src/pages/IntervieweeInterviewRoom.tsx',
  'src/pages/InterviewComplete.tsx',
  'src/pages/Dashboard.tsx'
];

files.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Fix Grid component issues
    content = content.replace(/<Grid item xs={(\d+)} md={(\d+)}>/g, '<Grid item xs={$1} md={$2}>');
    content = content.replace(/<Grid item xs={(\d+)}>/g, '<Grid item xs={$1}>');
    content = content.replace(/<Grid item xs={(\d+)} sm={(\d+)} md={(\d+)}>/g, '<Grid item xs={$1} sm={$2} md={$3}>');
    
    fs.writeFileSync(filePath, content);
    console.log(`Fixed ${file}`);
  }
});

console.log('Grid components fixed!');
