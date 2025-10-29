---
name: Performance Issue
about: Report performance degradation or optimization opportunities
title: '[PERF] '
labels: ['performance', 'bug', 'triage']
assignees: ''
---

## Performance Issue Type
- [ ] **Slow page load** (>3s initial load)
- [ ] **Slow interaction** (>100ms response)
- [ ] **Memory leak** (increasing memory usage)
- [ ] **Large bundle size** (>threshold warning)
- [ ] **Poor Core Web Vitals** (LCP, FID, CLS)
- [ ] **Database performance** (slow queries)
- [ ] **API performance** (slow endpoints)

## Current Performance Metrics
### Before Issue
- **Load Time:** [e.g. 2.1s]
- **Bundle Size:** [e.g. 125KB]
- **Memory Usage:** [e.g. 45MB]
- **Lighthouse Score:** [e.g. 92/100]

### After Issue
- **Load Time:** [e.g. 5.3s]
- **Bundle Size:** [e.g. 245KB]
- **Memory Usage:** [e.g. 120MB]
- **Lighthouse Score:** [e.g. 67/100]

## Reproduction Steps
1. Navigate to [specific page/component]
2. Perform [specific action]
3. Observe [performance metric]
4. Note degradation in [specific measurement]

## Performance Evidence
### Browser DevTools
```
// Network tab timings
// Performance tab metrics
// Memory tab usage
```

### Lighthouse Report
<!-- Attach Lighthouse report or provide key metrics -->

### Bundle Analysis
<!-- If relevant, provide bundle analyzer output -->

## Environment
- **Browser:** [e.g. Chrome 91]
- **Device:** [e.g. MacBook Pro M1, iPhone 12]
- **Network:** [e.g. Fast 3G, WiFi]
- **CPU:** [e.g. 6x slowdown in DevTools]

## Impact Assessment
- [ ] **User Experience:** Noticeable delay in interactions
- [ ] **SEO Impact:** Affects Core Web Vitals scores
- [ ] **Mobile Users:** Particularly affects mobile performance
- [ ] **Accessibility:** Impacts users with slower devices
- [ ] **Business Impact:** May affect conversion rates

## Potential Causes
- [ ] Large component re-renders
- [ ] Inefficient API calls
- [ ] Large image/asset files
- [ ] Memory leaks
- [ ] Blocking JavaScript
- [ ] Database query issues
- [ ] Third-party scripts

## Suggested Solutions
<!-- If you have ideas for fixes, list them here -->

## Additional Context
Any other relevant information about the performance issue.