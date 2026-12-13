# RiskDesk • AI request review

A risk analyst has 120 requests and a limited review window. Which requests need specialist attention, and what evidence explains each decision?

**Open index.html in a browser** after extracting the folder. No install, model key or network connection needed. All requests and rules are fictional.

### Try a review in 60 seconds

1. Inspect AI-1001. A confidential source, external audience and missing tool approval block clearance. Escalate it.
2. Clear AI-1002 after checking the metadata. Filter by Completed and export the JSON decision history.
3. Open the CSV in Excel or Power BI. Compare the status counts with the dashboard. Adjust minutes saved to see how the estimate changes.

### Design

A reviewer who once checked every field manually now sees rule matches alongside a draft prompt. The prompt uses generated IDs, classification and controlled reason labels. No model runs and no documents are collected. The reviewer owns the decision.

| Component | Responsibility |
| --- | --- |
| policy.js | Validate intake, determine exceptions, enforce decision transitions, build prompts |
| app.js | Generate records, filter by urgency, calculate metrics and export snapshots |
| test.js | Check all 12 classification, sharing and tool combinations plus three edge cases |

Run `node --test test.js` with Node 22. GitHub Actions runs the same suite on pushes and pull requests.

### Measurement

Potential hours = routine requests across the original batch × assumed minutes saved / 60. Before reporting benefits, compare matched manual and assisted reviews, including rework, and sample clearances for missed exceptions. Days are fixed at the demo snapshot.

### Boundaries

Reload resets the session. A local log can be changed. Never use real client data. Production would require authenticated reviewers, server-side enforcement, access controls, retention rules and an independent audit record. See [Microsoft implementation plan](Microsoft.md).
