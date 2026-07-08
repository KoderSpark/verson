const fs = require('fs');
const path = 'src/data/companies.ts';
let content = fs.readFileSync(path, 'utf-8');

const genStartIndex = content.indexOf(`  {\n    id: 'gen_PharmaceuticalsDrugs_1',`);
if (genStartIndex === -1) {
  console.log('Could not find start of generated companies');
  process.exit(1);
}

// Find the end of the industries array
const genEndIndex = content.indexOf('];', genStartIndex);

const generatedBlock = content.substring(genStartIndex, genEndIndex);

// Remove the generated block from the industries array
content = content.substring(0, genStartIndex) + content.substring(genEndIndex);

// Find the end of the companies array. The first '];' in the file.
const firstArrayEnd = content.indexOf('];');

// Insert the generated block into the companies array
content = content.substring(0, firstArrayEnd) + generatedBlock + content.substring(firstArrayEnd);

fs.writeFileSync(path, content);
console.log('Fixed companies array');
