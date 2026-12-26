

## 12. v1.2 final regression and test-candidate package — 26 December 2026

A further inspection of the v1.2 candidate confirmed:
- Six expected sheet names and order.
- 152 formulas.
- Dropdown validation counts: Answer Bank 3, Resume Versions 2, Evidence Map 3, Pre-submit Check 2.
- Freeze panes retained: Start Here A4, Answer Bank A5, Resume Versions A5, Evidence Map A5, Pre-submit Check A5, Fresher Guide A4.
- Filter ranges retained on the four table sheets.
- No external workbook links detected.
- Workbook is .xlsx, not macro-enabled.
- Calculation mode is automatic.
- LibreOffice recalculation completed successfully; 152 formulas remained, and the blank checklist recalculated to 0% complete / 14 outstanding checks.

A test-candidate ZIP package was assembled with the v1.2 workbook, v1.2 Quick Start Guide, two illustrative preview images, the mobile compatibility checklist and a README clearly stating that this package is not approved for paid customer release.

**Release remains HOLD.** These checks do not establish real Android or Google Sheets compatibility, and the preview images are not workbook screenshots. Actual target-app and real-user testing remain mandatory before release.


## 13. Real-user testing system prepared — 26 December 2026

Prepared two controlled testing documents:
- `BRS_Companion_v1_2_Real_User_Feedback_Form.pdf`: captures tester code, device/app version, six task outcomes, 1–5 usability ratings and free-text feedback. It instructs testers not to submit personal identifiers, actual resume contents or sensitive data.
- `BRS_Companion_v1_2_User_Test_Session_Guide.pdf`: provides facilitator instructions, six core tasks, issue severity levels and release gates.

The test plan distinguishes usability feedback from market-demand validation. A small group of testers can reveal defects but cannot establish broad market demand.

No real-user session has yet been conducted. No tester feedback or device compatibility result is being claimed.

**Release remains HOLD** until actual target-app testing and real-user sessions have been completed, issues triaged and retested, and all critical/high-severity defects closed.


## 14. User-test tracking workbook prepared — 26 December 2026

Prepared `BRS_Companion_v1_2_User_Test_Feedback_Tracker.xlsx` as an internal QA record with five sheets:
- Read Me: privacy and recordkeeping rules.
- Tester Summary: tester code, app/device version, task totals and ease rating.
- Task Results: six core tasks per tester, completion outcome, observed issue and retest status.
- Defect Log: issue ID, reproduction steps, severity, owner, status, fix and retest result.
- Release Gates: evidence-based pass/fail tracking for defects, task completion, formulas, dropdowns, save/reopen, mobile usability, privacy, truthful-use and listing claims.

The tracker contains capacity for 15 tester records and 90 task records, with dropdown fields for results, severity and release status. It is a blank template; no testers have been recruited and no results have been entered.

Privacy rule: use tester codes only. Do not collect names, phone numbers, email addresses, actual resume contents or sensitive personal data.

**Release remains HOLD.** Actual Android / Google Sheets tests and real-user feedback are still outstanding.
