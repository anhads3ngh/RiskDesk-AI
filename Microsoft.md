# Proposed Microsoft 365 implementation

Design only. No tenant connections or cloud deployment are included.

1. Microsoft Forms collects classification, approved tool ID and intended audience. Disable uploads and exclude free text.
2. Power Automate checks the ID against a controlled register, rejects duplicate response IDs and sends missing fields back to the owner. On lookup failure, hold the request and alert operations.
3. Store the record in a restricted SharePoint list. Route flags to a specialist and routine items to a reviewer. Record the reviewer identity, rule version, timestamp and rationale in a separate protected history. Require a fresh review after any field change.
4. Give Power BI a read-only reporting view. For a local exercise import requests.csv as requests with days as whole number and flags blanks as null.

```dax
Open Requests = CALCULATE(COUNTROWS(requests), requests[status] = "Open")

Overdue = CALCULATE([Open Requests], requests[days] > 3)

Flagged Open = CALCULATE([Open Requests], requests[flags] <> BLANK())

Exception Rate = DIVIDE([Flagged Open], [Open Requests], 0)
```

Validate these measures against the demo before adding report filters. Use a status bar chart by classification and a table of overdue IDs.

## Reviewer training

Use approved environments only. Verify classification against the source owner before using a prompt. Never paste client names or source text. Treat any generated recommendation as unverified.

- Evidence check — “Given these rule labels, list missing approvals. Separate known facts from questions.”
- Handoff — “Summarize these controlled flags for a specialist. Do not infer the identity of the requester or issue a decision.”
