const fs = require('fs');

const industries = [
  'Pharmaceuticals & Drugs',
  'Biologics & Vaccines',
  'Medical Devices',
  'Biotechnology',
  'Contract Research (CRO)',
  'Contract Manufacturing (CDMO)',
  'Animal Health & Veterinary',
  'Cosmetics & Personal Care',
  'Food, Beverage & Supplements',
  'Diagnostics & Lab Services',
  'Digital Health & MedTech',
  'Radiation-Emitting Devices',
];

const colors = ['#4361ee', '#7c3aed', '#0dc5c1', '#10b981', '#f59e0b', '#f43f5e', '#6366f1', '#ec4899', '#84cc16', '#f97316', '#14b8a6', '#a855f7'];

const generateCompany = (industry, index, color) => {
  const cleanInd = industry.replace(/[^a-zA-Z0-9]/g, '');
  const id = `gen_${cleanInd}_${index}`;
  const name = `${industry.split(' ')[0]} Corp ${index}`;
  
  return `  {
    id: '${id}',
    name: '${name}',
    logo: '${name.substring(0,2).toUpperCase()}',
    tagline: 'Leading solutions in ${industry}',
    industry: '${industry}',
    subIndustry: '${industry} Solutions',
    type: '${index % 2 === 0 ? 'Public' : 'Private'}',
    country: '${['United States', 'United Kingdom', 'Germany', 'Japan'][index % 4]}',
    city: '${['Boston', 'London', 'Berlin', 'Tokyo'][index % 4]}',
    founded: ${2000 + (index % 20)},
    employees: '${index % 2 === 0 ? '1,000+' : '500-1,000'}',
    revenue: '$${100 + index * 10}M',
    funding: '$${50 + index * 5}M',
    ceo: 'CEO ${name}',
    website: 'www.${id.toLowerCase()}.com',
    description: 'This is a sample generated company for the ${industry} sector providing innovative solutions globally.',
    technologies: ['Innovation', 'Quality', 'Research'],
    products: [],
    executives: [],
    financials: [],
    news: [],
    locations: [{ id: 'l1', city: 'Boston', country: 'US', type: 'HQ', lat: 42.36, lng: -71.06 }],
    socialMedia: {},
    tags: ['${industry.split(' ')[0]}', 'Innovation'],
    rating: ${(3 + (index % 3) * 0.5).toFixed(1)},
    verified: ${index % 3 === 0},
    trending: ${index % 5 === 0},
    color: '${color}',
  },`;
};

let additionalCompanies = '';
industries.forEach((ind, i) => {
  for (let j = 1; j <= 20; j++) {
    additionalCompanies += generateCompany(ind, j, colors[i]) + '\n';
  }
});

const fileContent = fs.readFileSync('src/data/companies.ts', 'utf-8');

// Find where export const industries = [ begins.
// The companies array ends right before that.
const targetRegex = /\];\s*export const industries = \[/;
const match = fileContent.match(targetRegex);

if (match) {
  const insertPos = match.index;
  const newContent = fileContent.slice(0, insertPos) + additionalCompanies + fileContent.slice(insertPos);
  fs.writeFileSync('src/data/companies.ts', newContent);
  console.log('Appended 240 sample companies to the companies array cleanly!');
} else {
  console.log('Could not find the insertion point');
}
