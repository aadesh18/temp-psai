---
name: Security Issue
about: Report a security vulnerability (use private disclosure for sensitive issues)
title: '[SECURITY] '
labels: ['security', 'bug', 'urgent']
assignees: ''
---

⚠️ **IMPORTANT**: For sensitive security vulnerabilities, please use [GitHub's private vulnerability disclosure](https://docs.github.com/en/code-security/security-advisories/guidance-on-reporting-and-writing/privately-reporting-a-security-vulnerability) instead of creating a public issue.

## Security Issue Classification
**Severity:** [ ] Critical [ ] High [ ] Medium [ ] Low [ ] Informational

**Category:**
- [ ] **Authentication/Authorization** (login, permissions)
- [ ] **Data Exposure** (sensitive data leak)
- [ ] **Input Validation** (XSS, injection)
- [ ] **Cryptography** (weak encryption, key management)
- [ ] **Configuration** (insecure defaults, exposed config)
- [ ] **Dependencies** (vulnerable packages)
- [ ] **Infrastructure** (server, network security)

## Vulnerability Description
Provide a clear description of the security issue without revealing sensitive details.

## Steps to Reproduce
1. Step 1
2. Step 2
3. Observe security issue

## Impact Assessment
**Potential Impact:**
- [ ] **Data Breach:** Unauthorized access to user data
- [ ] **Account Takeover:** Ability to compromise user accounts
- [ ] **Privilege Escalation:** Gaining unauthorized permissions
- [ ] **Service Disruption:** Denial of service potential
- [ ] **Code Execution:** Remote code execution possibility

**Affected Users:**
- [ ] All users
- [ ] Authenticated users only
- [ ] Admin users only
- [ ] Specific user roles

## Attack Vector
- [ ] **Remote:** Exploitable over network
- [ ] **Local:** Requires local access
- [ ] **Physical:** Requires physical access
- [ ] **Social Engineering:** Requires user interaction

## Prerequisites
What does an attacker need to exploit this vulnerability?
- [ ] Valid user account
- [ ] Admin privileges
- [ ] Network access
- [ ] Physical access
- [ ] Social engineering success

## Affected Components
- [ ] Authentication system
- [ ] User management
- [ ] Data storage
- [ ] API endpoints
- [ ] Client-side code
- [ ] Third-party integrations

## Environment Details
- **Version:** [specific version where issue exists]
- **Configuration:** [relevant config details]
- **Dependencies:** [vulnerable packages if known]

## Mitigation Suggestions
If you have suggestions for fixing this issue:
1. Immediate mitigation steps
2. Long-term solution approach
3. Prevention strategies

## Evidence
<!-- Provide minimal evidence without exposing the vulnerability -->
- Security scanner output (sanitized)
- Error messages (sanitized)
- Code references (non-sensitive parts)

## CVE Information
If this vulnerability has a CVE number or relates to known vulnerabilities:
- **CVE ID:** [if applicable]
- **CVSS Score:** [if calculated]
- **Related CVEs:** [if any]

## Timeline
- **Discovered:** [date]
- **Reported:** [date]
- **Fix Target:** [if known]