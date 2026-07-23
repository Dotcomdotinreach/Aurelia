const fs = require('fs');

const html = fs.readFileSync('c:\\Users\\rafiq\\Downloads\\interior website\\en\\index.html', 'utf8');

console.log('--- EN INDEX.HTML HOVER CIRCLE WRAP OCCURRENCES ---');
let start = 0;
let idx = html.indexOf('hover-circle-wrap', start);
while (idx !== -1) {
  console.log(`Found at index ${idx}:`);
  console.log(html.substring(idx - 150, idx + 850));
  console.log('\n=======================================\n');
  start = idx + 1;
  idx = html.indexOf('hover-circle-wrap', start);
}
