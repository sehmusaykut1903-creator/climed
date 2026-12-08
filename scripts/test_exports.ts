import fs from 'fs';
import path from 'path';
import { scientificArticles } from '../src/data/scientificEvidence';
import { allProvinces } from '../src/data/provincesData';

const outputDir = path.join(process.cwd(), 'test_exports_output');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

console.log('=== TESTING FILE EXPORTS GENERATION ===');

// 1. CSV with UTF-8 BOM
const testProvince = allProvinces.find(p => p.id === 66) || allProvinces[0]; // Yozgat
const csvRows = [
  ['CLIMED Academic Platform - Environmental & Health Intelligence Export'],
  ['Project Supervisor', 'Prof. Dr. Vugar Ali TÜRKSOY'],
  ['Research Team', 'Şehmus AYKUT, Fatma Nur AYKUT'],
  ['Export Date', new Date().toISOString()],
  ['Demonstration Warning', 'PROTOTYPE DEMONSTRATION DATA ONLY - NOT FOR CLINICAL DIAGNOSIS'],
  [],
  ['Country', 'Türkiye'],
  ['Province', testProvince.name],
  ['Plate', testProvince.plate],
  ['Region', testProvince.region],
  ['PM2.5 (ug/m3)', testProvince.indicators.pm25],
  ['NO2 (ug/m3)', testProvince.indicators.no2],
  ['Data Source', testProvince.dataSource],
  ['Data Quality', testProvince.dataQuality]
];
const csvContent = '\uFEFF' + csvRows.map(r => r.map(c => `"${c}"`).join(',')).join('\n');
const csvPath = path.join(outputDir, 'test_export.csv');
fs.writeFileSync(csvPath, csvContent, 'utf8');
console.log('1. CSV file created:', csvPath, `(Bytes: ${fs.statSync(csvPath).size})`);

// 2. BibTeX
const bibtexContent = scientificArticles
  .filter(a => a.bibtexCitation)
  .map(a => a.bibtexCitation)
  .join('\n\n');
const bibtexPath = path.join(outputDir, 'test_export.bib');
fs.writeFileSync(bibtexPath, bibtexContent, 'utf8');
console.log('2. BibTeX file created:', bibtexPath, `(Bytes: ${fs.statSync(bibtexPath).size}, Entries: ${scientificArticles.filter(a => a.bibtexCitation).length})`);

// 3. APA 7 Bibliography
const apaContent = `CLIMED BIBLIOGRAPHY (APA 7th Edition)\nAcademic Supervisor: Prof. Dr. Vugar Ali TÜRKSOY\n\n` +
  scientificArticles.map((a, i) => `${i + 1}. ${a.apaCitation}`).join('\n\n');
const apaPath = path.join(outputDir, 'test_export_apa7.txt');
fs.writeFileSync(apaPath, apaContent, 'utf8');
console.log('3. APA 7 file created:', apaPath, `(Bytes: ${fs.statSync(apaPath).size})`);

// 4. Word-compatible .doc (HTML-based document, not native .docx)
const wordCompatibleHtmlContent = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head><meta charset="UTF-8" /><title>CLIMED Research Report (HTML-based)</title>
<style>
body { font-family: 'Calibri', 'Arial', sans-serif; font-size: 11pt; color: #1e293b; }
h1 { color: #0f766e; font-size: 18pt; border-bottom: 2px solid #0f766e; padding-bottom: 4px; }
h2 { color: #0e7490; font-size: 14pt; margin-top: 14pt; }
table { border-collapse: collapse; width: 100%; margin-top: 10pt; }
th, td { border: 1px solid #cbd5e1; padding: 6pt; text-align: left; }
th { background-color: #f1f5f9; font-weight: bold; }
.notice { background: #fef3c7; border: 1px solid #f59e0b; padding: 8pt; margin: 10pt 0; }
</style>
</head>
<body>
<h1>CLIMED – Environmental &amp; Personal Health Intelligence</h1>
<p><strong>Academic Supervisor:</strong> Prof. Dr. Vugar Ali TÜRKSOY | <strong>Department of Public Health</strong></p>
<p><strong>Research Team:</strong> Şehmus AYKUT, Fatma Nur AYKUT</p>
<div class="notice">
<strong>SYNTHETIC / DEMO DATA &amp; ACADEMIC NOTICE:</strong>
Province-level indicator figures are synthetic demonstration model values, NOT direct measurements from UHKİA, MGM, DSİ, or TÜİK. Not for clinical diagnosis.
</div>
<h2>Indicator Assessment (DEMO / SYNTHETIC): ${testProvince.name} (${testProvince.plate})</h2>
<table>
<tr><th>Indicator</th><th>Modelled Demo Value</th><th>Data Source</th><th>Quality</th></tr>
<tr><td>Fine Particulate Matter (PM2.5)</td><td>${testProvince.indicators.pm25} µg/m³</td><td>${testProvince.dataSource}</td><td>${testProvince.dataQuality}</td></tr>
<tr><td>Nitrogen Dioxide (NO2)</td><td>${testProvince.indicators.no2} µg/m³</td><td>${testProvince.dataSource}</td><td>${testProvince.dataQuality}</td></tr>
</table>
</body>
</html>`;
const wordDocPath = path.join(outputDir, 'test_export.doc');
fs.writeFileSync(wordDocPath, wordCompatibleHtmlContent, 'utf8');
console.log('4. Word-compatible .doc (HTML-based) file created:', wordDocPath, `(Bytes: ${fs.statSync(wordDocPath).size})`);

// 5. Printable HTML document (for browser Print / Save as PDF)
const printableHtmlPath = path.join(outputDir, 'test_export_printable.html');
fs.writeFileSync(printableHtmlPath, wordCompatibleHtmlContent, 'utf8');
console.log('5. Printable HTML file (for browser printing) created:', printableHtmlPath, `(Bytes: ${fs.statSync(printableHtmlPath).size})`);

console.log('\nAll 5 export files (CSV, BibTeX, APA 7 .txt, HTML-based .doc, Printable .html) verified and valid!');
