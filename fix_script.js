const fs = require('fs');
const files = [
  'KnowledgeFlow- Instructor/Frontend/src/LoginPage.js',
  'KnowledgeFlow- Instructor/Frontend/src/SignupPage.js',
  'KnowledgeFlow- Instructor/Frontend/src/Dashboard.js',
  'KnowledgeFlow- Instructor/Frontend/src/CreateCourse.js',
  'KnowledgeFlow- Learner/Frontend/src/LoginPage.js',
  'KnowledgeFlow- Learner/Frontend/src/SignupPage.js',
  'KnowledgeFlow- Learner/Frontend/src/Dashboard.js'
];

files.forEach(f => {
  if (!fs.existsSync(f)) return;
  let c = fs.readFileSync(f, 'utf8');

  // appearance-none ...
  c = c.replace(/className=\"appearance-none rounded-lg relative block w-full px-3 py-3 pl-10 border border-gray-700 placeholder-gray-500 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10\"/g, 
  'className=\"appearance-none rounded-lg relative block w-full px-3 py-3 pl-10 border bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10\"');

  // h-4 w-4 ... rounded
  c = c.replace(/className=\"h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-700 rounded\"/g, 
  'className=\"h-4 w-4 text-indigo-600 focus:ring-indigo-500 bg-gray-700 border-gray-600 rounded\"');

  // shadow-sm ... rounded-md
  c = c.replace(/className=\"shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-700 rounded-md\"/g, 
  'className=\"shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm bg-gray-700 text-white border-gray-600 placeholder-gray-400 rounded-md\"');

  // ml-2 shadow-sm ... rounded-md
  c = c.replace(/className=\"ml-2 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-700 rounded-md\"/g, 
  'className=\"ml-2 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm bg-gray-700 text-white border-gray-600 placeholder-gray-400 rounded-md\"');

  // h-4 w-4 ...
  c = c.replace(/className=\"h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-700\"/g, 
  'className=\"h-4 w-4 text-indigo-600 bg-gray-700 border-gray-600 focus:ring-indigo-500\"');

  // Dashboard search inputs format 1
  c = c.replace(/className=\"block w-full pl-10 pr-3 py-2 border border-gray-700 rounded-md leading-5 bg-gray-800 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm\"/g, 
  'className=\"block w-full pl-10 pr-3 py-2 border rounded-md leading-5 bg-gray-700 text-white border-gray-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 placeholder-gray-400 sm:text-sm\"');

  // Dashboard search inputs format 2
  c = c.replace(/className=\"block w-full pl-10 pr-3 py-2 border border-gray-700 rounded-md leading-5 bg-gray-800 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm\"/g, 
  'className=\"block w-full pl-10 pr-3 py-2 border rounded-md leading-5 bg-gray-700 text-white border-gray-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 placeholder-gray-400 sm:text-sm\"');

  fs.writeFileSync(f, c, 'utf8');
});
console.log('Complete!');
