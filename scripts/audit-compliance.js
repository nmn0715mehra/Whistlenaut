import fs from 'node:fs';
import path from 'node:path';

const srcDir = './src';

const forbiddenLocations = [
  'united states', 'usa', 'u.s.a', 'united kingdom', 'uk', 'canada', 'australia', 
  'india', 'germany', 'france', 'new york', 'london', 'los angeles', 'chicago', 
  'toronto', 'sydney', 'california', 'texas', 'florida'
];

function scanFiles(dir) {
  let files = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files = files.concat(scanFiles(fullPath));
    } else if (entry.name.endsWith('.tsx') || entry.name.endsWith('.ts')) {
      files.push(fullPath);
    }
  }
  return files;
}

const allFiles = scanFiles(srcDir);
let issuesFound = 0;

console.log('=== WHISTLENAUT COMPLIANCE AUDIT ===\n');

allFiles.forEach((file) => {
  const content = fs.readFileSync(file, 'utf8');
  const lower = content.toLowerCase();

  // 1. Check for specific country, state, city names
  forbiddenLocations.forEach((loc) => {
    // Regex for word boundary
    const regex = new RegExp(`\\b${loc}\\b`, 'gi');
    const matches = content.match(regex);
    if (matches) {
      console.warn(`[LOCATION DETECTED] File: ${file} contains "${loc}"`);
      issuesFound++;
    }
  });

  // 2. Check for invented pricing
  const priceRegex = /\$\d+|\b\d+\s*usd\b|\b\d+\s*eur\b|\b\d+\s*gbp\b/gi;
  const priceMatches = content.match(priceRegex);
  if (priceMatches) {
    console.warn(`[PRICE DETECTED] File: ${file} contains pricing: ${priceMatches.join(', ')}`);
    issuesFound++;
  }
});

if (issuesFound === 0) {
  console.log('✅ PASS: No country, state, or city names detected.');
  console.log('✅ PASS: No pricing or dollar amounts detected.');
} else {
  console.log(`\n❌ Total compliance issues found: ${issuesFound}`);
}
