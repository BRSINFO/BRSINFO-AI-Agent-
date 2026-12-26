# B.R.S Job Application Readiness Companion — Build & QA Report v1.3

**Status:** Prototype v1.1 workbook; internal structural, formula, checklist edge-case and simulated workflow tests passed. Customer release remains on hold.  
**Workbook:** `BRS_Job_Application_Readiness_Companion_v1_1.xlsx`  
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

## 3. Structural QA

- Six expected worksheets are present.
- 152 formulas: 100 Answer Bank IDs, 50 Resume Version IDs, and 2 checklist summary formulas.
- Dropdown validation counts: Answer Bank (3), Resume Versions (2), Evidence Map (3), Pre-submit Check (2).
- Main data sheets have configured filter ranges and frozen panes.
- No VBA macros are present; the workbook has no macro dependency.

**Result: Pass for the structural checks performed.**

## 4. Formula correction and edge-case QA

A deeper review found that the v1 checklist completion formula could count a row marked Completed = Yes even when Applies? = Not Applicable. v1.1 corrected this so only rows marked both Applies? = Yes and Completed? = Yes count as complete. The denominator includes applicable Yes/No rows only. Automatic recalculation on open is enabled.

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

Test copies were used; the source v1 workbook was not modified.

## 5. Simulated fresher workflow

A fictional entry-level Data Support applicant was entered into a separate test copy:

- Answer Bank produced `ANS-001`.
- Resume Versions produced `RES-001`.
- A sample academic-project evidence entry was recorded.
- Five applicable checks were marked complete; one non-applicable row was also marked completed to exercise the edge case.
- The recalculated completion was 38.46% (5 of 13 applicable checks); 8 applicable checks remained outstanding.

**Result:** Pass for this simulated workflow in LibreOffice. This is not a real-user study and does not establish Android or Google Sheets behavior.

## 6. Mobile layout risk review

A structural review of the actual column widths found that the main registers have nine columns each. Approximate combined column-width totals are 253 units (Answer Bank), 235 (Resume Versions), and 262 (Evidence Map); the Pre-submit Check has five columns and about 162 units. These widths make horizontal scrolling on a phone a foreseeable usability risk. This is a risk assessment from workbook layout, not a device test.

A separate manual compatibility checklist has been prepared:
`BRS_Companion_Mobile_Compatibility_Test_Checklist_v1_1.pdf`

It covers opening/import, readability, horizontal navigation, frozen headers, dropdowns, formula IDs, checklist calculations, save/reopen, Google Sheets round-trip and PDF/print output. The checklist must be completed on the actual target apps before compatibility is claimed.

## 7. Customer quick-start guide and preview assets

Created:
- `BRS_Job_Application_Readiness_Companion_Quick_Start_Guide_v1_1.pdf`
- `BRS_Job_Application_Readiness_Companion_Preview_01.png`
- `BRS_Job_Application_Readiness_Companion_Preview_02.png`

The guide explains the six-sheet workflow, how to use the Answer Bank, Resume Versions, Evidence Map and Pre-submit Check, fresher examples, privacy safeguards and product limitations.

The two PNGs are **designed promotional illustrations**, not screenshots of the live workbook. They must not be represented as actual workbook screenshots or used to imply unverified app compatibility.

## 8. Privacy and truthful-use checks

- The workbook guidance warns users not to store passwords, bank details, government identity numbers, private account credentials or sensitive documents.
- Answer examples should be adapted to the applicant's real experience; users should not invent qualifications or achievements.
- Evidence mapping connects a requirement to genuine coursework, projects, volunteering, training, or work evidence.
- The checklist is a manual quality aid, not an ATS or hiring-outcome guarantee.

## 9. Known limitations and open release gates

The following have **not** been verified and must not be advertised as supported:

1. Direct use in Excel for Android on different phone sizes and app versions.
2. Google Sheets import, edit and export fidelity.
3. Compatibility with other Android spreadsheet applications.
4. Accessibility and usability testing with real first-time job seekers.
5. Cross-version formula and dropdown behavior in all target spreadsheet apps.
6. Final review of guide and preview text at actual marketplace image sizes.
7. Real-user acceptance testing and support process.

This is internal prototype QA, not external user acceptance testing or certification.

## 10. Release decision

**HOLD — do not publish as a paid customer-ready product yet.**

The v1.1 prototype passed the structural, basic formula, checklist edge-case and simulated workflow tests available in this environment. The quick-start guide, promotional illustrations and mobile test checklist are prepared, but customer release requires real user usability testing, target mobile spreadsheet checks, final proofing and correction of any issues found. Keep the existing B.R.S Job Search Toolkit Premium Edition unchanged; this companion is a separate add-on.

## 11. Next actions

1. Run the mobile compatibility checklist in Google Sheets and Excel for Android.
2. Ask a small number of job seekers to complete a realistic workflow and record friction points.
3. Correct any defects and re-run the QA matrix.
4. Only then decide whether to prepare final marketplace listing materials.


## 12. Mobile-layout refinement — v1.2

Created a separate layout-refined workbook:
`BRS_Job_Application_Readiness_Companion_v1_2_Mobile_Layout.xlsx`

Changes:
- Narrowed the column widths across the register sheets to reduce, but not eliminate, horizontal scrolling.
- Set a more phone-conscious 80% initial zoom.
- Kept header wrapping, frozen header rows and existing filters.
- Added a short mobile-use note to Start Here, recommending landscape entry and adjusting zoom for reading versus typing.
- Set print scaling to fit one page wide for more predictable print/PDF output.

Regression checks on a LibreOffice-recalculated copy:
- Six expected sheets remained present.
- All 152 formulas remained present.
- Dropdown validation counts remained unchanged: Answer Bank 3, Resume Versions 2, Evidence Map 3, Pre-submit Check 2.
- Blank checklist still recalculated to 0% complete and 14 outstanding checks.
- Mobile-use note was retained after recalculation.

**Result:** Pass for file-structure and formula regression checks. This does not constitute an Android device test or Google Sheets compatibility test. The v1.2 workbook is a layout refinement only; do not advertise mobile compatibility until actual app testing is complete.

## 13. Updated release decision

**HOLD — not yet customer-release approved.** Use v1.2 as the candidate for the next round of real-app testing. Retain v1.1 as the prior internal prototype. Do not overwrite or change the separate B.R.S Job Search Toolkit Premium Edition.
