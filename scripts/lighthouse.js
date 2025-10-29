#!/usr/bin/env node

const lighthouse = require('lighthouse');
const chromeLauncher = require('chrome-launcher');
const fs = require('fs');

async function runLighthouse() {
  const chrome = await chromeLauncher.launch({ chromeFlags: ['--headless'] });
  const options = {
    logLevel: 'info',
    output: 'html',
    onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    port: chrome.port,
  };

  try {
    const runnerResult = await lighthouse('http://localhost:4173', options);

    // Save the report
    const reportHtml = runnerResult.report;
    fs.writeFileSync('lighthouse-report.html', reportHtml);

    // Extract scores
    const lhr = runnerResult.lhr;
    const scores = {
      performance: Math.round(lhr.categories.performance.score * 100),
      accessibility: Math.round(lhr.categories.accessibility.score * 100),
      'best-practices': Math.round(lhr.categories['best-practices'].score * 100),
      seo: Math.round(lhr.categories.seo.score * 100),
    };

    console.log('Lighthouse Scores:');
    console.log(`Performance: ${scores.performance}`);
    console.log(`Accessibility: ${scores.accessibility}`);
    console.log(`Best Practices: ${scores['best-practices']}`);
    console.log(`SEO: ${scores.seo}`);

    // Fail if any score is below threshold
    const threshold = 80;
    const failedCategories = Object.entries(scores).filter(([_, score]) => score < threshold);
    
    if (failedCategories.length > 0) {
      console.error(`Failed categories (below ${threshold}):`, failedCategories.map(([cat, score]) => `${cat}: ${score}`));
      process.exit(1);
    }

    console.log('All Lighthouse scores meet the threshold!');
  } catch (error) {
    console.error('Lighthouse failed:', error);
    process.exit(1);
  } finally {
    await chrome.kill();
  }
}

runLighthouse();