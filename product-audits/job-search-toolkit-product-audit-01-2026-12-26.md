# B.R.S Job Search Toolkit Premium — Product Audit 01 (2026-12-26)

## Scope and method
Audited the actual workbook retrieved from the conversation file library and its supplied PDF user guide. Inspected sheets, formulas, validations, tables, freeze panes, sample rows, chart presence and instructions. Used LibreOffice headless recalculation on a test copy and injected five fictional test applications to test dashboard calculations. The source workbook was not modified.

## Product structure observed
Six sheets: Dashboard; Applications; Demo Data; Interview Prep; Weekly Planner; Read Me.
Applications has 200 input rows (5–204), 16 columns, automatic Application ID, dropdowns for Work Mode, Status and Priority, plus a table, filter and frozen header panes.
Dashboard shows total applications, applied, interviews, offers, overdue follow-ups and interviews in the next seven days, plus status counts and a chart.
Interview Prep covers employer research, role understanding, introduction, strengths, STAR examples, role skills, interviewer questions and readiness.
Weekly Planner has seven days, activity focus, targets and completed counts.
Demo Data contains five fictional examples. All 16 columns are correctly aligned; example.com URLs are placeholders.

## Formula / workbook QA
- 219 formulas observed: 200 Application IDs, 17 dashboard formulas, 2 weekly totals.
- Data validation: 3 dropdown sets in Applications (status, work mode, priority), 1 readiness dropdown in Interview Prep.
- LibreOffice recalculated a clean copy: empty Dashboard totals evaluated to zero; Weekly Planner totals evaluated to 11 planned and 0 completed.
- Test dataset of five fictional applications was injected into a temporary copy: dashboard returned 5 total applications, 1 Applied, 1 Interview, 1 Offer, 2 overdue follow-ups, 2 interviews within the next 7 days. Status count breakdown matched test rows. Offer, Rejected and Withdrawn rows were excluded from overdue follow-ups as intended.
- No live formulas in the source workbook were changed; tests were performed on temporary copies only.
- This is not exhaustive cross-version compatibility testing. Google Sheets, Excel mobile and Android spreadsheet apps still require separate hands-on testing.

## What works well
- Useful core tracking workflow for a job seeker handling up to 200 applications.
- Dashboard metrics are formula-driven and recalculated correctly in the test cases.
- Status, work mode and priority dropdowns reduce inconsistent entries.
- Interview prep includes STAR practice and employer research.
- Sample data and guide make initial learning easier.
- Privacy and limitations are stated in the guide; it correctly says the workbook does not automatically apply, send emails, verify offers or create calendar notifications.

## Customer-value gaps (not formula defects)
The current product is a job application tracker + interview planner, not yet a full application-readiness system. It does not currently include:
1. A reusable Master Profile / Personal Information Vault for facts repeatedly requested by application forms.
2. A structured Answer Bank for common screening questions, with prompts to keep answers truthful and role-specific.
3. A Resume Version Register linked to each application, or a requirement-to-evidence matrix for tailoring.
4. A pre-submit Quality Gate for dates, contact details, role title, salary/notice period consistency, attachments and declarations.
5. A guided fresh-graduate / first-job path with examples for limited work experience.
6. A per-application activity/contact history beyond a single Last Contacted date and Notes cell.
7. A detailed action queue showing which follow-ups are due and why; the dashboard counts overdue follow-ups but does not provide a full prioritized follow-up list.
8. A privacy-by-design field guide for data that should not be stored in a workbook (passwords, bank details, government ID numbers, sensitive documents).

## Recommended improvement priority
### P1 — High customer value, low complexity
- Add a Reusable Answer Bank with common application questions, factual source notes, reusable draft, role-specific adaptation reminder, and last-reviewed date.
- Add a Resume Version Register and per-application version reference.
- Add a Pre-submit Quality Checklist with manual tick-off, including factual accuracy and attachment checks.
- Add a Follow-up Action Queue that lists employer, role, due date, status and next action, rather than only showing a count.
### P2 — Useful for freshers
- Add a beginner guide for first-job applicants: projects, coursework, internships, volunteering and transferable skills. Clearly distinguish examples from claims about the user's experience.
### P3 — Only after usability testing
- Add a Master Profile. Avoid storing sensitive personal information; provide optional fields and privacy warnings.
- Add role-to-evidence tailoring matrix if users demonstrate they need it.

## Important product positioning
Do not claim automatic application autofill or submission; automatic reminders/notifications; ATS score or guaranteed ATS compatibility; job/interview guarantees; or verification of employers or vacancies.
Accurate positioning: organises job applications, prepares reusable answers and interview examples, and helps users check application readiness.

## Recommendation
Keep the current workbook as a stable base; do not rebuild it. The strongest next iteration is a focused Job Application Readiness Companion with answer bank, resume-version control and pre-submit quality checklist. Before adding more features, run a short usability test with actual job seekers (including fresh graduates) and check Excel mobile / Google Sheets behavior.

## Source file notes
- Actual workbook: BRS_Job_Search_Toolkit_Premium.xlsx
- User guide: BRS_Job_Search_Toolkit_User_Guide.pdf
- The guide describes the current sheets and explicitly documents the non-automation limitations.