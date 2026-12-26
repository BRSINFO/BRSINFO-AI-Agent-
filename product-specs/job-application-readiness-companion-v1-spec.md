# B.R.S Job Application Readiness Companion — Product Specification v1.0

## Product purpose
A companion workbook for the existing B.R.S Job Search Toolkit Premium Edition. It helps job seekers prepare truthful reusable application answers, track resume versions, map job requirements to real evidence, and complete a pre-submit quality check. It does not apply for jobs or automate browser forms.

## Target users
- Fresh graduates and first-time job applicants.
- Job seekers applying to multiple roles who need to reuse accurate facts without copying stale answers.
- Applicants who tailor resumes for different job descriptions.

## Product principles
1. Quality and factual accuracy before feature count.
2. No fabricated experience, qualifications, achievements or metrics.
3. Keep personal data optional; never request passwords, bank details, government ID numbers or sensitive documents.
4. Mobile-friendly layouts: short columns, filters, frozen headers, clear input areas, no macros.
5. Use fictional sample records only; clearly label all examples.
6. Do not promise ATS scores, compatibility guarantees, interviews or employment outcomes.
7. Excel-first; Google Sheets compatibility must be tested separately before making claims.

## Workbook structure
### 1. Start Here
- Purpose, quick-start steps, color/key legend, safe-use guidance and limitations.
- Workflow: prepare profile facts → record resume versions → map job requirements → draft/review answers → complete checklist.
- Explicit reminder to verify every fact and remove sample data before real use.

### 2. Answer Bank
Suggested columns: Answer ID; Question Category; Common Application Question; Draft Answer; Evidence / Source of Fact; Personalisation Needed?; Last Reviewed; Ready to Reuse?; Notes.
- Include starter prompts, not invented user answers.
- Categories: motivation, strengths, weakness/learning, teamwork, conflict, problem solving, availability, salary expectations, notice period, work authorisation where relevant.
- Reuse is conditional: prompt users to adapt to each role and verify current facts.

### 3. Resume Versions
Suggested columns: Version ID; Resume File Name; Target Role/Family; Date Updated; Key Changes; Evidence Checked?; Used for Application ID; Status; Notes.
- Store filenames/references only, not embedded resumes or sensitive documents.
- No ATS score claims.

### 4. Requirement-to-Evidence Map
Suggested columns: Job/Role; Requirement from Job Description; Priority; Real Evidence (project/coursework/internship/work/volunteering); Resume Section; Gap / Learning Action; Verified?; Notes.
- Every requirement must map to actual evidence or be marked as a gap.
- Do not encourage keyword stuffing or invented skills.

### 5. Pre-submit Checklist
Suggested columns: Check ID; Check Item; Applies?; Completed?; Evidence / Notes.
Checklist items: employer and role verified; job link/source recorded; job still open; name/contact details correct; dates consistent; resume version selected; resume facts accurate; required attachments included; cover letter addressed correctly; salary/notice-period answers consistent; screening answers truthful; declarations reviewed; file names professional; final preview completed.
- Checklist is manual; no employer or vacancy verification is performed by the workbook.

### 6. Fresher Guide
- How to use projects, coursework, internships, volunteering, competitions and transferable skills truthfully.
- STAR method prompt structure.
- Fictional examples visibly labelled as examples.
- Never present example content as the user's own experience.

## Formula and interaction requirements
- Dropdowns for categories, Yes/No, status, priority and completion states.
- Stable unique IDs for answer and resume records where feasible without macros.
- Completion percentage and outstanding-check count on the checklist.
- Highlight blank required fields and overdue review dates where possible.
- Formula cells protected where appropriate; intended input cells editable.
- No macros, external API calls, auto-submission or automated messaging.

## QA test plan
### Functional tests
1. Blank workbook opens with zero/blank summaries and no formula errors.
2. Add 5 answer records; IDs and filters remain consistent.
3. Add 3 resume versions and reference each from a different application preparation record.
4. Map 8 job requirements to evidence; identify at least 2 gaps without inventing evidence.
5. Mark checklist items complete/incomplete; completion percentage and outstanding count update correctly.
6. Set an answer Last Reviewed date; stale review warning behaves as documented.
7. Test blank optional rows and partially completed rows.
8. Test dropdowns with every permitted value and reject/avoid invalid values where Excel validation allows.
9. Test sorting/filtering without breaking formulas or data validation.
10. Test fictional sample data removal and clean-start state.

### Edge cases
- Long answers and long file names.
- Apostrophes, ampersands and non-English names.
- Blank dates, future dates and invalid date text.
- Duplicate filenames and reused resume versions.
- A requirement with no evidence; it must remain a gap.
- A checklist item marked not applicable.
- More rows than initial examples.

### Compatibility and presentation
- Recalculate using a spreadsheet engine and inspect for formula errors.
- Test desktop Excel; test Google Sheets import separately.
- Test Android spreadsheet view for horizontal scrolling, dropdown access, readable column widths and frozen headers.
- Confirm print/PDF pages are legible.
- Check all examples are fictional and labelled.
- Verify no formula cells are unintentionally editable and no input cells are locked.

## Release acceptance criteria
- No formula errors in blank or populated test cases.
- All formulas and dropdowns behave as described.
- At least 10 functional/edge test cases pass.
- All example content is fictional and clearly marked.
- No sensitive data requested by default.
- User guide accurately describes capabilities and limitations.
- Do not claim mobile/Google Sheets compatibility until tested on those clients.

## Product positioning
Suggested description: “A practical job application preparation companion to organise reusable answers, resume versions, job requirements and final application checks.”
Not an auto-apply tool, ATS checker, job verification service or employment guarantee.