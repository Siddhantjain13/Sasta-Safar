/**
 * ==========================================================================
 * ScholarSathi - Administrative Control Panel Controller
 * Handles Scholarship Management: Create, Read, Update, Delete (CRUD)
 * ==========================================================================
 */

let adminScholarships = [];
let deleteTargetId = null;

document.addEventListener('DOMContentLoaded', () => {
  loadAdminScholarships();
  initAdminTableControls();
  initScholarshipFormModal();
  initDeleteConfirmModal();
});

/**
 * Loads scholarships and renders admin table and metric cards
 */
function loadAdminScholarships() {
  adminScholarships = storage.getScholarships();
  renderAdminMetrics();
  renderAdminTable(adminScholarships);
}

/**
 * Renders platform metrics
 */
function renderAdminMetrics() {
  const totalSchemes = adminScholarships.length;
  const centralCount = adminScholarships.filter(s => s.type === 'Central Government').length;
  const stateCount = adminScholarships.filter(s => s.type === 'State Government').length;
  const privateCount = adminScholarships.filter(s => s.type === 'Private / CSR').length;

  const totalEl = document.getElementById('adminStatTotal');
  const centralEl = document.getElementById('adminStatCentral');
  const stateEl = document.getElementById('adminStatState');
  const privateEl = document.getElementById('adminStatPrivate');

  if (totalEl) totalEl.textContent = totalSchemes;
  if (centralEl) centralEl.textContent = centralCount;
  if (stateEl) stateEl.textContent = stateCount;
  if (privateEl) privateEl.textContent = privateCount;
}

/**
 * Renders dynamic CRUD table
 * @param {Array} list 
 */
function renderAdminTable(list) {
  const tbody = document.getElementById('adminScholarshipTableBody');
  const countEl = document.getElementById('adminTableCount');

  if (countEl) countEl.textContent = `Showing ${list.length} Schemes`;
  if (!tbody) return;

  if (list.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: center; padding: 40px; color: var(--color-gray-500);">
          No scholarships found matching search query.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = list.map(sch => {
    // Status calculation
    const isPast = new Date(sch.lastDate) < new Date();
    const statusBadge = isPast 
      ? `<span class="badge badge-neutral">Closed</span>`
      : `<span class="badge badge-success">Active</span>`;

    return `
      <tr>
        <td>
          <div style="font-weight: 700; color: var(--color-gray-900);">${sch.name}</div>
          <div style="font-size: var(--text-xs); color: var(--color-gray-500);">${sch.provider}</div>
        </td>
        <td>
          <span class="badge badge-primary">${sch.type}</span>
          <div style="font-size: var(--text-xs); color: var(--color-gray-500); margin-top: 2px;">${sch.state}</div>
        </td>
        <td>
          <span class="badge badge-neutral">${sch.category}</span>
        </td>
        <td style="font-weight: 700; color: var(--color-primary-800);">
          ${sch.amount}
        </td>
        <td>
          <div>${sch.lastDateFormatted || sch.lastDate}</div>
          ${statusBadge}
        </td>
        <td>
          <div class="table-actions">
            <button class="btn btn-secondary btn-sm" onclick="openEditScholarshipModal('${sch.id}')" title="Edit Scheme">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
              Edit
            </button>
            <button class="btn btn-danger btn-sm" onclick="confirmDeleteScholarship('${sch.id}')" title="Delete Scheme">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

/**
 * Initializes Table Search & Filter Dropdown
 */
function initAdminTableControls() {
  const searchInput = document.getElementById('adminTableSearch');
  const typeFilter = document.getElementById('adminTableTypeFilter');

  const filterTable = () => {
    const q = (searchInput?.value || '').toLowerCase().trim();
    const type = typeFilter?.value || 'All';

    let filtered = adminScholarships.filter(s => {
      const matchQ = s.name.toLowerCase().includes(q) || s.provider.toLowerCase().includes(q) || s.state.toLowerCase().includes(q);
      const matchType = (type === 'All' || s.type === type);
      return matchQ && matchType;
    });

    renderAdminTable(filtered);
  };

  if (searchInput) searchInput.addEventListener('input', filterTable);
  if (typeFilter) typeFilter.addEventListener('change', filterTable);
}

/**
 * Add / Edit Modal Controller
 */
function initScholarshipFormModal() {
  const form = document.getElementById('scholarshipForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const id = document.getElementById('formSchId')?.value;
    const name = document.getElementById('formSchName')?.value.trim();
    const provider = document.getElementById('formSchProvider')?.value.trim();
    const type = document.getElementById('formSchType')?.value;
    const state = document.getElementById('formSchState')?.value;
    const educationLevel = document.getElementById('formSchEdu')?.value;
    const category = document.getElementById('formSchCategory')?.value;
    const gender = document.getElementById('formSchGender')?.value;
    const amount = document.getElementById('formSchAmount')?.value.trim();
    const amountValue = parseFloat(document.getElementById('formSchAmountVal')?.value || '50000');
    const lastDate = document.getElementById('formSchLastDate')?.value;
    const incomeLimit = parseFloat(document.getElementById('formSchIncome')?.value || '500000');
    const incomeLimitText = document.getElementById('formSchIncomeText')?.value.trim() || `Below ₹${(incomeLimit/100000).toFixed(1)} Lakh / year`;
    const minPercentage = parseFloat(document.getElementById('formSchMarks')?.value || '50');
    const description = document.getElementById('formSchDesc')?.value.trim();
    const officialUrl = document.getElementById('formSchUrl')?.value.trim() || 'https://scholarships.gov.in/';

    // Validation
    if (!name || !provider || !amount || !lastDate || !description) {
      showToast("Validation Error", "Please fill in all mandatory fields.", "warning");
      return;
    }

    // Format last date readable string
    const d = new Date(lastDate);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const lastDateFormatted = `${d.getDate().toString().padStart(2, '0')} ${months[d.getMonth()]} ${d.getFullYear()}`;

    const scholarshipPayload = {
      id: id || `sch-${Date.now()}`,
      name,
      provider,
      type,
      state,
      educationLevel,
      educationLevelShort: educationLevel.split('(')[0].trim(),
      category,
      gender,
      amount,
      amountValue,
      lastDate,
      lastDateFormatted,
      incomeLimit,
      incomeLimitText,
      minPercentage,
      disabilityOnly: (category.includes('Specially-Abled')),
      description,
      eligibilityCriteria: [
        `Applicant must be enrolled in ${educationLevel}.`,
        `Minimum marks required: ${minPercentage}%.`,
        `Family income ceiling: ${incomeLimitText}.`,
        `Applicable for: ${category}.`
      ],
      requiredDocuments: [
        "Aadhaar Card with NPCI DBT seeding",
        "Current Financial Year Income Certificate",
        "Previous Academic Marksheet",
        "College Admission Fee Receipt & Bonafide"
      ],
      applicationProcess: `Apply on official portal (${officialUrl}) before ${lastDateFormatted}. Institute must verify application.`,
      officialUrl
    };

    storage.saveScholarship(scholarshipPayload);
    closeModal('scholarshipFormModal');

    showToast(
      id ? "Scholarship Updated" : "Scholarship Created",
      `"${name}" has been saved successfully to the system.`,
      "success"
    );

    loadAdminScholarships();
  });
}

/**
 * Opens modal for adding new scholarship
 */
window.openAddScholarshipModal = function() {
  const form = document.getElementById('scholarshipForm');
  if (form) form.reset();

  const idField = document.getElementById('formSchId');
  if (idField) idField.value = '';

  const modalTitle = document.getElementById('scholarshipFormModalTitle');
  if (modalTitle) modalTitle.textContent = 'Add New Scholarship Scheme';

  openModal('scholarshipFormModal');
};

/**
 * Opens modal for editing existing scholarship
 */
window.openEditScholarshipModal = function(id) {
  const sch = storage.getScholarshipById(id);
  if (!sch) return;

  const setVal = (fieldId, val) => {
    const el = document.getElementById(fieldId);
    if (el && val !== undefined) el.value = val;
  };

  setVal('formSchId', sch.id);
  setVal('formSchName', sch.name);
  setVal('formSchProvider', sch.provider);
  setVal('formSchType', sch.type);
  setVal('formSchState', sch.state);
  setVal('formSchEdu', sch.educationLevel);
  setVal('formSchCategory', sch.category);
  setVal('formSchGender', sch.gender || 'All');
  setVal('formSchAmount', sch.amount);
  setVal('formSchAmountVal', sch.amountValue);
  setVal('formSchLastDate', sch.lastDate);
  setVal('formSchIncome', sch.incomeLimit);
  setVal('formSchIncomeText', sch.incomeLimitText);
  setVal('formSchMarks', sch.minPercentage);
  setVal('formSchDesc', sch.description);
  setVal('formSchUrl', sch.officialUrl);

  const modalTitle = document.getElementById('scholarshipFormModalTitle');
  if (modalTitle) modalTitle.textContent = 'Edit Scholarship Scheme';

  openModal('scholarshipFormModal');
};

/**
 * Initializes Delete Confirmation Modal
 */
function initDeleteConfirmModal() {
  const confirmBtn = document.getElementById('confirmDeleteBtn');
  if (confirmBtn) {
    confirmBtn.addEventListener('click', () => {
      if (deleteTargetId) {
        storage.deleteScholarship(deleteTargetId);
        closeModal('deleteConfirmModal');
        showToast("Scholarship Deleted", "Scheme has been removed from database.", "info");
        deleteTargetId = null;
        loadAdminScholarships();
      }
    });
  }
}

/**
 * Triggers delete confirmation
 */
window.confirmDeleteScholarship = function(id) {
  const sch = storage.getScholarshipById(id);
  if (!sch) return;

  deleteTargetId = id;
  const nameEl = document.getElementById('deleteTargetName');
  if (nameEl) nameEl.textContent = sch.name;

  openModal('deleteConfirmModal');
};

/**
 * Action to reset back to original seed data
 */
window.handleResetSeedData = function() {
  if (confirm("Are you sure you want to restore the original 20 default scholarship schemes? Any custom schemes you created will be reset.")) {
    storage.resetScholarshipsToDefault();
    showToast("Data Restored", "All 20 authentic Indian scholarship schemes have been restored.", "success");
    loadAdminScholarships();
  }
};
