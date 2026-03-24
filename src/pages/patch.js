const fs = require('fs');
const file = 'c:/Users/Sanu/Desktop/POS/frontend/src/pages/Dashboard.jsx';
let content = fs.readFileSync(file, 'utf8');

// The file currently has literal \` and \$ strings in it because of bad escaped writes.
// We want to unescape them so they just become ` and $ in JSX templates.
content = content.replace(/\\`/g, '`');
content = content.replace(/\\\$/g, '$');

fs.writeFileSync(file, content, 'utf8');
console.log('Fixed JSX escapes');
