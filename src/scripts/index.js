const fs = require('fs');
const path = require('path');

const dir = path.resolve(__dirname, '..', 'lib');
const dest = path.join(dir, 'index.js');
const content = `"hello world"`;
fs.writeFileSync(dest, content, 'utf-8');
