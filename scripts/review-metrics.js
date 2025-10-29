#!/usr/bin/env node

/**
 * Code Review Metrics Script
 * 
 * Analyzes GitHub pull requests and reviews to provide insights into:
 * - Review turnaround times
 * - Review quality metrics
 * - Team performance and workload distribution
 * - Code quality trends
 */

const { Octokit } = require('@octokit/rest');
const fs = require('fs');
const path = require('path');

class ReviewMetricsAnalyzer {
  constructor() {
    this.octokit = new Octokit({
      auth: process.env.GITHUB_TOKEN,
    });
    
    this.owner = process.env.GITHUB_REPOSITORY?.split('/')[0] || 'your-org';
    this.repo = process.env.GITHUB_REPOSITORY?.split('/')[1] || 'your-repo';
  }

  /**
   * Analyze review metrics over a specified time period
   */
  async analyzeReviewMetrics(days = 30) {
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
    
    console.log(`🔍 Analyzing review metrics for the last ${days} days...`);
    
    // Fetch pull requests
    const { data: pullRequests } = await this.octokit.pulls.list({
      owner: this.owner,
      repo: this.repo,
      state: 'all',
      sort: 'updated',
      direction: 'desc',
      per_page: 100,
    });

    // Filter PRs within the time range
    const recentPRs = pullRequests.filter(pr => 
      new Date(pr.created_at) >= new Date(since)
    );

    console.log(`📊 Found ${recentPRs.length} pull requests to analyze`);

    const metrics = {
      totalPRs: recentPRs.length,
      mergedPRs: recentPRs.filter(pr => pr.merged_at).length,
      closedPRs: recentPRs.filter(pr => pr.state === 'closed' && !pr.merged_at).length,
      openPRs: recentPRs.filter(pr => pr.state === 'open').length,
      turnaroundTimes: await this.analyzeTurnaroundTimes(recentPRs),
      reviewQuality: await this.analyzeReviewQuality(recentPRs),
      teamMetrics: await this.analyzeTeamMetrics(recentPRs),
      codeQuality: await this.analyzeCodeQuality(recentPRs),
      bottlenecks: await this.identifyBottlenecks(recentPRs),
      trends: this.analyzeTrends(recentPRs, days),
    };

    return metrics;
  }

  /**
   * Analyze PR turnaround times
   */
  async analyzeTurnaroundTimes(pullRequests) {
    const times = {
      timeToFirstReview: [],
      timeToApproval: [],
      timeToMerge: [],
      reviewCycles: [],
    };

    for (const pr of pullRequests) {
      const createdAt = new Date(pr.created_at);
      
      // Get reviews for this PR
      const reviews = await this.getPRReviews(pr.number);
      const timeline = await this.getPRTimeline(pr.number);

      // Time to first review
      if (reviews.length > 0) {
        const firstReview = new Date(reviews[0].submitted_at);
        const timeToFirst = (firstReview - createdAt) / (1000 * 60 * 60); // hours
        times.timeToFirstReview.push(timeToFirst);
      }

      // Time to approval
      const approvals = reviews.filter(r => r.state === 'APPROVED');
      if (approvals.length > 0) {
        const firstApproval = new Date(approvals[0].submitted_at);
        const timeToApproval = (firstApproval - createdAt) / (1000 * 60 * 60); // hours
        times.timeToApproval.push(timeToApproval);
      }

      // Time to merge
      if (pr.merged_at) {
        const mergedAt = new Date(pr.merged_at);
        const timeToMerge = (mergedAt - createdAt) / (1000 * 60 * 60); // hours
        times.timeToMerge.push(timeToMerge);
      }

      // Review cycles (number of review-revision cycles)
      const reviewCycles = this.countReviewCycles(timeline);
      times.reviewCycles.push(reviewCycles);
    }

    return {
      timeToFirstReview: this.calculateStats(times.timeToFirstReview),
      timeToApproval: this.calculateStats(times.timeToApproval),
      timeToMerge: this.calculateStats(times.timeToMerge),
      reviewCycles: this.calculateStats(times.reviewCycles),
    };
  }

  /**
   * Analyze review quality metrics
   */
  async analyzeReviewQuality(pullRequests) {
    let totalReviews = 0;
    let substantiveReviews = 0;
    let constructiveReviews = 0;
    let approvalOnlyReviews = 0;
    let reviewsWithComments = 0;
    let reviewsWithSuggestions = 0;

    for (const pr of pullRequests) {
      const reviews = await this.getPRReviews(pr.number);
      
      for (const review of reviews) {
        totalReviews++;
        
        const body = review.body || '';
        const bodyLength = body.length;
        
        // Classify review quality
        if (bodyLength > 50) {
          substantiveReviews++;
        }
        
        if (body.includes('?') || body.includes('consider') || body.includes('suggest')) {
          constructiveReviews++;
        }
        
        if (review.state === 'APPROVED' && bodyLength < 20) {
          approvalOnlyReviews++;
        }
        
        // Get review comments
        const comments = await this.getPRReviewComments(pr.number);
        const reviewComments = comments.filter(c => c.pull_request_review_id === review.id);
        
        if (reviewComments.length > 0) {
          reviewsWithComments++;
          
          // Check for suggestions
          const hasSuggestions = reviewComments.some(c => 
            c.body.includes('```suggestion') || c.body.includes('might consider')
          );
          
          if (hasSuggestions) {
            reviewsWithSuggestions++;
          }
        }
      }
    }

    return {
      totalReviews,
      averageReviewsPerPR: totalReviews / pullRequests.length,
      substantiveReviewRate: (substantiveReviews / totalReviews * 100).toFixed(1),
      constructiveReviewRate: (constructiveReviews / totalReviews * 100).toFixed(1),
      approvalOnlyRate: (approvalOnlyReviews / totalReviews * 100).toFixed(1),
      reviewsWithCommentsRate: (reviewsWithComments / totalReviews * 100).toFixed(1),
      reviewsWithSuggestionsRate: (reviewsWithSuggestions / totalReviews * 100).toFixed(1),
    };
  }

  /**
   * Analyze team performance metrics
   */
  async analyzeTeamMetrics(pullRequests) {
    const authorStats = {};
    const reviewerStats = {};

    for (const pr of pullRequests) {
      const author = pr.user.login;
      const reviews = await this.getPRReviews(pr.number);
      
      // Author statistics
      if (!authorStats[author]) {
        authorStats[author] = {
          prsCreated: 0,
          prsMerged: 0,
          avgReviewCycles: 0,
          avgTimeToMerge: 0,
        };
      }
      
      authorStats[author].prsCreated++;
      if (pr.merged_at) {
        authorStats[author].prsMerged++;
        const timeToMerge = (new Date(pr.merged_at) - new Date(pr.created_at)) / (1000 * 60 * 60);
        authorStats[author].avgTimeToMerge = 
          (authorStats[author].avgTimeToMerge + timeToMerge) / 2;
      }

      // Reviewer statistics
      const uniqueReviewers = new Set();
      for (const review of reviews) {
        const reviewer = review.user.login;
        uniqueReviewers.add(reviewer);
        
        if (!reviewerStats[reviewer]) {
          reviewerStats[reviewer] = {
            reviewsGiven: 0,
            avgTurnaroundTime: 0,
            approvalsGiven: 0,
            changesRequested: 0,
          };
        }
        
        reviewerStats[reviewer].reviewsGiven++;
        
        if (review.state === 'APPROVED') {
          reviewerStats[reviewer].approvalsGiven++;
        } else if (review.state === 'CHANGES_REQUESTED') {
          reviewerStats[reviewer].changesRequested++;
        }
        
        // Calculate turnaround time
        const turnaround = (new Date(review.submitted_at) - new Date(pr.created_at)) / (1000 * 60 * 60);
        reviewerStats[reviewer].avgTurnaroundTime = 
          (reviewerStats[reviewer].avgTurnaroundTime + turnaround) / 2;
      }
    }

    // Calculate team averages
    const teamSize = Object.keys(authorStats).length;
    const avgPRsPerDeveloper = Object.values(authorStats).reduce((sum, stats) => sum + stats.prsCreated, 0) / teamSize;
    const avgReviewsPerReviewer = Object.values(reviewerStats).reduce((sum, stats) => sum + stats.reviewsGiven, 0) / Object.keys(reviewerStats).length;

    return {
      teamSize,
      avgPRsPerDeveloper: Math.round(avgPRsPerDeveloper * 100) / 100,
      avgReviewsPerReviewer: Math.round(avgReviewsPerReviewer * 100) / 100,
      topAuthors: this.getTopPerformers(authorStats, 'prsCreated'),
      topReviewers: this.getTopPerformers(reviewerStats, 'reviewsGiven'),
      authorStats,
      reviewerStats,
    };
  }

  /**
   * Analyze code quality trends
   */
  async analyzeCodeQuality(pullRequests) {
    let totalChanges = 0;
    let totalAdditions = 0;
    let totalDeletions = 0;
    let filesChanged = 0;
    let testFilesChanged = 0;
    let documentationUpdates = 0;

    for (const pr of pullRequests) {
      totalChanges += pr.changed_files || 0;
      totalAdditions += pr.additions || 0;
      totalDeletions += pr.deletions || 0;
      filesChanged += pr.changed_files || 0;

      // Get file details
      const files = await this.getPRFiles(pr.number);
      
      // Count test file changes
      const testFiles = files.filter(file => 
        file.filename.includes('.test.') || 
        file.filename.includes('.spec.') ||
        file.filename.includes('test/') ||
        file.filename.includes('__tests__/')
      );
      
      if (testFiles.length > 0) {
        testFilesChanged++;
      }

      // Count documentation updates
      const docFiles = files.filter(file => 
        file.filename.endsWith('.md') ||
        file.filename.includes('docs/') ||
        file.filename.includes('README')
      );
      
      if (docFiles.length > 0) {
        documentationUpdates++;
      }
    }

    return {
      avgChangesPerPR: Math.round(totalChanges / pullRequests.length * 100) / 100,
      avgAdditionsPerPR: Math.round(totalAdditions / pullRequests.length * 100) / 100,
      avgDeletionsPerPR: Math.round(totalDeletions / pullRequests.length * 100) / 100,
      avgFilesChangedPerPR: Math.round(filesChanged / pullRequests.length * 100) / 100,
      testCoverage: (testFilesChanged / pullRequests.length * 100).toFixed(1),
      documentationUpdateRate: (documentationUpdates / pullRequests.length * 100).toFixed(1),
    };
  }

  /**
   * Identify bottlenecks in the review process
   */
  async identifyBottlenecks(pullRequests) {
    const bottlenecks = {
      slowFirstReview: [],
      slowApproval: [],
      slowMerge: [],
      highRevisionCount: [],
      stalePRs: [],
    };

    const now = Date.now();

    for (const pr of pullRequests) {
      const createdAt = new Date(pr.created_at);
      const reviews = await this.getPRReviews(pr.number);

      // Slow first review (>24 hours)
      if (reviews.length > 0) {
        const firstReview = new Date(reviews[0].submitted_at);
        const timeToFirst = (firstReview - createdAt) / (1000 * 60 * 60);
        if (timeToFirst > 24) {
          bottlenecks.slowFirstReview.push({
            number: pr.number,
            title: pr.title,
            author: pr.user.login,
            timeToFirstReview: Math.round(timeToFirst),
          });
        }
      }

      // Slow approval (>72 hours)
      const approvals = reviews.filter(r => r.state === 'APPROVED');
      if (approvals.length > 0) {
        const firstApproval = new Date(approvals[0].submitted_at);
        const timeToApproval = (firstApproval - createdAt) / (1000 * 60 * 60);
        if (timeToApproval > 72) {
          bottlenecks.slowApproval.push({
            number: pr.number,
            title: pr.title,
            author: pr.user.login,
            timeToApproval: Math.round(timeToApproval),
          });
        }
      }

      // Slow merge (>1 week)
      if (pr.merged_at) {
        const mergedAt = new Date(pr.merged_at);
        const timeToMerge = (mergedAt - createdAt) / (1000 * 60 * 60);
        if (timeToMerge > 168) { // 1 week
          bottlenecks.slowMerge.push({
            number: pr.number,
            title: pr.title,
            author: pr.user.login,
            timeToMerge: Math.round(timeToMerge),
          });
        }
      }

      // High revision count (>3 review cycles)
      const timeline = await this.getPRTimeline(pr.number);
      const revisionCount = this.countReviewCycles(timeline);
      if (revisionCount > 3) {
        bottlenecks.highRevisionCount.push({
          number: pr.number,
          title: pr.title,
          author: pr.user.login,
          revisionCount,
        });
      }

      // Stale PRs (open >2 weeks)
      if (pr.state === 'open') {
        const daysOpen = (now - createdAt) / (1000 * 60 * 60 * 24);
        if (daysOpen > 14) {
          bottlenecks.stalePRs.push({
            number: pr.number,
            title: pr.title,
            author: pr.user.login,
            daysOpen: Math.round(daysOpen),
          });
        }
      }
    }

    return bottlenecks;
  }

  /**
   * Analyze trends over time
   */
  analyzeTrends(pullRequests, days) {
    const buckets = Math.min(days, 30);
    const bucketSize = Math.ceil(days / buckets);
    const trends = {
      prCreation: Array(buckets).fill(0),
      prMerged: Array(buckets).fill(0),
      avgReviewTime: Array(buckets).fill(0),
    };

    pullRequests.forEach(pr => {
      const createdAt = new Date(pr.created_at);
      const daysAgo = (Date.now() - createdAt) / (1000 * 60 * 60 * 24);
      const bucket = Math.floor(daysAgo / bucketSize);
      
      if (bucket < buckets) {
        trends.prCreation[buckets - 1 - bucket]++;
        
        if (pr.merged_at) {
          trends.prMerged[buckets - 1 - bucket]++;
        }
      }
    });

    return trends;
  }

  // Helper methods

  async getPRReviews(prNumber) {
    try {
      const { data: reviews } = await this.octokit.pulls.listReviews({
        owner: this.owner,
        repo: this.repo,
        pull_number: prNumber,
      });
      return reviews;
    } catch (error) {
      console.warn(`Failed to fetch reviews for PR #${prNumber}:`, error.message);
      return [];
    }
  }

  async getPRReviewComments(prNumber) {
    try {
      const { data: comments } = await this.octokit.pulls.listReviewComments({
        owner: this.owner,
        repo: this.repo,
        pull_number: prNumber,
      });
      return comments;
    } catch (error) {
      console.warn(`Failed to fetch review comments for PR #${prNumber}:`, error.message);
      return [];
    }
  }

  async getPRTimeline(prNumber) {
    try {
      const { data: timeline } = await this.octokit.issues.listEventsForTimeline({
        owner: this.owner,
        repo: this.repo,
        issue_number: prNumber,
      });
      return timeline;
    } catch (error) {
      console.warn(`Failed to fetch timeline for PR #${prNumber}:`, error.message);
      return [];
    }
  }

  async getPRFiles(prNumber) {
    try {
      const { data: files } = await this.octokit.pulls.listFiles({
        owner: this.owner,
        repo: this.repo,
        pull_number: prNumber,
      });
      return files;
    } catch (error) {
      console.warn(`Failed to fetch files for PR #${prNumber}:`, error.message);
      return [];
    }
  }

  countReviewCycles(timeline) {
    let cycles = 0;
    let lastEvent = null;

    for (const event of timeline) {
      if (event.event === 'reviewed' && lastEvent !== 'reviewed') {
        cycles++;
      }
      lastEvent = event.event;
    }

    return cycles;
  }

  calculateStats(values) {
    if (values.length === 0) {
      return { count: 0, average: 0, median: 0, p90: 0, min: 0, max: 0 };
    }

    const sorted = values.sort((a, b) => a - b);
    const average = values.reduce((sum, val) => sum + val, 0) / values.length;
    const median = sorted[Math.floor(sorted.length / 2)];
    const p90 = sorted[Math.floor(sorted.length * 0.9)];
    const min = sorted[0];
    const max = sorted[sorted.length - 1];

    return {
      count: values.length,
      average: Math.round(average * 100) / 100,
      median: Math.round(median * 100) / 100,
      p90: Math.round(p90 * 100) / 100,
      min: Math.round(min * 100) / 100,
      max: Math.round(max * 100) / 100,
    };
  }

  getTopPerformers(stats, metric, limit = 5) {
    return Object.entries(stats)
      .sort(([, a], [, b]) => b[metric] - a[metric])
      .slice(0, limit)
      .map(([name, data]) => ({ name, ...data }));
  }

  /**
   * Generate comprehensive report
   */
  generateReport(metrics) {
    return `# Code Review Metrics Report

**Generated:** ${new Date().toISOString()}
**Period:** Last 30 days

## Summary
- **Total PRs:** ${metrics.totalPRs}
- **Merged PRs:** ${metrics.mergedPRs} (${((metrics.mergedPRs / metrics.totalPRs) * 100).toFixed(1)}%)
- **Closed PRs:** ${metrics.closedPRs}
- **Open PRs:** ${metrics.openPRs}

## Turnaround Times

### Time to First Review
- **Average:** ${metrics.turnaroundTimes.timeToFirstReview.average} hours
- **Median:** ${metrics.turnaroundTimes.timeToFirstReview.median} hours
- **90th Percentile:** ${metrics.turnaroundTimes.timeToFirstReview.p90} hours

### Time to Approval
- **Average:** ${metrics.turnaroundTimes.timeToApproval.average} hours
- **Median:** ${metrics.turnaroundTimes.timeToApproval.median} hours
- **90th Percentile:** ${metrics.turnaroundTimes.timeToApproval.p90} hours

### Time to Merge
- **Average:** ${metrics.turnaroundTimes.timeToMerge.average} hours
- **Median:** ${metrics.turnaroundTimes.timeToMerge.median} hours
- **90th Percentile:** ${metrics.turnaroundTimes.timeToMerge.p90} hours

## Review Quality
- **Total Reviews:** ${metrics.reviewQuality.totalReviews}
- **Average Reviews per PR:** ${metrics.reviewQuality.averageReviewsPerPR}
- **Substantive Reviews:** ${metrics.reviewQuality.substantiveReviewRate}%
- **Constructive Reviews:** ${metrics.reviewQuality.constructiveReviewRate}%
- **Approval-Only Reviews:** ${metrics.reviewQuality.approvalOnlyRate}%
- **Reviews with Comments:** ${metrics.reviewQuality.reviewsWithCommentsRate}%
- **Reviews with Suggestions:** ${metrics.reviewQuality.reviewsWithSuggestionsRate}%

## Team Metrics
- **Team Size:** ${metrics.teamMetrics.teamSize} developers
- **Average PRs per Developer:** ${metrics.teamMetrics.avgPRsPerDeveloper}
- **Average Reviews per Reviewer:** ${metrics.teamMetrics.avgReviewsPerReviewer}

### Top Contributors
${metrics.teamMetrics.topAuthors.map(author => 
  `- **${author.name}:** ${author.prsCreated} PRs (${author.prsMerged} merged)`
).join('\n')}

### Top Reviewers
${metrics.teamMetrics.topReviewers.map(reviewer => 
  `- **${reviewer.name}:** ${reviewer.reviewsGiven} reviews (${reviewer.approvalsGiven} approvals)`
).join('\n')}

## Code Quality
- **Average Changes per PR:** ${metrics.codeQuality.avgChangesPerPR}
- **Average Files Changed per PR:** ${metrics.codeQuality.avgFilesChangedPerPR}
- **Test Coverage:** ${metrics.codeQuality.testCoverage}% of PRs include test changes
- **Documentation Updates:** ${metrics.codeQuality.documentationUpdateRate}% of PRs update docs

## Bottlenecks

### Slow First Reviews (>24h)
${metrics.bottlenecks.slowFirstReview.length > 0 ? 
  metrics.bottlenecks.slowFirstReview.slice(0, 5).map(pr => 
    `- **PR #${pr.number}:** ${pr.title} (${pr.timeToFirstReview}h)`
  ).join('\n') : 
  'None detected'
}

### Slow Approvals (>72h)
${metrics.bottlenecks.slowApproval.length > 0 ? 
  metrics.bottlenecks.slowApproval.slice(0, 5).map(pr => 
    `- **PR #${pr.number}:** ${pr.title} (${pr.timeToApproval}h)`
  ).join('\n') : 
  'None detected'
}

### Stale PRs (>2 weeks)
${metrics.bottlenecks.stalePRs.length > 0 ? 
  metrics.bottlenecks.stalePRs.slice(0, 5).map(pr => 
    `- **PR #${pr.number}:** ${pr.title} (${pr.daysOpen} days)`
  ).join('\n') : 
  'None detected'
}

## Recommendations

### Process Improvements
${metrics.turnaroundTimes.timeToFirstReview.average > 24 ? '- **Faster First Reviews:** Average time to first review exceeds 24 hours' : ''}
${parseFloat(metrics.reviewQuality.approvalOnlyRate) > 30 ? '- **Review Quality:** High percentage of approval-only reviews' : ''}
${parseFloat(metrics.codeQuality.testCoverage) < 70 ? '- **Test Coverage:** Consider requiring test changes for more PRs' : ''}
${metrics.bottlenecks.stalePRs.length > 5 ? '- **Stale PRs:** Address PRs that have been open for >2 weeks' : ''}

### Team Balance
${Math.max(...metrics.teamMetrics.topAuthors.map(a => a.prsCreated)) > metrics.teamMetrics.avgPRsPerDeveloper * 2 ? '- **Workload Distribution:** Some developers have significantly more PRs than others' : ''}
${Math.max(...metrics.teamMetrics.topReviewers.map(r => r.reviewsGiven)) > metrics.teamMetrics.avgReviewsPerReviewer * 2 ? '- **Review Distribution:** Some reviewers are carrying a disproportionate review load' : ''}
`;
  }

  /**
   * Save metrics results to files
   */
  async saveResults(metrics, outputDir = './review-metrics-results') {
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    // Save raw data as JSON
    fs.writeFileSync(
      path.join(outputDir, 'review-metrics-data.json'),
      JSON.stringify(metrics, null, 2)
    );

    // Save formatted report
    const report = this.generateReport(metrics);
    fs.writeFileSync(
      path.join(outputDir, 'review-metrics-report.md'),
      report
    );

    console.log(`📊 Review metrics saved to ${outputDir}/`);
  }
}

// Main execution
async function main() {
  const analyzer = new ReviewMetricsAnalyzer();
  
  try {
    console.log('🔄 Starting review metrics analysis...');
    const metrics = await analyzer.analyzeReviewMetrics(30);
    
    console.log('💾 Saving results...');
    await analyzer.saveResults(metrics);
    
    console.log('📋 Generating report...');
    const report = analyzer.generateReport(metrics);
    console.log('\n' + report);
    
    console.log('✅ Review metrics analysis complete!');
    
  } catch (error) {
    console.error('❌ Review metrics analysis failed:', error.message);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = { ReviewMetricsAnalyzer };