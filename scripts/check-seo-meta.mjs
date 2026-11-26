import { seoMetadata } from '../src/config/seoMetadata.js';

let hasErrors = false;

console.log('--- Verifying Page Titles (55-59 chars) & Descriptions (150-159 chars) ---');

for (const item of seoMetadata) {
  const titleLen = item.title.length;
  const descLen = item.description.length;
  const titleOk = titleLen >= 55 && titleLen <= 59;
  const descOk = descLen >= 150 && descLen <= 159;

  if (!titleOk || !descOk) {
    hasErrors = true;
    console.error(`❌ [${item.path}]`);
    if (!titleOk) {
      console.error(`   Title (${titleLen} chars - expected 55-59): "${item.title}"`);
    }
    if (!descOk) {
      console.error(`   Description (${descLen} chars - expected 150-159): "${item.description}"`);
    }
  } else {
    console.log(`✅ [${item.path}] Title: ${titleLen} chars | Desc: ${descLen} chars`);
  }
}

if (hasErrors) {
  console.error('\nSEO Metadata verification failed: Character counts outside required bounds.');
  process.exit(1);
} else {
  console.log('\nAll 17 pages passed Title (55-59) and Description (150-159) checks successfully!');
}
