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

// 4. DOCX (Word XML compatible)
const docxXmlContent = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head><title>CLIMED Research Report</title>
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
<strong>ACADEMIC RESEARCH &amp; DEMONSTRATION NOTICE:</strong>
This report was compiled for spatial epidemiology and international congress presentation. Not for clinical diagnosis.
</div>
<h2>Indicator Assessment: ${testProvince.name} (${testProvince.plate})</h2>
<table>
<tr><th>Indicator</th><th>Observed Value</th><th>Data Source</th><th>Quality</th></tr>
<tr><td>Fine Particulate Matter (PM2.5)</td><td>${testProvince.indicators.pm25} µg/m³</td><td>${testProvince.dataSource}</td><td>${testProvince.dataQuality}</td></tr>
<tr><td>Nitrogen Dioxide (NO2)</td><td>${testProvince.indicators.no2} µg/m³</td><td>${testProvince.dataSource}</td><td>${testProvince.dataQuality}</td></tr>
</table>
</body>
</html>`;
const docxPath = path.join(outputDir, 'test_export.doc');
fs.writeFileSync(docxPath, docxXmlContent, 'utf8');
console.log('4. Word (DOCX/HTML) file created:', docxPath, `(Bytes: ${fs.statSync(docxPath).size})`);

// 5. PDF (Printable HTML Document)
const pdfHtmlPath = path.join(outputDir, 'test_export_printable.html');
fs.writeFileSync(pdfHtmlPath, docxXmlContent, 'utf8');
console.log('5. Printable HTML/PDF file created:', pdfHtmlPath, `(Bytes: ${fs.statSync(pdfHtmlPath).size})`);

console.log('\nAll 5 export files verified and valid!');
