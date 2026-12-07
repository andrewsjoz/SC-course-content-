# Faculty Curriculum Management System — Andrews Jose (VJCET)

A self-contained, static Faculty Curriculum Management System built with HTML5, CSS3
and vanilla JavaScript. No build tools, no frameworks, no backend — it runs on any
static web server.

> **Several details were marked "To be confirmed" in the original brief** (subject
> codes, curriculum scheme, exact branch/semester per subject, module names, contact
> number). Placeholder values were used so the site runs today — see
> **"Customizing faculty details"** below to fill them in.

---

## 1. Project Overview

This site gives students a single place to find:
- Andrews Jose's faculty profile, qualifications and research interests.
- Subjects taught, organized by **Academic Year → Branch → Semester → Subject → Module**.
- Lecture notes, assignments, lab manuals, question papers and other learning materials.
- An archive of subjects taught in previous academic years.

All academic content lives in plain JSON files and files on disk — no database, no CMS.

## 2. Technology Stack

- HTML5, CSS3, vanilla JavaScript (ES6+)
- Local JSON files for configuration and academic content
- No React/Vue/Angular, no Bootstrap/Tailwind, no Node/npm, no backend, no database

## 3. Project Directory Structure

```
faculty-curriculum-management/
│
├── index.html              Home page
├── subjects.html            Subject catalog with filters + search
├── subject.html              Subject detail page (loaded via ?id=...)
├── archive.html              Academic archive (previous years)
├── profile.html               Faculty profile page
├── README.md
│
├── css/
│   └── style.css              All styling (light + dark mode)
│
├── js/
│   ├── config.js                Faculty & institution details — EDIT THIS FIRST
│   └── app.js                    Shared app logic (nav, data loading, previews)
│
├── assets/
│   ├── faculty-photo.jpg          Placeholder — replace with a real photo
│   └── college-logo.png            Placeholder — replace with the real logo
│
└── materials/
    ├── academic-index.json          Master list of every subject (edit when adding subjects)
    │
    └── 2026-2027/
        └── CSE/
            └── S5/
                ├── database-management-systems/
                │   ├── subject.json
                │   ├── materials.json
                │   ├── syllabus/
                │   ├── modules/module-01 … module-05/
                │   ├── assignments/
                │   ├── lab-materials/
                │   ├── sample-programs/
                │   ├── question-papers/internal-examinations/
                │   ├── question-papers/previous-university-papers/
                │   ├── references/
                │   └── additional-resources/
                ├── artificial-intelligence/   (same structure)
                └── machine-learning/           (same structure)
```

> Subject folders for AI/ML/DBMS were placed under `2026-2027/CSE/S5` as a working
> default since the brief listed year/branch/semester as "To be confirmed" for each.
> Move the folders (and update `academic-index.json` + each `subject.json`) once the
> real year/branch/semester for each subject is confirmed.

## 4. Running the Application Locally

**Important:** JSON files are loaded with `fetch()`, which most browsers block when
you open an HTML file directly (`file://...`). You must serve the folder over HTTP.

Easiest option — VS Code:
1. Install the **Live Server** extension.
2. Right-click `index.html` → **Open with Live Server**.

Or from a terminal (Python 3 installed):
```bash
cd faculty-curriculum-management
python3 -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

## 5. Customizing Faculty Details

Open `js/config.js` and edit the `SITE_CONFIG` object:
- `faculty.name`, `designation`, `department`, `email`, `contactNumber`
- `faculty.about`, `education`, `teachingExperience`
- `faculty.expertise`, `researchInterests`, `publications`, `achievements`
- `faculty.links.linkedin`, `links.googleScholar`
- `college.name`, `shortName`, `website`, `logo`
- `websiteTitle`, `welcomeMessage`, `currentAcademicYear`, `theme` colors

Leave an array empty (`[]`) or a string blank (`""`) to hide that section automatically.

## 6. Replacing the Profile Photo and College Logo

1. Replace `assets/faculty-photo.jpg` with a real photo (same filename, or update
   `faculty.photo` in `config.js`).
2. Replace `assets/college-logo.png` with the real VJCET logo (same filename, or
   update `college.logo` in `config.js`).

## 7. Adding a New Academic Year

1. Create a folder: `materials/<new-year>/`.
2. Inside it, create branch and semester folders as needed (see structure above).
3. Add subject folders under the appropriate semester (step 9 below).
4. Register each new subject in `materials/academic-index.json`.

The Academic Archive page automatically treats any year earlier than
`currentAcademicYear` (set in `config.js`) as archived — no code changes needed.

## 8. Adding a New Branch or Semester

Just create the folder: `materials/<year>/<BRANCH>/<SEMESTER>/`. Filters on the
Subjects and Archive pages are generated dynamically from whatever appears in
`academic-index.json` — no HTML/JS changes required.

## 9. Adding a New Subject

1. Create a folder under the right year/branch/semester, e.g.:
   `materials/2026-2027/CSE/S6/computer-networks/`
2. Inside it create: `subject.json`, `materials.json`, and the standard
   subfolders (`syllabus/`, `modules/module-01/` … , `assignments/`,
   `lab-materials/`, `sample-programs/`, `question-papers/internal-examinations/`,
   `question-papers/previous-university-papers/`, `references/`,
   `additional-resources/`).
3. Fill in `subject.json` (see format below).
4. Add an entry for it in `materials/academic-index.json` with a **unique `id`**
   (even if the same subject name is taught in multiple branches/years — give each
   offering its own id, e.g. `2026-2027-cse-s6-cn`).

### `subject.json` format
```json
{
  "subjectName": "Computer Networks",
  "subjectCode": "CS301",
  "academicYear": "2026-2027",
  "branch": "CSE",
  "semester": "S6",
  "scheme": "2024",
  "description": "One or two sentences about the subject.",
  "modules": [
    { "id": "module-01", "name": "Introduction to Networking" },
    { "id": "module-02", "name": "The Data Link Layer" }
  ]
}
```

## 10. Adding a New Module

1. Create `modules/module-0N/` inside the subject folder.
2. Add `{ "id": "module-0N", "name": "Module Name" }` to the `modules` array in
   that subject's `subject.json`.
3. Add material entries pointing at files inside `modules/module-0N/` in
   `materials.json` (see next section).

## 11. Adding Learning Materials

1. Put the file inside the correct folder, e.g.
   `modules/module-02/relational-model.pdf`, or `assignments/assignment-02.pdf`.
2. Add an entry to that subject's `materials.json`:
```json
{
  "title": "Relational Model Notes",
  "category": "modules",
  "module": "module-02",
  "type": "Lecture Notes",
  "file": "modules/module-02/relational-model.pdf",
  "description": "Covers relations, keys and integrity constraints."
}
```
`category` must be one of: `syllabus`, `modules`, `assignments`, `lab-materials`,
`sample-programs`, `question-papers`, `references`, `additional-resources`.
For `category: "modules"` you must also set `module` to the matching module id.

`file` paths are **relative to the subject's own folder** — never use `../` or a
full URL; the app rejects unsafe paths.

3. Refresh the page in your browser (no build step needed).

## 12. Updating `academic-index.json`

This file is the master list of every subject offering. Each entry:
```json
{
  "id": "2026-2027-cse-s6-cn",
  "academicYear": "2026-2027",
  "branch": "CSE",
  "semester": "S6",
  "subjectName": "Computer Networks",
  "subjectCode": "CS301",
  "path": "materials/2026-2027/CSE/S6/computer-networks/"
}
```
The `id` must be unique across the whole file. The `path` must end with a `/` and
point to the folder containing that subject's `subject.json` and `materials.json`.

## 13. Removing or Renaming Materials

- **Remove:** delete the file from its folder and delete its entry from `materials.json`.
- **Rename:** rename the file on disk and update the `file` path in `materials.json`
  to match exactly.

## 14. Troubleshooting

| Problem | Likely Cause | Fix |
|---|---|---|
| Pages load but no subjects appear | Site opened via `file://` instead of HTTP | Use Live Server or `python3 -m http.server` |
| "Could not load academic data" | `academic-index.json` has invalid JSON | Validate with a JSON linter; check for trailing commas |
| A subject page shows "Subject not found" | The `id` in the URL doesn't match any entry in `academic-index.json` | Check spelling/case of the `id` |
| A material won't preview or download | `file` path in `materials.json` doesn't match the actual filename/folder | Confirm exact spelling, extension and folder path |
| New material doesn't show up | Forgot to add/update its entry in `materials.json`, or browser cached the old file | Add the entry; hard-refresh (Ctrl/Cmd+Shift+R) |
| Filters show stale options after changing year | (Shouldn't happen) | Hard-refresh the page |

## 15. Notes on Placeholder Content

- `assets/faculty-photo.jpg` and `assets/college-logo.png` are generated placeholders —
  replace them with real files before publishing.
- Sample materials inside each subject's `modules/`, `assignments/` and
  `sample-programs/` folders are clearly marked **"demonstration material"** in their
  content and are not official VJCET syllabus content. Replace or remove them once
  real materials are available.
- Subject codes, curriculum scheme, and exact branch/semester for each subject are
  marked "To be confirmed" — update `subject.json` and `academic-index.json` once
  confirmed.
