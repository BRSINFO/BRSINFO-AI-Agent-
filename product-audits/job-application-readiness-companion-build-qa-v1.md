# B.R.S Job Application Readiness Companion — Build & QA Report v1.4

**Status:** Prototype v1.2 layout candidate; internal regression checks passed. Customer release remains on hold.  
**Current candidate workbook:** `BRS_Job_Application_Readiness_Companion_v1_2_Mobile_Layout.xlsx`  
**Previous prototype:** `BRS_Job_Application_Readiness_Companion_v1_1.xlsx`  
**Specification:** [Job Application Readiness Companion v1 specification](../product-specs/job-application-readiness-companion-v1-spec.md)  
**QA update:** 26 December 2026

## 1. Product scope

This English-language workbook is a human-controlled companion to the B.R.S Job Search Toolkit. It helps job seekers prepare truthful reusable answers, register resume versions, map job requirements to genuine evidence, and complete a pre-submission checklist.

It does **not** autofill or submit job applications, send messages, calculate ATS scores, guarantee ATS compatibility, or guarantee interviews or employment.

## 2. Workbook structure

| Sheet | Purpose | Capacity / contents |
|---|---|---|
| Start Here | Setup, usage and privacy guidance | 13 rows of guidance |
| Answer Bank | Reusable, role-tailored answer drafts | 100 data rows |
| Resume Versions | Resume version register | 50 data rows |
| Evidence Map | Requirement-to-evidence mapping | 100 data rows |
| Pre-submit Check | Manual application quality gate | 14 checks |
| Fresher Guide | Guidance for applicants with limited work experience | 11 rows of guidance |

## 3. Structural and formula QA

- Six expected worksheets are present.
- 152 formulas: 100 Answer Bank IDs, 50 Resume Version IDs, and 2 checklist summary formulas.
- Dropdown validation counts: Answer Bank (3), Resume Versions (2), Evidence Map (3), Pre-submit Check (2).
- Main data sheets have configured filter ranges and frozen panes.
- No VBA macros are present; the workbook has no macro dependency.

**Result: Pass for the structural checks performed.**

## 4. Checklist formula correction and edge-case QA

A deeper review found that the v1 checklist completion formula could count a row marked Completed = Yes even when Applies? = Not Applicable. v1.1 corrected this so only rows marked both Applies? = Yes and Completed? = Yes count as complete. The denominator includes applicable Yes/No rows only.

Recalculated test copies using LibreOffice:

| Test | Expected | Observed | Result |
|---|---:|---:|---|
| Blank checklist completion | 0% | 0% | Pass |
| Blank checklist outstanding checks | 14 | 14 | Pass |
| 5 of 14 applicable checks completed | 35.7% | 35.7% | Pass |
| Outstanding checks after 5 completions | 9 | 9 | Pass |
| One Not Applicable row marked Completed = Yes, plus one applicable completed row | 7.7% (1 of 13 applicable) | 7.7% | Pass |
| All 14 checks marked Not Applicable | 0% | 0% | Pass |
| Outstanding checks when all are Not Applicable | 0 | 0 | Pass |

Test copies were used; the original v1 workbook was not modified.

## 5. Simulated fresher workflow

A fictional entry-level Data Support applicant was entered into a separate test copy:
- Answer Bank produced `ANS-001`.
- Resume Versions produced `RES-001`.
- A sample academic-project evidence entry was recorded.
- Five applicable checks were marked complete; one non-applicable row was also marked completed to exercise the edge case.
- Recalculated completion was 38.46% (5 of 13 applicable checks); 8 applicable checks remained outstanding.

**Result:** Pass for this simulated workflow in LibreOffice. This is not a real-user study and does not establish Android or Google Sheets behavior.

## 6. Mobile layout refinement — v1.2

Created a separate layout-refined workbook:
`BRS_Job_Application_Readiness_Companion_v1_2_Mobile_Layout.xlsx`

Changes:
- Narrowed column widths across the register sheets to reduce, but not eliminate, horizontal scrolling.
- Set an 80% initial zoom.
- Kept header wrapping, frozen header rows and existing filters.
- Added a mobile-use note to Start Here recommending landscape entry and adjusting zoom for reading versus typing.
- Set print scaling to fit one page wide.

Regression checks on a LibreOffice-recalculated copy:
- Six expected sheets remained present.
- All 152 formulas remained present.
- Dropdown validation counts remained unchanged: Answer Bank 3, Resume Versions 2, Evidence Map 3, Pre-submit Check 2.
- Blank checklist recalculated to 0% complete and 14 outstanding checks.
- Mobile-use note was retained after recalculation.

**Result:** Pass for file-structure and formula regression checks. This is not an Android device test or Google Sheets compatibility test.

## 7. Customer guide and preview assets

Created:
- `BRS_Job_Application_Readiness_Companion_Quick_Start_Guide_v1_1.pdf` (previous guide for v1.1)
- `BRS_Job_Application_Readiness_Companion_Quick_Start_Guide_v1_2.pdf` (updated guide for v1.2)
- `BRS_Job_Application_Readiness_Companion_Preview_01.png`
- `BRS_Job_Application_Readiness_Companion_Preview_02.png`
- `BRS_Companion_Mobile_Compatibility_Test_Checklist_v1_1.pdf`

The two PNGs are designed promotional illustrations, not screenshots of the live workbook. They must not be represented as actual workbook screenshots or used to imply unverified app compatibility.

## 8. Privacy and truthful-use checks

- The workbook warns users not to store passwords, bank details, government identity numbers, private account credentials or sensitive documents.
- Answer examples should be adapted to the applicant's real experience; users should not invent qualifications or achievements.
- Evidence mapping connects requirements to genuine coursework, projects, volunteering, training or work evidence.
- The checklist is a manual quality aid, not an ATS or hiring-outcome guarantee.

## 9. Open release gates

Not yet verified:
1. Direct use in Excel for Android on different phone sizes and app versions.
2. Google Sheets import, edit and export fidelity.
3. Compatibility with other Android spreadsheet applications.
4. Accessibility and usability testing with real first-time job seekers.
5. Cross-version formula and dropdown behavior in all target spreadsheet apps.
6. Real-user acceptance testing and support process.
7. Final review of guide and preview text at actual marketplace image sizes.

A mobile test checklist is available. It covers opening/import, readability, horizontal navigation, frozen headers, dropdowns, formula IDs, checklist calculations, save/reopen, Google Sheets round-trip and PDF/print output. It must be completed on the actual target apps before compatibility is claimed.

## 10. Release decision

**HOLD — not yet customer-release approved.**

Use v1.2 as the candidate for real-app testing. Retain v1.1 as the prior internal prototype. Do not overwrite or change the separate B.R.S Job Search Toolkit Premium Edition. Internal tests are not a substitute for actual device checks or user acceptance testing.

## 11. Next actions

1. Run the mobile compatibility checklist in Google Sheets and Excel for Android.
2. Ask a small number of job seekers to complete a realistic workflow and record friction points.
3. Correct any defects and re-run the QA matrix.
4. Only then decide whether to prepare final marketplace listing materials.
