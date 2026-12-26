# B.R.S Job Application Readiness Companion v1 — Build & QA Report

**Status:** Prototype build complete; internal structural and formula checks passed. Not yet approved for customer release.  
**Workbook:** `BRS_Job_Application_Readiness_Companion_v1.xlsx`  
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

A fresh inspection of the generated workbook confirmed:

- Six expected worksheets are present.
- 152 formulas: 100 Answer Bank IDs, 50 Resume Version IDs, and 2 checklist summary formulas.
- Dropdown validation counts: Answer Bank (3), Resume Versions (2), Evidence Map (3), Pre-submit Check (2).
- Main data sheets have configured filter ranges and frozen panes.
- No VBA macros are present; the workbook has no macro dependency.

**Result: Pass for the structural checks performed.**

## 4. Formula and recalculation tests

The workbook was recalculated using LibreOffice as an independent formula-engine check.

| Test | Expected | Observed | Result |
|---|---:|---:|---|
| Blank checklist completion | 0% | 0% | Pass |
| Blank checklist outstanding checks | 14 | 14 | Pass |
| Checklist with 5 of 14 checks completed | 35.7% | 35.7% | Pass |
| Outstanding checks after 5 completions | 9 | 9 | Pass |

The source workbook was not modified during recalculation; test copies were used.

## 5. Privacy and truthful-use checks

- The workbook guidance warns users not to store passwords, bank details, government identity numbers, or sensitive documents.
- Answer examples should be adapted to the applicant's real experience; users should not invent qualifications or achievements.
- Evidence mapping connects a requirement to genuine coursework, projects, volunteering, training, or work evidence.
- The checklist is a manual quality aid, not an ATS or hiring-outcome guarantee.

## 6. Known limitations and open release gates

The following have **not** been verified and must not be advertised as supported:

1. Direct use in Excel for Android on different phone sizes and app versions.
2. Google Sheets import, edit and export fidelity.
3. Compatibility with other Android spreadsheet applications.
4. Accessibility and usability testing with real first-time job seekers.
5. Cross-version formula and dropdown behavior in all target spreadsheet apps.
6. Final customer quick-start guide, preview images and marketplace listing.

This is internal prototype QA, not external user acceptance testing or certification.

## 7. Release decision

**HOLD — do not publish as a paid customer-ready product yet.**

The prototype passed the structural and basic formula tests available in this environment. Before release, conduct a small usability test with real job seekers, verify the workbook in target mobile spreadsheet apps, review all instructions and examples, and fix any issues found. Keep the existing B.R.S Job Search Toolkit Premium Edition unchanged; this companion is a separate add-on.

## 8. Next actions

1. Review sheet instructions and simplify confusing wording.
2. Test import, dropdowns, formulas, filters and editing in Google Sheets and Excel for Android.
3. Create a customer-facing quick-start guide and final preview images after layout stabilizes.
4. Re-run the QA matrix after workbook changes and update this report with dated results.
