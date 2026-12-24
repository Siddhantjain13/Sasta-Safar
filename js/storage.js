/**
 * ==========================================================================
 * ScholarSathi - Unified LocalStorage & State Management
 * Handles Client-side Data Persistence, Mock Sessions, & CRUD Operations
 * ==========================================================================
 */

const STORAGE_KEYS = {
  SCHOLARSHIPS: 'scholarsathi_scholarships',
  BOOKMARKS: 'scholarsathi_bookmarks',
  USER_PROFILE: 'scholarsathi_user_profile',
  AUTH_SESSION: 'scholarsathi_auth_session',
  DOC_CHECKLIST: 'scholarsathi_doc_checklist',
  APPLICATIONS: 'scholarsathi_applications'
};

// Default Mock Student Profile for quick demonstration
const DEFAULT_STUDENT_PROFILE = {
  id: "std-001",
  name: "Aman Verma",
  email: "aman.verma@example.in",
  phone: "+91 9876543210",
  state: "Uttar Pradesh",
  district: "Lucknow",
  classLevel: "Undergraduate (Professional - B.Tech/MBBS/BBA/Law)",
  course: "B.Tech Computer Science",
  percentage: 82.5,
  familyIncome: 220000, // ₹2.2 Lakh
  category: "OBC (Other Backward Classes)",
  gender: "Male",
  hasDisability: false,
  isDomicile: true,
  profileCompletion: 85
};

// Default Mock Applications for Student Dashboard with descriptive status messages
const DEFAULT_APPLICATIONS = [
  {
    id: "app-101",
    scholarshipId: "sch-001",
    scholarshipName: "Central Sector Scheme of Scholarship for College and University Students (PM-USP)",
    appliedDate: "10 Oct 2026",
    status: "Under Verification",
    statusStep: 2, // 1: Submitted, 2: Institute Verified, 3: District Officer Approved, 4: State Sanctioned, 5: DBT Disbursed
    applicationNo: "NSP-2026-981244",
    amount: "₹12,000 / year",
    statusMessage: "Application #NSP-2026-981244 has been received. Currently under verification by College/Institute Nodal Officer. Defect correction window open until 28 Nov 2026.",
    lastUpdated: "18 Nov 2026",
    portal: "National Scholarship Portal (NSP)"
  },
  {
    id: "app-102",
    scholarshipId: "sch-008",
    scholarshipName: "UP Post-Matric Scholarship & Fee Reimbursement (Dashmottar)",
    appliedDate: "28 Sep 2026",
    status: "District Officer Approved",
    statusStep: 3,
    applicationNo: "UP-2026-784310",
    amount: "₹50,000 / year",
    statusMessage: "Application #UP-2026-784310 successfully verified by District Social Welfare Officer, Lucknow. Forwarded to State Finance Treasury for Direct Benefit Transfer sanction order.",
    lastUpdated: "14 Nov 2026",
    portal: "UP Scholarship Portal"
  }
];

class StorageManager {
  constructor() {
    this.initStorage();
  }

  /**
   * Initializes localStorage with default seed data if absent
   */
  initStorage() {
    try {
      let seedList = [];
      if (typeof DEFAULT_SCHOLARSHIPS !== 'undefined') {
        seedList = DEFAULT_SCHOLARSHIPS;
      } else if (typeof require !== 'undefined') {
        try {
          seedList = require('./data.js').DEFAULT_SCHOLARSHIPS || [];
        } catch (e) {}
      }

      if (!localStorage.getItem(STORAGE_KEYS.SCHOLARSHIPS)) {
        localStorage.setItem(STORAGE_KEYS.SCHOLARSHIPS, JSON.stringify(seedList));
      }
      if (!localStorage.getItem(STORAGE_KEYS.BOOKMARKS)) {
        localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(["sch-001", "sch-006", "sch-008"]));
      }
      if (!localStorage.getItem(STORAGE_KEYS.USER_PROFILE)) {
        localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(DEFAULT_STUDENT_PROFILE));
      }
      if (!localStorage.getItem(STORAGE_KEYS.APPLICATIONS)) {
        localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(DEFAULT_APPLICATIONS));
      }
      if (!localStorage.getItem(STORAGE_KEYS.DOC_CHECKLIST)) {
        const initialChecklist = {
          "doc-income": true,
          "doc-caste": true,
          "doc-domicile": true,
          "doc-aadhaar-npci": true,
          "doc-bonafide": false,
          "doc-marksheets": true,
          "doc-pwd": false
        };
        localStorage.setItem(STORAGE_KEYS.DOC_CHECKLIST, JSON.stringify(initialChecklist));
      }
    } catch (e) {
      console.error("ScholarSathi Storage Initialization Error:", e);
    }
  }

  // --- SCHOLARSHIP CRUD OPERATIONS ---

  /**
   * Fetch all scholarships from storage
   * @returns {Array} List of scholarship objects
   */
  getScholarships() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SCHOLARSHIPS);
      return data ? JSON.parse(data) : DEFAULT_SCHOLARSHIPS;
    } catch (e) {
      console.error("Error reading scholarships from storage:", e);
      return DEFAULT_SCHOLARSHIPS;
    }
  }

  /**
   * Get single scholarship by ID
   * @param {string} id 
   * @returns {Object|null}
   */
  getScholarshipById(id) {
    const list = this.getScholarships();
    return list.find(s => s.id === id) || null;
  }

  /**
   * Create or update a scholarship
   * @param {Object} scholarshipData 
   * @returns {Object} Saved scholarship
   */
  saveScholarship(scholarshipData) {
    const list = this.getScholarships();
    const existingIndex = list.findIndex(s => s.id === scholarshipData.id);

    if (existingIndex >= 0) {
      // Update
      list[existingIndex] = { ...list[existingIndex], ...scholarshipData };
    } else {
      // Create new with auto-generated ID if missing
      const newScholarship = {
        ...scholarshipData,
        id: scholarshipData.id || `sch-${Date.now()}`
      };
      list.unshift(newScholarship);
    }

    localStorage.setItem(STORAGE_KEYS.SCHOLARSHIPS, JSON.stringify(list));
    return scholarshipData;
  }

  /**
   * Delete scholarship by ID
   * @param {string} id 
   * @returns {boolean}
   */
  deleteScholarship(id) {
    const list = this.getScholarships();
    const filtered = list.filter(s => s.id !== id);
    localStorage.setItem(STORAGE_KEYS.SCHOLARSHIPS, JSON.stringify(filtered));

    // Also remove from bookmarks if present
    this.removeBookmark(id);
    return true;
  }

  /**
   * Reset scholarships back to original seed data
   */
  resetScholarshipsToDefault() {
    localStorage.setItem(STORAGE_KEYS.SCHOLARSHIPS, JSON.stringify(DEFAULT_SCHOLARSHIPS));
    return DEFAULT_SCHOLARSHIPS;
  }

  // --- BOOKMARKS (SAVED SCHOLARSHIPS) MANAGEMENT ---

  /**
   * Get list of bookmarked scholarship IDs for the current student
   */
  getBookmarks() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.BOOKMARKS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  /**
   * Check if a scholarship is bookmarked
   */
  isBookmarked(id) {
    const bookmarks = this.getBookmarks();
    return bookmarks.includes(id);
  }

  /**
   * Toggle bookmark for scholarship
   * @returns {boolean} true if added, false if removed
   */
  toggleBookmark(id) {
    let bookmarks = this.getBookmarks();
    const index = bookmarks.indexOf(id);
    let isAdded = false;

    if (index >= 0) {
      bookmarks.splice(index, 1);
      isAdded = false;
    } else {
      bookmarks.push(id);
      isAdded = true;
    }

    localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(bookmarks));
    return isAdded;
  }

  /**
   * Remove a scholarship from bookmarks
   */
  removeBookmark(id) {
    let bookmarks = this.getBookmarks();
    bookmarks = bookmarks.filter(bId => bId !== id);
    localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(bookmarks));
  }

  // --- STUDENT PROFILE ---

  getStudentProfile() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
      return data ? JSON.parse(data) : DEFAULT_STUDENT_PROFILE;
    } catch (e) {
      return DEFAULT_STUDENT_PROFILE;
    }
  }

  saveStudentProfile(profileData) {
    const current = this.getStudentProfile();
    const updated = { ...current, ...profileData };
    localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(updated));
    return updated;
  }

  // --- MOCK AUTH SESSION ---

  getAuthUser() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.AUTH_SESSION);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      return null;
    }
  }

  setAuthUser(userData) {
    localStorage.setItem(STORAGE_KEYS.AUTH_SESSION, JSON.stringify(userData));
  }

  logoutUser() {
    localStorage.removeItem(STORAGE_KEYS.AUTH_SESSION);
  }

  // --- DOCUMENT CHECKLIST (PERSISTENT PER LOGGED-IN STUDENT) ---

  /**
   * Get the document checklist dictionary { [docIdOrName]: boolean }
   */
  getDocChecklist() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.DOC_CHECKLIST);
      return data ? JSON.parse(data) : {};
    } catch (e) {
      return {};
    }
  }

  /**
   * Save entire document checklist
   */
  saveDocChecklist(checklistObj) {
    localStorage.setItem(STORAGE_KEYS.DOC_CHECKLIST, JSON.stringify(checklistObj));
  }

  /**
   * Toggle document status (ready / pending)
   * @param {string} docIdOrName 
   * @returns {boolean} New state
   */
  toggleDocChecklistItem(docIdOrName) {
    const key = this.normalizeDocKey(docIdOrName);
    const checklist = this.getDocChecklist();
    checklist[key] = !checklist[key];
    this.saveDocChecklist(checklist);
    return checklist[key];
  }

  /**
   * Set specific document ready status
   */
  setDocChecklistItem(docIdOrName, isReady) {
    const key = this.normalizeDocKey(docIdOrName);
    const checklist = this.getDocChecklist();
    checklist[key] = Boolean(isReady);
    this.saveDocChecklist(checklist);
    return checklist[key];
  }

  /**
   * Normalizes document names/IDs so that checks in scholarship details
   * sync with master document guides and dashboard
   */
  normalizeDocKey(docStr) {
    if (!docStr) return 'doc-unknown';
    const s = docStr.toLowerCase();
    if (s.includes('income') || s.includes('aay')) return 'doc-income';
    if (s.includes('caste') || s.includes('jati') || s.includes('community')) return 'doc-caste';
    if (s.includes('domicile') || s.includes('niwas') || s.includes('resident')) return 'doc-domicile';
    if (s.includes('aadhaar') || s.includes('npci') || s.includes('dbt') || s.includes('bank')) return 'doc-aadhaar-npci';
    if (s.includes('bonafide') || s.includes('fee receipt') || s.includes('admission')) return 'doc-bonafide';
    if (s.includes('marksheet') || s.includes('passing') || s.includes('board') || s.includes('transcript')) return 'doc-marksheets';
    if (s.includes('disability') || s.includes('udid') || s.includes('pwd')) return 'doc-pwd';
    return docStr.trim();
  }

  /**
   * Check if a document is marked as ready
   */
  isDocReady(docStr) {
    const key = this.normalizeDocKey(docStr);
    const checklist = this.getDocChecklist();
    return Boolean(checklist[key] || checklist[docStr]);
  }

  /**
   * Resolves issuing authority and location where to obtain the document
   */
  resolveDocSource(docStr) {
    const key = this.normalizeDocKey(docStr);
    const sources = {
      'doc-income': {
        name: 'Income Certificate (Aay Praman Patra)',
        issuingAuthority: 'Tehsildar / Sub-Divisional Magistrate (SDM) / Revenue Officer',
        whereToObtain: 'Apply online on your State e-District portal (e.g. edistrict.up.gov.in, aaplesarkar.mahaonline.gov.in) or visit nearest CSC / Jan Seva Kendra.'
      },
      'doc-caste': {
        name: 'Caste / Category Certificate (Jati Praman Patra)',
        issuingAuthority: 'Sub-Divisional Officer (SDO) / Tehsildar / District Magistrate',
        whereToObtain: 'Apply online via State Revenue Portal with lineage records or visit Tehsil Revenue Office / CSC.'
      },
      'doc-domicile': {
        name: 'Domicile / Residence Certificate (Niwas Praman Patra)',
        issuingAuthority: 'Tehsildar / Executive Magistrate / SDO',
        whereToObtain: 'Apply on State e-District portal with 10+ years utility bills / land registry / schooling records.'
      },
      'doc-aadhaar-npci': {
        name: 'Aadhaar Card with Active NPCI DBT Seeding',
        issuingAuthority: 'UIDAI & Bank Branch',
        whereToObtain: 'Download e-Aadhaar from uidai.gov.in. For DBT seeding, submit the NPCI Mandate Form at your bank branch.'
      },
      'doc-bonafide': {
        name: 'College Bonafide Certificate & Fee Receipt',
        issuingAuthority: 'College Principal / Registrar / Dean',
        whereToObtain: 'Collect directly from your institution administrative office or student portal with official stamp and signature.'
      },
      'doc-marksheets': {
        name: 'Academic Marksheets & Passing Certificates',
        issuingAuthority: 'State Board / CBSE / University Examination Cell',
        whereToObtain: 'Original from institution or download digitally signed certificates from DigiLocker.'
      },
      'doc-pwd': {
        name: 'Disability Certificate (UDID Card)',
        issuingAuthority: 'Chief Medical Officer (CMO) / District Medical Board',
        whereToObtain: 'Register online at swavlambancard.gov.in and undergo assessment at the district civil hospital.'
      }
    };

    return sources[key] || {
      name: docStr,
      issuingAuthority: 'Competent Issuing Authority / Institution Head',
      whereToObtain: 'Obtain from your school, college, or designated government administrative desk.'
    };
  }

  // --- STUDENT APPLICATIONS ---

  getApplications() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.APPLICATIONS);
      return data ? JSON.parse(data) : DEFAULT_APPLICATIONS;
    } catch (e) {
      return DEFAULT_APPLICATIONS;
    }
  }
}

// Global instance for use across pages
const storage = new StorageManager();

// Export for Node.js environments / automated testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    StorageManager,
    storage,
    STORAGE_KEYS,
    DEFAULT_STUDENT_PROFILE,
    DEFAULT_APPLICATIONS
  };
}
