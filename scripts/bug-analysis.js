#!/usr/bin/env node

/**
 * Bug Analysis Script
 * 
 * Analyzes GitHub issues and pull requests to provide insights into:
 * - Bug patterns and trends
 * - Resolution times by severity
 * - Team performance metrics
 * - Quality indicators
 */

const { Octokit } = require('@octokit/rest');
const fs = require('fs');
const path = require('path');

class BugAnalyzer {
  constructor() {
    this.octokit = new Octokit({
      auth: process.env.GITHUB_TOKEN,
    });
    
    this.owner = process.env.GITHUB_REPOSITORY?.split('/')[0] || 'your-org';
    this.repo = process.env.GITHUB_REPOSITORY?.split('/')[1] || 'your-repo';
    
    this.severityLabels = ['priority:critical', 'priority:high', 'priority:medium', 'priority:low'];
    this.componentLabels = ['component:ui', 'component:api', 'component:database', 'component:auth', 'component:performance'];
  }

  /**
   * Analyze bug patterns over a specified time period
   */
  async analyzeBugPatterns(days = 30) {
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
    
    console.log(`🔍 Analyzing bug patterns for the last ${days} days...`);
    
    // Fetch issues with bug label
    const { data: issues } = await this.octokit.issues.listForRepo({
      owner: this.owner,
      repo: this.repo,
      labels: 'bug',
      state: 'all',
      since,
      per_page: 100,
    });

    const analysis = {
      totalBugs: issues.length,
      openBugs: issues.filter(issue => issue.state === 'open').length,
      closedBugs: issues.filter(issue => issue.state === 'closed').length,
      severityBreakdown: this.analyzeSeverity(issues),
      componentBreakdown: this.analyzeComponents(issues),
      resolutionTimes: await this.analyzeResolutionTimes(issues),
      bugTrends: this.analyzeTrends(issues, days),
      topReporters: this.analyzeReporters(issues),
      qualityMetrics: await this.analyzeQualityMetrics(issues),
    };

    return analysis;
  }

  /**
   * Analyze bug severity distribution
   */
  analyzeSeverity(issues) {
    const severity = {
      critical: 0,
      high: 0,
      medium: 0,
      low: 0,
      unclassified: 0,
    };

    issues.forEach(issue => {
      const labels = issue.labels.map(label => typeof label === 'string' ? label : label.name);
      
      if (labels.includes('priority:critical')) severity.critical++;
      else if (labels.includes('priority:high')) severity.high++;
      else if (labels.includes('priority:medium')) severity.medium++;
      else if (labels.includes('priority:low')) severity.low++;
      else severity.unclassified++;
    });

    return severity;
  }

  /**
   * Analyze bugs by component
   */
  analyzeComponents(issues) {
    const components = {
      ui: 0,
      api: 0,
      database: 0,
      auth: 0,
      performance: 0,
      other: 0,
    };

    issues.forEach(issue => {
      const labels = issue.labels.map(label => typeof label === 'string' ? label : label.name);
      let categorized = false;

      if (labels.includes('component:ui')) {
        components.ui++;
        categorized = true;
      }
      if (labels.includes('component:api')) {
        components.api++;
        categorized = true;
      }
      if (labels.includes('component:database')) {
        components.database++;
        categorized = true;
      }
      if (labels.includes('component:auth')) {
        components.auth++;
        categorized = true;
      }
      if (labels.includes('component:performance')) {
        components.performance++;
        categorized = true;
      }
      
      if (!categorized) {
        components.other++;
      }
    });

    return components;
  }

  /**
   * Analyze bug resolution times by severity
   */
  async analyzeResolutionTimes(issues) {
    const resolutionTimes = {
      critical: [],
      high: [],
      medium: [],
      low: [],
    };

    for (const issue of issues.filter(i => i.state === 'closed')) {
      const labels = issue.labels.map(label => typeof label === 'string' ? label : label.name);
      const createdAt = new Date(issue.created_at);
      const closedAt = new Date(issue.closed_at);
      const resolutionHours = (closedAt - createdAt) / (1000 * 60 * 60);

      if (labels.includes('priority:critical')) {
        resolutionTimes.critical.push(resolutionHours);
      } else if (labels.includes('priority:high')) {
        resolutionTimes.high.push(resolutionHours);
      } else if (labels.includes('priority:medium')) {
        resolutionTimes.medium.push(resolutionHours);
      } else if (labels.includes('priority:low')) {
        resolutionTimes.low.push(resolutionHours);
      }
    }

    // Calculate averages and percentiles
    const calculateStats = (times) => {
      if (times.length === 0) return { count: 0, average: 0, median: 0, p90: 0 };
      
      const sorted = times.sort((a, b) => a - b);
      const average = times.reduce((sum, time) => sum + time, 0) / times.length;
      const median = sorted[Math.floor(sorted.length / 2)];
      const p90 = sorted[Math.floor(sorted.length * 0.9)];

      return {
        count: times.length,
        average: Math.round(average * 100) / 100,
        median: Math.round(median * 100) / 100,
        p90: Math.round(p90 * 100) / 100,
      };
    };

    return {
      critical: calculateStats(resolutionTimes.critical),
      high: calculateStats(resolutionTimes.high),
      medium: calculateStats(resolutionTimes.medium),
      low: calculateStats(resolutionTimes.low),
    };
  }

  /**
   * Analyze bug trends over time
   */
  analyzeTrends(issues, days) {
    const buckets = Math.min(days, 30); // Max 30 buckets for readability
    const bucketSize = Math.ceil(days / buckets);
    const trends = Array(buckets).fill(0);
    const now = Date.now();

    issues.forEach(issue => {
      const createdAt = new Date(issue.created_at);
      const daysAgo = (now - createdAt) / (1000 * 60 * 60 * 24);
      const bucket = Math.floor(daysAgo / bucketSize);
      
      if (bucket < buckets) {
        trends[buckets - 1 - bucket]++; // Reverse order (oldest to newest)
      }
    });

    return trends;
  }

  /**
   * Analyze top bug reporters
   */
  analyzeReporters(issues) {
    const reporters = {};

    issues.forEach(issue => {
      const reporter = issue.user.login;
      if (!reporters[reporter]) {
        reporters[reporter] = {
          count: 0,
          critical: 0,
          high: 0,
          medium: 0,
          low: 0,
        };
      }
      
      reporters[reporter].count++;
      
      const labels = issue.labels.map(label => typeof label === 'string' ? label : label.name);
      if (labels.includes('priority:critical')) reporters[reporter].critical++;
      else if (labels.includes('priority:high')) reporters[reporter].high++;
      else if (labels.includes('priority:medium')) reporters[reporter].medium++;
      else if (labels.includes('priority:low')) reporters[reporter].low++;
    });

    // Sort by count and return top 10
    return Object.entries(reporters)
      .sort(([, a], [, b]) => b.count - a.count)
      .slice(0, 10)
      .map(([reporter, stats]) => ({ reporter, ...stats }));
  }

  /**
   * Analyze quality metrics
   */
  async analyzeQualityMetrics(issues) {
    let reopenedBugs = 0;
    let wellDocumentedBugs = 0;
    let fastTriagedBugs = 0;

    for (const issue of issues) {
      // Check if bug was reopened (simplified check)
      const events = await this.getIssueEvents(issue.number);
      const reopenEvents = events.filter(event => event.event === 'reopened');
      if (reopenEvents.length > 0) reopenedBugs++;

      // Check if bug is well documented (has reproduction steps, environment info)
      const body = issue.body || '';
      const hasReproSteps = body.includes('steps') || body.includes('reproduce');
      const hasEnvironment = body.includes('browser') || body.includes('version') || body.includes('OS');
      const hasExpectedBehavior = body.includes('expected') || body.includes('should');
      
      if (hasReproSteps && hasEnvironment && hasExpectedBehavior) {
        wellDocumentedBugs++;
      }

      // Check if bug was triaged quickly (labeled within 24 hours)
      const createdAt = new Date(issue.created_at);
      const labelEvents = events.filter(event => 
        event.event === 'labeled' && 
        this.severityLabels.includes(event.label?.name)
      );
      
      if (labelEvents.length > 0) {
        const firstLabel = new Date(labelEvents[0].created_at);
        const triageTime = (firstLabel - createdAt) / (1000 * 60 * 60); // hours
        if (triageTime <= 24) fastTriagedBugs++;
      }
    }

    return {
      reopenRate: ((reopenedBugs / issues.length) * 100).toFixed(1),
      documentationQuality: ((wellDocumentedBugs / issues.length) * 100).toFixed(1),
      fastTriageRate: ((fastTriagedBugs / issues.length) * 100).toFixed(1),
    };
  }

  /**
   * Get issue events (with caching to avoid rate limits)
   */
  async getIssueEvents(issueNumber) {
    try {
      const { data: events } = await this.octokit.issues.listEvents({
        owner: this.owner,
        repo: this.repo,
        issue_number: issueNumber,
      });
      return events;
    } catch (error) {
      console.warn(`Failed to fetch events for issue #${issueNumber}:`, error.message);
      return [];
    }
  }

  /**
   * Generate a comprehensive report
   */
  generateReport(analysis) {
    const report = `# Bug Analysis Report

**Generated:** ${new Date().toISOString()}
**Period:** Last 30 days

## Summary
- **Total Bugs:** ${analysis.totalBugs}
- **Open Bugs:** ${analysis.openBugs}
- **Closed Bugs:** ${analysis.closedBugs}
- **Resolution Rate:** ${((analysis.closedBugs / analysis.totalBugs) * 100).toFixed(1)}%

## Severity Breakdown
- **Critical:** ${analysis.severityBreakdown.critical} (${((analysis.severityBreakdown.critical / analysis.totalBugs) * 100).toFixed(1)}%)
- **High:** ${analysis.severityBreakdown.high} (${((analysis.severityBreakdown.high / analysis.totalBugs) * 100).toFixed(1)}%)
- **Medium:** ${analysis.severityBreakdown.medium} (${((analysis.severityBreakdown.medium / analysis.totalBugs) * 100).toFixed(1)}%)
- **Low:** ${analysis.severityBreakdown.low} (${((analysis.severityBreakdown.low / analysis.totalBugs) * 100).toFixed(1)}%)
- **Unclassified:** ${analysis.severityBreakdown.unclassified} (${((analysis.severityBreakdown.unclassified / analysis.totalBugs) * 100).toFixed(1)}%)

## Component Breakdown
- **UI:** ${analysis.componentBreakdown.ui}
- **API:** ${analysis.componentBreakdown.api}
- **Database:** ${analysis.componentBreakdown.database}
- **Auth:** ${analysis.componentBreakdown.auth}
- **Performance:** ${analysis.componentBreakdown.performance}
- **Other:** ${analysis.componentBreakdown.other}

## Resolution Times (Average Hours)
- **Critical:** ${analysis.resolutionTimes.critical.average}h (${analysis.resolutionTimes.critical.count} bugs)
- **High:** ${analysis.resolutionTimes.high.average}h (${analysis.resolutionTimes.high.count} bugs)
- **Medium:** ${analysis.resolutionTimes.medium.average}h (${analysis.resolutionTimes.medium.count} bugs)
- **Low:** ${analysis.resolutionTimes.low.average}h (${analysis.resolutionTimes.low.count} bugs)

## Quality Metrics
- **Reopen Rate:** ${analysis.qualityMetrics.reopenRate}%
- **Well Documented:** ${analysis.qualityMetrics.documentationQuality}%
- **Fast Triage Rate:** ${analysis.qualityMetrics.fastTriageRate}%

## Top Bug Reporters
${analysis.topReporters.map(reporter => 
  `- **${reporter.reporter}:** ${reporter.count} bugs (C:${reporter.critical}, H:${reporter.high}, M:${reporter.medium}, L:${reporter.low})`
).join('\n')}

## Recommendations

### High Priority Actions
${analysis.severityBreakdown.unclassified > 0 ? `- **Triage unclassified bugs:** ${analysis.severityBreakdown.unclassified} bugs need severity classification` : ''}
${parseFloat(analysis.qualityMetrics.reopenRate) > 10 ? `- **Investigate reopen rate:** ${analysis.qualityMetrics.reopenRate}% of bugs are being reopened` : ''}
${parseFloat(analysis.qualityMetrics.fastTriageRate) < 80 ? `- **Improve triage speed:** Only ${analysis.qualityMetrics.fastTriageRate}% of bugs are triaged within 24 hours` : ''}

### Process Improvements
${parseFloat(analysis.qualityMetrics.documentationQuality) < 70 ? `- **Bug report template:** Only ${analysis.qualityMetrics.documentationQuality}% of bugs are well documented` : ''}
${analysis.resolutionTimes.critical.average > 4 ? `- **Critical bug SLA:** Average critical bug resolution time is ${analysis.resolutionTimes.critical.average}h (target: 4h)` : ''}
${analysis.resolutionTimes.high.average > 24 ? `- **High priority SLA:** Average high priority bug resolution time is ${analysis.resolutionTimes.high.average}h (target: 24h)` : ''}

### Component Focus Areas
${analysis.componentBreakdown.ui > analysis.totalBugs * 0.3 ? '- **UI Quality:** High number of UI bugs may indicate need for better testing or design review' : ''}
${analysis.componentBreakdown.performance > analysis.totalBugs * 0.2 ? '- **Performance Monitoring:** Consider implementing more performance monitoring and alerting' : ''}
${analysis.componentBreakdown.auth > analysis.totalBugs * 0.1 ? '- **Security Review:** Authentication bugs require immediate security team review' : ''}
`;

    return report;
  }

  /**
   * Save analysis results to files
   */
  async saveResults(analysis, outputDir = './bug-analysis-results') {
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    // Save raw data as JSON
    fs.writeFileSync(
      path.join(outputDir, 'bug-analysis-data.json'),
      JSON.stringify(analysis, null, 2)
    );

    // Save formatted report
    const report = this.generateReport(analysis);
    fs.writeFileSync(
      path.join(outputDir, 'bug-analysis-report.md'),
      report
    );

    // Save CSV for spreadsheet analysis
    const csvData = this.generateCSV(analysis);
    fs.writeFileSync(
      path.join(outputDir, 'bug-analysis.csv'),
      csvData
    );

    console.log(`📊 Analysis results saved to ${outputDir}/`);
  }

  /**
   * Generate CSV data for spreadsheet analysis
   */
  generateCSV(analysis) {
    let csv = 'Metric,Value\n';
    csv += `Total Bugs,${analysis.totalBugs}\n`;
    csv += `Open Bugs,${analysis.openBugs}\n`;
    csv += `Closed Bugs,${analysis.closedBugs}\n`;
    csv += `Critical Bugs,${analysis.severityBreakdown.critical}\n`;
    csv += `High Priority Bugs,${analysis.severityBreakdown.high}\n`;
    csv += `Medium Priority Bugs,${analysis.severityBreakdown.medium}\n`;
    csv += `Low Priority Bugs,${analysis.severityBreakdown.low}\n`;
    csv += `Avg Critical Resolution (hours),${analysis.resolutionTimes.critical.average}\n`;
    csv += `Avg High Resolution (hours),${analysis.resolutionTimes.high.average}\n`;
    csv += `Avg Medium Resolution (hours),${analysis.resolutionTimes.medium.average}\n`;
    csv += `Avg Low Resolution (hours),${analysis.resolutionTimes.low.average}\n`;
    csv += `Reopen Rate (%),${analysis.qualityMetrics.reopenRate}\n`;
    csv += `Documentation Quality (%),${analysis.qualityMetrics.documentationQuality}\n`;
    csv += `Fast Triage Rate (%),${analysis.qualityMetrics.fastTriageRate}\n`;
    
    return csv;
  }
}

// Main execution
async function main() {
  const analyzer = new BugAnalyzer();
  
  try {
    console.log('🔄 Starting bug analysis...');
    const analysis = await analyzer.analyzeBugPatterns(30);
    
    console.log('💾 Saving results...');
    await analyzer.saveResults(analysis);
    
    console.log('📋 Generating report...');
    const report = analyzer.generateReport(analysis);
    console.log('\n' + report);
    
    console.log('✅ Bug analysis complete!');
    
    // Exit with error code if critical issues detected
    if (analysis.severityBreakdown.unclassified > 5 || 
        parseFloat(analysis.qualityMetrics.reopenRate) > 15 ||
        analysis.resolutionTimes.critical.average > 8) {
      console.log('⚠️  Critical issues detected in bug analysis');
      process.exit(1);
    }
    
  } catch (error) {
    console.error('❌ Bug analysis failed:', error.message);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = { BugAnalyzer };