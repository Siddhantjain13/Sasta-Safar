# ScholarSathi - Indian Scholarship Finder

> **"Your Education Deserves Every Opportunity."**

**ScholarSathi** is a modern, responsive, and accessible frontend web application tailored specifically for Indian school, college, and university students seeking Central Government, State Government, and Corporate CSR scholarships.

---

## 🌟 Key Features

1. **Homepage (`index.html`)**:
   - Hero section featuring: *"Your Education Deserves Every Opportunity."*
   - Interactive Quick Search bar (Keywords, State, Category).
   - Scholarship Categories (Undergraduate, Girls Schemes, SC/ST/OBC Welfare, Minority Grants).
   - Popular scholarships of 2026-27 with instant detail view.
   - 4-Step "How It Works" workflow guide.
   - Document Guide & common rejection advisory.
   - Latest government updates and application deadline ticker.
   - Genuine student success stories and testimonials.

2. **Scholarship Directory & Search (`scholarships.html`)**:
   - Real-time search by keyword, scheme name, or provider.
   - Multi-facet sidebar filters: State/Region, Category (General, OBC, SC, ST, EWS, Minority), Funding Agency (Central, State, Private/CSR), Education Stage, and Maximum Income Ceiling.
   - Sorting by upcoming deadline, highest amount, or alphabetical name.
   - Comprehensive Scholarship Cards: Name, State, Education Level, Category, Amount, Last Date with countdown urgency badge, Eligibility summary, Bookmark button, "View Details" modal, and "Official Apply" direct redirect.

3. **Student Eligibility Checker (`eligibility.html`)**:
   - Clean 3-step student eligibility wizard with validation and progress tracking:
     - **Step 1: Personal & Domicile Details** (Full Name, Gender, Domicile State, District, Domicile Status, PwD/Disability).
     - **Step 2: Academic Profile** (Current Class/Stage, Course/Stream, Previous Year Percentage).
     - **Step 3: Social & Economic Criteria** (Category, Annual Family Income with range slider).
   - Instant calculation algorithm evaluating criteria against 20+ authentic Indian scholarship schemes.
   - Generates ranked match percentage cards (e.g. 95% Match) detailing why the student qualifies.
   - Automatically saves data to student profile in `localStorage`.

4. **Document Guide & Checklist (`documents.html`)**:
   - Comprehensive guides for all mandatory Indian documents:
     - Income Certificate (*Aay Praman Patra*)
     - Caste & EWS Certificate (*Jati Praman Patra*)
     - Domicile / Residence Certificate (*Niwas Praman Patra*)
     - Aadhaar Card with active NPCI DBT Seeding
     - College Bonafide Certificate & Fee Receipts
     - Academic Marksheets & DigiLocker verification
     - Unique Disability ID (UDID) Card
   - Explains Purpose, Issuing Authority (Tehsildar, SDM, DM, Principal, CMO), Validity Norms, Step-by-Step Procedure, and Common Rejection Mistakes.
   - Interactive Personal Checklist with live readiness percentage meter ("70% Ready").
   - Direct directory of Official State e-District Portals (UP, Maharashtra, Bihar RTPS, Delhi, Rajasthan SSO, West Bengal, Karnataka, MP).

5. **Student Authentication (`login.html` & `register.html`)**:
   - Clean, professional authentication cards.
   - Real-time password strength meter.
   - **Quick Demo Fill buttons** on both pages for instant testing.
   - Clear architectural notice indicating frontend simulation mode with mock session management.

6. **Student Dashboard (`dashboard.html`)**:
   - Student Profile Overview with quick "Edit Criteria" modal.
   - 4 Top Metric Cards: Matched Schemes, Saved Schemes, Potential Aid Pool, and Active Applications.
   - Multi-tab navigation:
     - **Matching for You**: Tailored schemes matching the student's saved academic and income profile.
     - **Saved Scholarships**: Bookmarked items with one-click removal.
     - **Application Tracker**: Interactive timeline stepper (Submitted &rarr; Institute Verification &rarr; District Nodal Officer &rarr; Sanction Order &rarr; DBT Disbursed).
     - **Document Locker**: Synchronized document readiness checklist.

7. **Administrator Control Panel (`admin.html`)**:
   - Platform overview metrics (Total Schemes, Central, State, Private).
   - Complete **CRUD (Create, Read, Update, Delete)** operations for scholarships:
     - "Add New Scholarship" modal form with full validation.
     - "Edit Scholarship" action pre-filling existing scheme data.
     - "Delete Scholarship" with safety confirmation dialog.
     - "Restore 20 Seed Schemes" button to test modifications safely.
   - All CRUD modifications persist in `localStorage` and immediately update the entire website in real-time.

---

## 🛠️ Technology Stack

- **HTML5**: Semantic tags, accessible forms, WAI-ARIA modal attributes.
- **CSS3**: Custom design tokens, professional blue & white education theme, mobile-first responsive flexbox/grid, smooth animations.
- **Vanilla JavaScript (ES6+)**: Modular architecture, zero dependencies or frontend frameworks.
- **LocalStorage**: Browser-based state persistence for scholarships, bookmarks, profile data, and document checklists.
- **API Client Layer (`js/api-client.js`)**: Clean REST API abstraction layer ready for plug-and-play connection with a Node.js / Express backend.

---

## 📂 Project Folder Structure

```
ScholarSathi/
├── index.html              # Homepage with hero, categories, popular schemes & updates
├── scholarships.html        # Directory with multi-criteria search, filters, & cards
├── eligibility.html        # 3-step student eligibility wizard & matching engine
├── documents.html          # Document guide, readiness meter & e-District directory
├── login.html              # Student login with demo credentials fill
├── register.html           # Student registration with password strength meter
├── dashboard.html          # Student dashboard (profile, matches, bookmarks, tracker)
├── admin.html              # Admin portal with full CRUD (Add/Edit/Delete schemes)
├── README.md               # Project documentation & run guide
├── css/
│   ├── style.css           # Design tokens, CSS variables, typography, reset, grid
│   ├── components.css      # Header, navbar, cards, badges, modals, toasts, buttons
│   └── dashboard.css       # Student & Admin dashboard layouts, stats, tables
└── js/
    ├── data.js             # 20+ authentic Indian scholarship schemes & document data
    ├── storage.js          # Unified LocalStorage manager & state persistence
    ├── eligibility-engine.js # Reusable checkEligibility(student, scholarship) engine
    ├── api-client.js       # REST API service layer with mock fallback & endpoints schema
    ├── main.js             # Shared logic: sticky header, mobile drawer, toasts, modals
    ├── scholarships.js     # Search, filter, sort, card render, details & apply modals
    ├── eligibility.js      # Multi-step wizard, validation, matching scoring engine
    ├── documents.js        # Document cards, interactive checklist, readiness meter
    ├── auth.js             # Login/register controllers, demo quick-fill, mock session
    ├── dashboard.js        # Student dashboard stats, matched list, saved bookmarks
    └── admin.js            # Admin CRUD operations, modal manager, data table
```

---

## 🚀 How to Run ScholarSathi (Full-Stack)

ScholarSathi provides both a modern Vanilla JS frontend and a complete Node.js / Express / MongoDB REST API backend.

### 1. Start the Backend API Server
```bash
cd backend
npm install
npm run seed     # Seeds 20 authentic Indian scholarships, document guides, student & admin demo accounts
npm start        # Launches REST API server at http://localhost:5000
```
- API Health Check: `http://localhost:5000/api/health`
- Run Backend Tests: `npm test` (Runs 25 automated end-to-end integration tests)

### 2. Run the Frontend
Since `server.js` serves the frontend root directory as static assets, you can access the full website directly at:
```
http://localhost:5000
```
Alternatively, open `index.html` via **VS Code Live Server** (`http://127.0.0.1:5500`) or double-click `index.html` directly. The frontend [`js/api-client.js`](file:///c:/Users/VASSU/Desktop/SCHOLARSHIP%20KE%20LIYE/js/api-client.js) is already connected to `http://localhost:5000/api` with automatic fallback to local simulation if the backend is offline.

---

## 🔑 Pre-Seeded Demo Accounts

| Account | Email | Password | Role |
|---|---|---|---|
| **Demo Student** | `aman.verma@example.in` | `Scholar@2026` or `Student@123` | Student Dashboard, Matched Schemes, Saved Bookmarks, Document Checklist Tracker |
| **Demo Admin** | `admin@scholarsathi.in` | `Admin@2026` | Administrative Control Panel, Scheme Creation/Editing/Deletion, Application Status Manager |

---

## 📁 Full Project Directory Layout

```
SCHOLARSHIP KE LIYE/
├── backend/
│   ├── config/
│   │   └── db.js               # MongoDB connection + Zero-config in-memory fallback
│   ├── controllers/
│   │   ├── authController.js   # JWT login, register & /auth/me
│   │   ├── scholarshipController.js # Multi-criteria search, filters, eligibility API
│   │   ├── studentController.js # Profile, bookmarks, applications & document checklist
│   │   ├── adminController.js  # CRUD operations & administrative dashboard metrics
│   │   └── documentController.js # Document issuance guidelines API
│   ├── middleware/
│   │   ├── authMiddleware.js   # Bearer JWT token authentication
│   │   └── adminMiddleware.js  # Role-Based Access Control (Admin only)
│   ├── models/
│   │   ├── User.js             # User schema with pre-save bcrypt salted hashing
│   │   ├── Scholarship.js      # Full scholarship scheme schema with search indexing
│   │   ├── Document.js         # Mandatory/optional certificate guides
│   │   ├── SavedScholarship.js # Compound unique index (studentId, scholarshipId)
│   │   └── Application.js      # Student applications with per-document checklists
│   ├── routes/
│   │   ├── authRoutes.js       # /api/auth routes with rate limiting & validators
│   │   ├── scholarshipRoutes.js # /api/scholarships public listing & filter routes
│   │   ├── studentRoutes.js    # /api/student protected routes
│   │   ├── adminRoutes.js      # /api/admin RBAC protected routes
│   │   └── documentRoutes.js   # /api/documents public guides
│   ├── utils/
│   │   ├── eligibilityEngine.js # Core 8-criteria eligibility engine
│   │   ├── seed.js             # 20 schemes, demo accounts, documents seeder
│   │   ├── testBackend.js      # 25-case automated integration test runner
│   │   └── testUnit.js         # Pure unit tests for cryptography & eligibility
│   ├── .env.example            # Environment variables template
│   ├── .env                    # Active local environment settings
│   ├── package.json            # Backend dependencies & npm scripts
│   └── README.md               # Dedicated Backend API Reference
├── css/
│   └── style.css               # Professional blue-and-white theme design system
├── js/
│   ├── api-client.js           # REST API client using fetch() with JWT token handling
│   ├── auth.js                 # Login & Registration controllers with demo buttons
│   ├── dashboard.js            # Student profile, matched schemes, bookmarks, tracker
│   ├── admin.js                # Admin CRUD operations, modal manager, data table
│   ├── scholarships.js         # Search directory, multi-facet filters, sorting
│   ├── eligibility.js          # Multi-step eligibility checker wizard
│   ├── documents.js            # Document cards, interactive checklist, readiness meter
│   ├── data.js                 # Authentic seed data definitions
│   └── storage.js              # Resilient fallback state manager
├── index.html                  # Homepage with hero section
├── scholarships.html           # Scholarship search & directory
├── eligibility.html            # 3-step student eligibility checker
├── documents.html              # Document guide & readiness checklist
├── dashboard.html              # Student dashboard
├── admin.html                  # Admin control panel
├── login.html                  # Student & Admin sign in
├── register.html               # Student registration
└── README.md                   # Full-Stack Documentation
```
