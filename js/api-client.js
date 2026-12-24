/**
 * ==========================================================================
 * ScholarSathi - REST API Client & Backend Integration Layer
 * Connects frontend directly to Node.js / Express / MongoDB REST APIs
 * Includes graceful offline / mock fallback so UI never breaks
 * ==========================================================================
 */

const API_CONFIG = {
  // Set to false to use the live Node.js REST API
  USE_MOCK_API: false,
  BASE_URL: 'http://localhost:5000/api',
  TIMEOUT_MS: 6000
};

class ScholarSathiApiClient {
  constructor(config = API_CONFIG) {
    this.config = config;
    this.tokenKey = 'scholarsathi_jwt_token';
  }

  /**
   * Get stored JWT auth token
   */
  getToken() {
    return localStorage.getItem(this.tokenKey) || '';
  }

  /**
   * Save JWT auth token
   */
  setToken(token) {
    if (token) {
      localStorage.setItem(this.tokenKey, token);
    } else {
      localStorage.removeItem(this.tokenKey);
    }
  }

  /**
   * Clear JWT auth token and logout
   */
  clearToken() {
    localStorage.removeItem(this.tokenKey);
  }

  /**
   * Standard headers for authenticated requests
   */
  getHeaders(customHeaders = {}) {
    const headers = {
      'Content-Type': 'application/json',
      ...customHeaders
    };
    const token = this.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  }

  /**
   * Helper to normalize a backend scholarship object so existing UI properties work
   */
  normalizeScholarship(s) {
    if (!s) return null;
    return {
      ...s,
      id: s._id ? s._id.toString() : (s.id || ''),
      name: s.scholarshipName || s.name || 'Scholarship Scheme',
      provider: s.provider || '',
      type: s.scholarshipType || s.type || 'Central Government',
      state: s.state || 'All India (National)',
      amount: s.scholarshipAmount || s.amount || '₹20,000 / year',
      amountValue: s.amountValue || (s.scholarshipAmount ? parseInt(s.scholarshipAmount.replace(/[^0-9]/g, ''), 10) : 20000),
      lastDate: s.lastDate ? new Date(s.lastDate).toISOString().split('T')[0] : '',
      lastDateFormatted: s.lastDate ? new Date(s.lastDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '',
      incomeLimit: s.maximumFamilyIncome !== undefined ? s.maximumFamilyIncome : (s.incomeLimit || 450000),
      incomeLimitText: s.incomeLimitText || (s.maximumFamilyIncome ? `Below ₹${(s.maximumFamilyIncome / 100000).toFixed(1)} Lakh` : 'Below ₹4.5 Lakh'),
      minPercentage: s.minimumPercentage !== undefined ? s.minimumPercentage : (s.minPercentage || 60),
      category: Array.isArray(s.categories) && s.categories.length ? s.categories[0] : (s.category || 'All Categories'),
      educationLevel: Array.isArray(s.educationLevels) && s.educationLevels.length ? s.educationLevels[0] : (s.educationLevel || 'Undergraduate'),
      educationLevelShort: (s.eligibleClasses && s.eligibleClasses[0]) || s.educationLevelShort || 'Undergraduate',
      description: s.description || `${s.provider} scholarship program for eligible students.`,
      eligibilityCriteria: s.eligibilityRules || s.eligibilityCriteria || [],
      requiredDocuments: s.requiredDocuments || ['Aadhaar Card', 'Income Certificate', 'Marksheet'],
      officialUrl: s.officialApplyUrl || s.officialUrl || 'https://scholarships.gov.in'
    };
  }

  /**
   * Internal HTTP fetch wrapper with timeout and fallback
   */
  async _fetch(endpoint, options = {}) {
    const url = `${this.config.BASE_URL}${endpoint}`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.config.TIMEOUT_MS);

    try {
      const response = await fetch(url, {
        ...options,
        headers: this.getHeaders(options.headers || {}),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        // If unauthenticated, clear expired token
        if (response.status === 401 && endpoint !== '/auth/login') {
          this.clearToken();
        }
        return {
          success: false,
          status: response.status,
          message: data.message || `Server request failed with status ${response.status}`,
          error: data.error
        };
      }

      return data;
    } catch (err) {
      clearTimeout(timeoutId);
      console.warn(`[ApiClient] Live API request to ${endpoint} failed (${err.message}). Using local fallback.`);
      return null; // Signals to caller to invoke mock/local fallback
    }
  }

  // ==========================================================================
  // AUTHENTICATION APIs
  // ==========================================================================

  /**
   * User Login: POST /api/auth/login
   */
  async login(emailOrPhone, password) {
    if (!this.config.USE_MOCK_API) {
      const result = await this._fetch('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: emailOrPhone, password })
      });

      if (result) {
        if (result.success && result.token) {
          this.setToken(result.token);
          if (typeof storage !== 'undefined') {
            storage.setAuthUser({
              ...result.user,
              token: result.token
            });
            storage.saveStudentProfile(result.user);
          }
        }
        return result;
      }
    }

    // Fallback: LocalStorage simulation
    if (typeof storage !== 'undefined') {
      const mockUser = {
        id: "usr-" + Date.now(),
        name: emailOrPhone.includes('@') ? emailOrPhone.split('@')[0] : "Student User",
        email: emailOrPhone,
        role: emailOrPhone.includes('admin') ? 'admin' : 'student',
        token: "mock-jwt-token-" + Math.random().toString(36).substring(2)
      };
      this.setToken(mockUser.token);
      storage.setAuthUser(mockUser);
      return { success: true, message: "Login successful (Demo Mode).", user: mockUser };
    }

    return { success: false, message: "Could not log in." };
  }

  /**
   * User Registration: POST /api/auth/register
   */
  async register(registrationData) {
    if (!this.config.USE_MOCK_API) {
      const result = await this._fetch('/auth/register', {
        method: 'POST',
        body: JSON.stringify(registrationData)
      });

      if (result) {
        if (result.success && result.token) {
          this.setToken(result.token);
          if (typeof storage !== 'undefined') {
            storage.setAuthUser({
              ...result.user,
              token: result.token
            });
            storage.saveStudentProfile(result.user);
          }
        }
        return result;
      }
    }

    // Fallback: LocalStorage simulation
    if (typeof storage !== 'undefined') {
      const mockUser = {
        id: "usr-" + Date.now(),
        name: registrationData.name,
        email: registrationData.email,
        phone: registrationData.phone,
        state: registrationData.state,
        course: registrationData.course,
        role: "student",
        token: "mock-jwt-token-" + Math.random().toString(36).substring(2)
      };
      this.setToken(mockUser.token);
      storage.setAuthUser(mockUser);
      storage.saveStudentProfile(mockUser);
      return { success: true, message: "Registration successful (Demo Mode).", user: mockUser };
    }

    return { success: false, message: "Could not register." };
  }

  /**
   * Get Current Authenticated User: GET /api/auth/me
   */
  async getMe() {
    if (!this.config.USE_MOCK_API) {
      const result = await this._fetch('/auth/me');
      if (result && result.success) {
        return result.data;
      }
    }
    return typeof storage !== 'undefined' ? storage.getAuthUser() : null;
  }

  // ==========================================================================
  // SCHOLARSHIPS APIs
  // ==========================================================================

  /**
   * Get Scholarships: GET /api/scholarships
   */
  async getScholarships(queryParams = {}) {
    if (!this.config.USE_MOCK_API) {
      const urlParams = new URLSearchParams();
      if (queryParams.search) urlParams.append('search', queryParams.search);
      if (queryParams.state && queryParams.state !== 'All India (National)') urlParams.append('state', queryParams.state);
      if (queryParams.category && queryParams.category !== 'all') urlParams.append('category', queryParams.category);
      if (queryParams.education) urlParams.append('education', queryParams.education);
      if (queryParams.income) urlParams.append('income', queryParams.income);
      if (queryParams.type) urlParams.append('type', queryParams.type);
      if (queryParams.sortBy) urlParams.append('sortBy', queryParams.sortBy);

      const qs = urlParams.toString() ? `?${urlParams.toString()}` : '';
      const result = await this._fetch(`/scholarships${qs}`);

      if (result && result.success && Array.isArray(result.data)) {
        const normalizedList = result.data.map(s => this.normalizeScholarship(s));
        return {
          success: true,
          count: normalizedList.length,
          total: result.total || normalizedList.length,
          data: normalizedList
        };
      }
    }

    // Fallback: LocalStorage simulation
    if (typeof storage !== 'undefined') {
      let list = storage.getScholarships();
      if (queryParams.search) {
        const q = queryParams.search.toLowerCase().trim();
        list = list.filter(item =>
          (item.name && item.name.toLowerCase().includes(q)) ||
          (item.provider && item.provider.toLowerCase().includes(q)) ||
          (item.description && item.description.toLowerCase().includes(q)) ||
          (item.state && item.state.toLowerCase().includes(q))
        );
      }
      return { success: true, count: list.length, data: list };
    }

    return { success: false, count: 0, data: [] };
  }

  /**
   * Get Scholarship By ID: GET /api/scholarships/:id
   */
  async getScholarshipById(id) {
    if (!this.config.USE_MOCK_API && id) {
      const result = await this._fetch(`/scholarships/${id}`);
      if (result && result.success && result.data) {
        return { success: true, data: this.normalizeScholarship(result.data) };
      }
    }

    if (typeof storage !== 'undefined') {
      const sch = storage.getScholarshipById(id);
      if (sch) return { success: true, data: sch };
    }

    return { success: false, message: 'Scholarship not found' };
  }

  /**
   * Check Student Eligibility: POST /api/scholarships/check-eligibility
   */
  async checkEligibilityApi(student, scholarshipId = null) {
    if (!this.config.USE_MOCK_API) {
      const payload = { student };
      if (scholarshipId) payload.scholarshipId = scholarshipId;

      const result = await this._fetch('/scholarships/check-eligibility', {
        method: 'POST',
        body: JSON.stringify(payload)
      });

      if (result && result.success) {
        return result;
      }
    }

    // Fallback to client-side eligibility engine
    if (typeof checkEligibility === 'function' && scholarshipId && typeof storage !== 'undefined') {
      const sch = storage.getScholarshipById(scholarshipId);
      if (sch) {
        const evaluation = checkEligibility(student, sch);
        return { success: true, evaluation };
      }
    }

    return { success: false, message: 'Eligibility service unavailable' };
  }

  // ==========================================================================
  // STUDENT WORKFLOW APIs (PROFILE, SAVED, APPLICATIONS)
  // ==========================================================================

  /**
   * Get Student Profile: GET /api/student/profile
   */
  async getStudentProfile() {
    if (!this.config.USE_MOCK_API && this.getToken()) {
      const result = await this._fetch('/student/profile');
      if (result && result.success && result.data) {
        return result.data;
      }
    }
    return typeof storage !== 'undefined' ? storage.getStudentProfile() : null;
  }

  /**
   * Update Student Profile: PUT /api/student/profile
   */
  async updateStudentProfile(profileData) {
    if (!this.config.USE_MOCK_API && this.getToken()) {
      const result = await this._fetch('/student/profile', {
        method: 'PUT',
        body: JSON.stringify(profileData)
      });
      if (result && result.success) {
        if (typeof storage !== 'undefined') {
          storage.saveStudentProfile(result.data);
        }
        return result;
      }
    }

    if (typeof storage !== 'undefined') {
      const saved = storage.saveStudentProfile(profileData);
      return { success: true, message: 'Profile updated successfully (Local).', data: saved };
    }

    return { success: false, message: 'Could not update profile' };
  }

  /**
   * Get Saved Scholarships: GET /api/student/saved
   */
  async getSavedScholarships() {
    if (!this.config.USE_MOCK_API && this.getToken()) {
      const result = await this._fetch('/student/saved');
      if (result && result.success && Array.isArray(result.data)) {
        return result.data.map(item => this.normalizeScholarship(item.scholarship || item));
      }
    }

    if (typeof storage !== 'undefined') {
      const ids = storage.getBookmarks();
      const all = storage.getScholarships();
      return all.filter(s => ids.includes(s.id));
    }

    return [];
  }

  /**
   * Save a Scholarship: POST /api/student/saved
   */
  async saveScholarship(scholarshipId) {
    if (!this.config.USE_MOCK_API && this.getToken()) {
      const result = await this._fetch('/student/saved', {
        method: 'POST',
        body: JSON.stringify({ scholarshipId })
      });
      if (result && result.success) {
        if (typeof storage !== 'undefined') storage.addBookmark(scholarshipId);
        return result;
      }
    }

    if (typeof storage !== 'undefined') {
      storage.addBookmark(scholarshipId);
      return { success: true, message: 'Scholarship bookmarked (Local).' };
    }

    return { success: false, message: 'Could not save scholarship' };
  }

  /**
   * Remove a Saved Scholarship: DELETE /api/student/saved/:id
   */
  async removeSavedScholarship(scholarshipId) {
    if (!this.config.USE_MOCK_API && this.getToken()) {
      const result = await this._fetch(`/student/saved/${scholarshipId}`, {
        method: 'DELETE'
      });
      if (result && result.success) {
        if (typeof storage !== 'undefined') storage.removeBookmark(scholarshipId);
        return result;
      }
    }

    if (typeof storage !== 'undefined') {
      storage.removeBookmark(scholarshipId);
      return { success: true, message: 'Bookmark removed.' };
    }

    return { success: false, message: 'Could not remove saved scholarship' };
  }

  /**
   * Get Student Applications: GET /api/student/applications
   */
  async getApplications() {
    if (!this.config.USE_MOCK_API && this.getToken()) {
      const result = await this._fetch('/student/applications');
      if (result && result.success) {
        return result.data;
      }
    }

    return typeof storage !== 'undefined' ? storage.getApplications() : [];
  }

  /**
   * Create Application: POST /api/student/applications
   */
  async createApplication(scholarshipId) {
    if (!this.config.USE_MOCK_API && this.getToken()) {
      const result = await this._fetch('/student/applications', {
        method: 'POST',
        body: JSON.stringify({ scholarshipId })
      });
      if (result && result.success) {
        return result;
      }
    }

    if (typeof storage !== 'undefined') {
      const sch = storage.getScholarshipById(scholarshipId);
      const app = storage.addApplication({
        scholarshipId,
        scholarshipName: sch ? sch.name : 'Scholarship Scheme',
        status: 'Submitted',
        applicationNo: `SCH-${Date.now().toString().slice(-6)}`
      });
      return { success: true, message: 'Application submitted (Local).', data: app };
    }

    return { success: false, message: 'Could not submit application' };
  }

  /**
   * Update Application Document Checklist: PUT /api/student/applications/:id/checklist
   */
  async updateApplicationChecklist(appId, documentName, isCompleted) {
    if (!this.config.USE_MOCK_API && this.getToken()) {
      const result = await this._fetch(`/student/applications/${appId}/checklist`, {
        method: 'PUT',
        body: JSON.stringify({ documentName, isCompleted })
      });
      if (result && result.success) {
        return result;
      }
    }

    if (typeof storage !== 'undefined') {
      storage.setChecklistStatus(documentName, isCompleted);
      return { success: true, message: 'Checklist updated (Local).' };
    }

    return { success: false, message: 'Could not update checklist' };
  }

  // ==========================================================================
  // ADMIN DASHBOARD & CRUD APIs
  // ==========================================================================

  /**
   * Get Admin Dashboard Metrics: GET /api/admin/dashboard
   */
  async getAdminDashboard() {
    if (!this.config.USE_MOCK_API && this.getToken()) {
      const result = await this._fetch('/admin/dashboard');
      if (result && result.success) {
        return result.data;
      }
    }
    return null;
  }

  /**
   * Admin Create Scholarship: POST /api/admin/scholarships
   */
  async createScholarship(scholarshipData) {
    if (!this.config.USE_MOCK_API && this.getToken()) {
      const result = await this._fetch('/admin/scholarships', {
        method: 'POST',
        body: JSON.stringify(scholarshipData)
      });
      if (result && result.success) {
        return result;
      }
    }

    if (typeof storage !== 'undefined') {
      const saved = storage.saveScholarship(scholarshipData);
      return { success: true, message: 'Scholarship created (Local).', data: saved };
    }

    return { success: false, message: 'Could not create scholarship' };
  }

  /**
   * Admin Update Scholarship: PUT /api/admin/scholarships/:id
   */
  async updateScholarship(id, updateData) {
    if (!this.config.USE_MOCK_API && this.getToken()) {
      const result = await this._fetch(`/admin/scholarships/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updateData)
      });
      if (result && result.success) {
        return result;
      }
    }

    if (typeof storage !== 'undefined') {
      const updated = storage.saveScholarship({ ...updateData, id });
      return { success: true, message: 'Scholarship updated (Local).', data: updated };
    }

    return { success: false, message: 'Could not update scholarship' };
  }

  /**
   * Admin Delete Scholarship: DELETE /api/admin/scholarships/:id
   */
  async deleteScholarship(id) {
    if (!this.config.USE_MOCK_API && this.getToken()) {
      const result = await this._fetch(`/admin/scholarships/${id}`, {
        method: 'DELETE'
      });
      if (result && result.success) {
        return result;
      }
    }

    if (typeof storage !== 'undefined') {
      storage.deleteScholarship(id);
      return { success: true, message: 'Scholarship deleted (Local).' };
    }

    return { success: false, message: 'Could not delete scholarship' };
  }

  // ==========================================================================
  // DOCUMENT GUIDES API
  // ==========================================================================

  /**
   * Get Documents Guide: GET /api/documents
   */
  async getDocuments() {
    if (!this.config.USE_MOCK_API) {
      const result = await this._fetch('/documents');
      if (result && result.success && Array.isArray(result.data)) {
        return result.data;
      }
    }
    return typeof DOCUMENT_GUIDES !== 'undefined' ? DOCUMENT_GUIDES : [];
  }
}

// Instantiate global singleton API client
const apiClient = new ScholarSathiApiClient();
