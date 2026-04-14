const fs = require('fs');
const path = require('path');

const replacements = [
  { from: /bg-gray-900/g, to: 'bg-slate-50' },
  { from: /bg-gray-800/g, to: 'bg-white' },
  { from: /text-white/g, to: 'text-slate-900' },
  { from: /text-gray-400/g, to: 'text-slate-500' },
  { from: /text-gray-300/g, to: 'text-slate-600' },
  { from: /text-gray-500/g, to: 'text-slate-500' },
  { from: /border-gray-800/g, to: 'border-slate-200' },
  { from: /border-gray-700/g, to: 'border-slate-200' },
  { from: /bg-gray-700/g, to: 'bg-slate-100' },
  { from: /text-gray-900/g, to: 'text-slate-900' }, // Standardize
  { from: /text-gray-800/g, to: 'text-slate-800' }
];

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.js') && !fullPath.includes('WelcomePage.js')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let original = content;
      replacements.forEach(r => {
        content = content.replace(r.from, r.to);
      });
      if (original !== content) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log('Updated: ' + fullPath);
      }
    }
  }
}

processDirectory('c:/Users/Kaush/Desktop/OOAD/Mini Project/KnowledgeFlow/KnowledgeFlow- Learner/Frontend/src');
processDirectory('c:/Users/Kaush/Desktop/OOAD/Mini Project/KnowledgeFlow/KnowledgeFlow- Instructor/Frontend/src');
console.log('Done mapping dark mode classes to light mode.');
