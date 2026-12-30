#!/usr/bin/env node
/**
 * generateReport.js
 * Generate HTML report from Cucumber JSON
 */

import reporter from 'cucumber-html-reporter';
import * as fs from 'fs';
import * as path from 'path';

const reportPath = path.join(process.cwd(), 'reports');
const jsonReportFile = path.join(reportPath, 'cucumber-report.json');
const htmlReportFile = path.join(reportPath, 'index.html');

try {
  if (!fs.existsSync(jsonReportFile)) {
    console.error('Cucumber JSON report not found:', jsonReportFile);
    process.exit(1);
  }

  const options = {
    theme: 'bootstrap',
    showScenarios: 'all',
    screenshotsDirectory: path.join(reportPath, 'screenshots'),
    storeScreenshots: true,
    noInlineScreenshots: false,
  };

  const jsonReport = JSON.parse(fs.readFileSync(jsonReportFile, 'utf8'));

  reporter.generate({
    features: jsonReport,
    output: htmlReportFile,
    reportSuiteName: 'Playwright BDD Test Report',
    ...options,
  });

  console.log(`✓ Report generated: ${htmlReportFile}`);
} catch (error) {
  console.error('Error generating report:', error.message);
  process.exit(1);
}
