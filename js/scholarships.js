/**
 * ==========================================================================
 * ScholarSathi - Scholarship Search, Filter & Directory Controller
 * Handles Multi-facet Filtering, Search, Dynamic Card Generation, & Modals
 * ==========================================================================
 */

let allScholarships = [];
let filteredScholarships = [];

document.addEventListener('DOMContentLoaded', async () => {
  await loadScholarshipsData();
  initFilterControls();
  parseUrlParameters();
  renderScholarships();
  populateFilterOptions();
});

/**
 * Loads scholarships via API client
 */
async function loadScholarshipsData() {
  const response = await apiClient.getScholarships();
  if (response.success) {
    allScholarships = response.data;
    filteredScholarships = [...allScholarships];
  }
}

/**
 * Dynamically populates State and Education filter selects/checkboxes
 */
function populateFilterOptions() {
  const stateSelect = document.getElementById('filterState');
  if (stateSelect && typeof INDIAN_STATES !== 'undefined') {
    stateSelect.innerHTML = `<option value="">All States / Pan-India</option>`;
    INDIAN_STATES.forEach(st => {
      const opt = document.createElement('option');
      opt.value = st;
      opt.textContent = st;
      stateSelect.appendChild(opt);
    });
  }
}

/**
 * Parses query parameters from URL (e.g. from homepage hero search or quick links)
 */
function parseUrlParameters() {
  const params = new URLSearchParams(window.location.search);
  const searchParam = params.get('q');
  const catParam = params.get('category');
  const stateParam = params.get('state');

  if (searchParam) {
    const searchInput = document.getElementById('scholarshipSearchInput');
    if (searchInput) searchInput.value = searchParam;
  }
  if (stateParam) {
    const stateSelect = document.getElementById('filterState');
    if (stateSelect) stateSelect.value = stateParam;
  }
  if (catParam) {
    const catRadio = document.querySelector(`input[name="filterCategory"][value="${catParam}"]`);
    if (catRadio) catRadio.checked = true;
  }

  applyFilters();
}

/**
 * Sets up event listeners for search input, filter checkboxes, sorting, and reset
 */
function initFilterControls() {
  const searchInput = document.getElementById('scholarshipSearchInput');
  const sortSelect = document.getElementById('scholarshipSort');
  const resetBtn = document.getElementById('resetFiltersBtn');
  const stateSelect = document.getElementById('filterState');

  if (searchInput) {
    // Instant dynamic search
    searchInput.addEventListener('input', () => {
      applyFilters();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      sortScholarships();
      renderScholarships();
    });
  }

  if (stateSelect) {
    stateSelect.addEventListener('change', () => {
      applyFilters();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      resetAllFilters();
    });
  }

  // Checkbox & Radio filter listeners
  const filterInputs = document.querySelectorAll('.filter-card input[type="checkbox"], .filter-card input[type="radio"]');
  filterInputs.forEach(input => {
    input.addEventListener('change', () => {
      applyFilters();
    });
  });
}

/**
 * Applies search query (name, class, course, state) and all selected sidebar filters
 */
function applyFilters() {
  const searchQuery = (document.getElementById('scholarshipSearchInput')?.value || '').toLowerCase().trim();
  const selectedState = document.getElementById('filterState')?.value || '';

  // Category filters
  const selectedCategoryEl = document.querySelector('input[name="filterCategory"]:checked');
  const selectedCategory = selectedCategoryEl ? selectedCategoryEl.value : 'all';

  // Funding Type filters
  const selectedTypes = Array.from(document.querySelectorAll('input[name="filterType"]:checked')).map(el => el.value);

  // Education level filters
  const selectedEduLevels = Array.from(document.querySelectorAll('input[name="filterEdu"]:checked')).map(el => el.value);

  // Income ceiling filter
  const selectedIncomeEl = document.querySelector('input[name="filterIncome"]:checked');
  const selectedMaxIncome = selectedIncomeEl && selectedIncomeEl.value !== 'all' ? parseInt(selectedIncomeEl.value, 10) : null;

  filteredScholarships = allScholarships.filter(item => {
    // ------------------------------------------------------------------------
    // 1. Text Search (Matches Name, Class, Course, State, or Description)
    // ------------------------------------------------------------------------
    if (searchQuery) {
      const matchName = item.name.toLowerCase().includes(searchQuery);
      const matchProvider = item.provider.toLowerCase().includes(searchQuery);
      const matchDesc = item.description.toLowerCase().includes(searchQuery);
      const matchState = item.state.toLowerCase().includes(searchQuery);
      const matchEdu = item.educationLevel.toLowerCase().includes(searchQuery);
      const matchEduShort = (item.educationLevelShort || '').toLowerCase().includes(searchQuery);
      const matchCriteria = (item.eligibilityCriteria || []).join(' ').toLowerCase().includes(searchQuery);
      const matchCategory = item.category.toLowerCase().includes(searchQuery);

      if (!matchName && !matchProvider && !matchDesc && !matchState && !matchEdu && !matchEduShort && !matchCriteria && !matchCategory) {
        return false;
      }
    }

    // ------------------------------------------------------------------------
    // 2. State Filter
    // ------------------------------------------------------------------------
    if (selectedState && selectedState !== 'All India (National)') {
      if (item.state !== selectedState && item.state !== 'All India (National)') {
        return false;
      }
    }

    // ------------------------------------------------------------------------
    // 3. Category Filter
    // ------------------------------------------------------------------------
    if (selectedCategory !== 'all') {
      if (item.category !== 'All Categories' && !item.category.toLowerCase().includes(selectedCategory.toLowerCase())) {
        return false;
      }
    }

    // ------------------------------------------------------------------------
    // 4. Funding Type (Central Govt, State Govt, Private/CSR)
    // ------------------------------------------------------------------------
    if (selectedTypes.length > 0) {
      if (!selectedTypes.includes(item.type)) {
        return false;
      }
    }

    // ------------------------------------------------------------------------
    // 5. Education Stage Filter
    // ------------------------------------------------------------------------
    if (selectedEduLevels.length > 0) {
      const matchEdu = selectedEduLevels.some(lvl => item.educationLevel.toLowerCase().includes(lvl.toLowerCase()));
      if (!matchEdu) return false;
    }

    // ------------------------------------------------------------------------
    // 6. Max Family Income Ceiling Filter
    // ------------------------------------------------------------------------
    if (selectedMaxIncome !== null) {
      if (item.incomeLimit > selectedMaxIncome) {
        return false;
      }
    }

    return true;
  });

  sortScholarships();
  renderScholarships();
  renderActiveFilterPills();
}

/**
 * Sorts filtered list by upcoming deadline or highest scholarship amount
 */
function sortScholarships() {
  const sortBy = document.getElementById('scholarshipSort')?.value || 'deadline';

  filteredScholarships.sort((a, b) => {
    if (sortBy === 'deadline') {
      return new Date(a.lastDate) - new Date(b.lastDate);
    } else if (sortBy === 'amount-high') {
      return (b.amountValue || 0) - (a.amountValue || 0);
    } else if (sortBy === 'name-asc') {
      return a.name.localeCompare(b.name);
    }
    return 0;
  });
}

/**
 * Renders scholarship cards into directory grid dynamically
 */
function renderScholarships() {
  const container = document.getElementById('scholarshipCardsGrid');
  const countDisplay = document.getElementById('resultsCount');

  if (!container) return;

  if (countDisplay) {
    countDisplay.textContent = `${filteredScholarships.length} Scholarship${filteredScholarships.length === 1 ? '' : 's'} Found`;
  }

  // Proper No-Results Message
  if (filteredScholarships.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; background: white; border-radius: var(--radius-xl); border: 1px dashed var(--color-gray-300);">
        <div style="width: 64px; height: 64px; margin: 0 auto 16px; border-radius: 50%; background: var(--color-primary-50); display: flex; align-items: center; justify-content: center; color: var(--color-primary-600);">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </div>
        <h3 style="font-size: var(--text-xl); font-weight: 700; margin-bottom: 8px; color: var(--color-gray-900);">No Matching Scholarships Found</h3>
        <p style="color: var(--color-gray-600); max-width: 460px; margin: 0 auto 20px; font-size: var(--text-sm);">
          No schemes match your current search and filter combination. Try clearing your filters or searching with alternative keywords (e.g. "B.Tech", "Class 12", "Uttar Pradesh").
        </p>
        <button onclick="resetAllFilters()" class="btn btn-primary btn-sm">Clear All Filters</button>
      </div>
    `;
    return;
  }

  const bookmarks = storage.getBookmarks();

  container.innerHTML = filteredScholarships.map(sch => {
    const isBookmarked = bookmarks.includes(sch.id);
    
    // Calculate urgency for deadline
    const deadlineDate = new Date(sch.lastDate);
    const today = new Date();
    const diffDays = Math.ceil((deadlineDate - today) / (1000 * 60 * 60 * 24));
    let deadlineBadge = '';

    if (diffDays <= 15 && diffDays > 0) {
      deadlineBadge = `<span class="badge badge-danger badge-pulse">${diffDays} Days Left</span>`;
    } else if (diffDays <= 30 && diffDays > 0) {
      deadlineBadge = `<span class="badge badge-warning">Closing Soon</span>`;
    } else if (diffDays > 30) {
      deadlineBadge = `<span class="badge badge-success">Active</span>`;
    } else {
      deadlineBadge = `<span class="badge badge-neutral">Closed</span>`;
    }

    return `
      <div class="scholarship-card animate-fade-in" data-id="${sch.id}">
        <div class="card-top">
          <div class="card-provider-info">
            <span class="badge badge-primary">${sch.type}</span>
            <span class="card-provider-name">${sch.state}</span>
            ${deadlineBadge}
          </div>
          <button class="bookmark-btn ${isBookmarked ? 'bookmarked' : ''}" 
                  onclick="handleBookmarkToggle('${sch.id}')" 
                  title="${isBookmarked ? 'Remove Bookmark' : 'Save Scholarship'}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="${isBookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
            </svg>
          </button>
        </div>

        <h3 class="card-title">
          <a href="javascript:void(0)" onclick="openDetailsModal('${sch.id}')">${sch.name}</a>
        </h3>

        <div class="card-tags">
          <span class="badge badge-neutral">${sch.category}</span>
          <span class="badge badge-purple">${sch.educationLevelShort || 'Higher Education'}</span>
          ${sch.gender === 'Female' ? '<span class="badge badge-warning">Girls Special</span>' : ''}
          ${sch.disabilityOnly ? '<span class="badge badge-warning">PwD Only</span>' : ''}
        </div>

        <div class="card-details-box">
          <div>
            <div class="detail-item-title">Scholarship Amount</div>
            <div class="detail-item-value">${sch.amount}</div>
          </div>
          <div>
            <div class="detail-item-title">Last Date</div>
            <div class="detail-item-value deadline">${sch.lastDateFormatted || sch.lastDate}</div>
          </div>
        </div>

        <div class="card-eligibility-preview">
          <strong>Eligibility:</strong> ${sch.description.substring(0, 110)}...
        </div>

        <div class="card-actions">
          <button class="btn btn-secondary btn-sm" onclick="openDetailsModal('${sch.id}')">
            View Details
          </button>
          <button class="btn btn-primary btn-sm" onclick="openApplyConfirmationModal('${sch.id}')">
            Official Apply
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </button>
        </div>
      </div>
    `;
  }).join('');
}

/**
 * Handles toggling bookmark state with instant visual feedback & notification toast
 */
window.handleBookmarkToggle = function(id) {
  const isAdded = storage.toggleBookmark(id);
  const btns = document.querySelectorAll(`.scholarship-card[data-id="${id}"] .bookmark-btn`);

  btns.forEach(btn => {
    if (isAdded) {
      btn.classList.add('bookmarked');
      btn.querySelector('svg').setAttribute('fill', 'currentColor');
    } else {
      btn.classList.remove('bookmarked');
      btn.querySelector('svg').setAttribute('fill', 'none');
    }
  });

  showToast(
    isAdded ? "Scholarship Saved" : "Bookmark Removed",
    isAdded ? "Saved to your bookmarks. Access anytime in Student Dashboard." : "Scholarship removed from your saved list.",
    isAdded ? "success" : "info"
  );

  if (typeof initBookmarksBadge === 'function') {
    initBookmarksBadge();
  }
};

/**
 * Opens detailed view modal including Feature 3 Document Checklist with checkboxes!
 */
window.openDetailsModal = function(id) {
  const sch = storage.getScholarshipById(id);
  if (!sch) return;

  const modal = document.getElementById('scholarshipDetailModal');
  const modalContent = document.getElementById('scholarshipDetailBody');

  if (!modal || !modalContent) return;

  // Evaluate current student eligibility against this scheme if student profile exists
  let eligibilityHtml = '';
  if (typeof checkEligibility === 'function') {
    const student = storage.getStudentProfile();
    const evalResult = checkEligibility(student, sch);

    let badgeClass = 'badge-success';
    if (evalResult.status === 'NOT ELIGIBLE') badgeClass = 'badge-danger';
    else if (evalResult.status === 'NEEDS VERIFICATION') badgeClass = 'badge-warning';

    eligibilityHtml = `
      <div style="background: var(--color-gray-50); border: 1px solid var(--color-gray-200); border-radius: var(--radius-lg); padding: 14px; margin-bottom: 20px;">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
          <span style="font-size: var(--text-xs); font-weight: 700; color: var(--color-gray-500); text-transform: uppercase;">YOUR ELIGIBILITY EVALUATION</span>
          <span class="badge ${badgeClass}">${evalResult.status}</span>
        </div>
        <ul style="font-size: var(--text-xs); color: var(--color-gray-700); padding-left: 18px; line-height: 1.5; list-style-type: disc;">
          ${evalResult.reasons.slice(0, 3).map(r => `<li>${r}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  // Feature 3: Calculate document readiness for this specific scholarship
  const reqDocs = sch.requiredDocuments || [];
  const completedCount = reqDocs.filter(d => storage.isDocReady(d)).length;
  const remainingCount = reqDocs.length - completedCount;
  const docPercentage = reqDocs.length > 0 ? Math.round((completedCount / reqDocs.length) * 100) : 100;

  modalContent.innerHTML = `
    <div style="margin-bottom: 20px;">
      <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap; margin-bottom:12px;">
        <span class="badge badge-primary">${sch.type}</span>
        <span class="badge badge-neutral">${sch.state}</span>
        <span class="badge badge-purple">${sch.category}</span>
        ${sch.gender === 'Female' ? '<span class="badge badge-warning">Girls Special</span>' : ''}
      </div>
      <h2 style="font-size: var(--text-2xl); font-weight: 800; color: var(--color-gray-900); margin-bottom: 6px;">${sch.name}</h2>
      <p style="font-size: var(--text-sm); color: var(--color-gray-500); font-weight: 500;">Offered by: ${sch.provider}</p>
    </div>

    ${eligibilityHtml}

    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; margin-bottom: 20px; padding: 14px; background: var(--color-primary-25); border: 1px solid var(--color-primary-100); border-radius: var(--radius-lg);">
      <div>
        <div style="font-size:var(--text-xs); color:var(--color-gray-500); font-weight:600;">AWARD AMOUNT</div>
        <div style="font-size:var(--text-lg); font-weight:800; color:var(--color-primary-700);">${sch.amount}</div>
      </div>
      <div>
        <div style="font-size:var(--text-xs); color:var(--color-gray-500); font-weight:600;">LAST DATE TO APPLY</div>
        <div style="font-size:var(--text-lg); font-weight:800; color:#b45309;">${sch.lastDateFormatted || sch.lastDate}</div>
      </div>
      <div>
        <div style="font-size:var(--text-xs); color:var(--color-gray-500); font-weight:600;">FAMILY INCOME CEILING</div>
        <div style="font-size:var(--text-sm); font-weight:700; color:var(--color-gray-800);">${sch.incomeLimitText || 'No Limit'}</div>
      </div>
    </div>

    <div style="margin-bottom: 20px;">
      <h4 style="font-size: var(--text-base); font-weight: 700; margin-bottom: 8px; color: var(--color-gray-900);">About this Scheme</h4>
      <p style="color: var(--color-gray-700); font-size: var(--text-sm); line-height: 1.6;">${sch.description}</p>
    </div>

    <div style="margin-bottom: 20px;">
      <h4 style="font-size: var(--text-base); font-weight: 700; margin-bottom: 8px; color: var(--color-gray-900);">Eligibility Criteria</h4>
      <ul style="list-style-type: disc; padding-left: 20px; font-size: var(--text-sm); color: var(--color-gray-700); line-height: 1.6;">
        ${(sch.eligibilityCriteria || []).map(c => `<li>${c}</li>`).join('')}
      </ul>
    </div>

    <!-- FEATURE 3: Mandatory Document Checklist with Checkboxes, Progress Bar & Authority Explanations -->
    <div style="margin-bottom: 20px; background: white; border: 1px solid var(--color-gray-200); border-radius: var(--radius-xl); padding: 16px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; flex-wrap: wrap; gap: 8px;">
        <h4 style="font-size: var(--text-base); font-weight: 700; color: var(--color-gray-900); margin: 0;">
          Required Document Checklist (${completedCount}/${reqDocs.length} Ready)
        </h4>
        <span class="badge ${docPercentage === 100 ? 'badge-success' : 'badge-warning'}">
          ${docPercentage}% Prepared (${remainingCount} Remaining)
        </span>
      </div>

      <!-- Document Progress Bar -->
      <div style="width: 100%; height: 6px; background: var(--color-gray-100); border-radius: var(--radius-full); overflow: hidden; margin-bottom: 14px;">
        <div id="modalDocProgressBar" style="width: ${docPercentage}%; height: 100%; background: linear-gradient(90deg, var(--color-primary-500), var(--color-accent-green)); transition: width 0.3s ease;"></div>
      </div>

      <div id="modalDocListContainer" style="display: flex; flex-direction: column; gap: 8px;">
        ${reqDocs.map((docName, idx) => {
          const isReady = storage.isDocReady(docName);
          const sourceInfo = storage.resolveDocSource(docName);

          return `
            <div style="padding: 10px 12px; border-radius: var(--radius-md); border: 1px solid ${isReady ? '#bbf7d0' : 'var(--color-gray-200)'}; background: ${isReady ? '#f0fdf4' : 'var(--color-gray-50)'};">
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
                <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: var(--text-sm); font-weight: 600; color: var(--color-gray-800);">
                  <input type="checkbox" ${isReady ? 'checked' : ''} 
                         onchange="handleModalDocToggle('${sch.id}', '${docName.replace(/'/g, "\\'")}', this.checked)"
                         style="width: 16px; height: 16px; accent-color: var(--color-primary-600); cursor: pointer;">
                  <span>${docName}</span>
                </label>
                <span class="badge ${isReady ? 'badge-success' : 'badge-neutral'}" style="font-size: 10px;">
                  ${isReady ? 'Ready' : 'Pending'}
                </span>
              </div>
              <div style="font-size: 11px; color: var(--color-gray-500); margin-top: 4px; padding-left: 24px;">
                <strong>Where to obtain:</strong> ${sourceInfo.whereToObtain} (${sourceInfo.issuingAuthority})
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <div style="margin-bottom: 10px;">
      <h4 style="font-size: var(--text-base); font-weight: 700; margin-bottom: 8px; color: var(--color-gray-900);">Application Process</h4>
      <p style="font-size: var(--text-sm); color: var(--color-gray-700); background: #f8fafc; padding: 12px; border-radius: var(--radius-md); border-left: 3px solid var(--color-primary-500); line-height: 1.5;">${sch.applicationProcess}</p>
    </div>
  `;

  // Attach dynamic official apply link to modal footer
  const applyBtn = document.getElementById('modalOfficialApplyBtn');
  if (applyBtn) {
    applyBtn.onclick = () => {
      closeModal('scholarshipDetailModal');
      openApplyConfirmationModal(sch.id);
    };
  }

  openModal('scholarshipDetailModal');
};

/**
 * Handles toggling a document checkbox inside the Scholarship Details Modal
 */
window.handleModalDocToggle = function(schId, docName, isChecked) {
  storage.setDocChecklistItem(docName, isChecked);

  showToast(
    isChecked ? "Document Marked as Ready" : "Document Marked as Pending",
    `"${docName}" progress saved to your student profile.`,
    isChecked ? "success" : "info"
  );

  // Refresh modal document checklist view
  openDetailsModal(schId);
};

/**
 * Opens Official Apply confirmation guidance modal
 */
window.openApplyConfirmationModal = function(id) {
  const sch = storage.getScholarshipById(id);
  if (!sch) return;

  const titleEl = document.getElementById('applyPortalSchemeName');
  const urlBtn = document.getElementById('confirmRedirectBtn');

  if (titleEl) titleEl.textContent = sch.name;
  if (urlBtn) {
    urlBtn.href = sch.officialUrl;
    urlBtn.onclick = () => {
      closeModal('applyConfirmationModal');
      showToast("Redirecting to Official Portal", "Opening official government/trust website in a new secure tab.", "info");
    };
  }

  openModal('applyConfirmationModal');
};

/**
 * Resets all search and sidebar filters
 */
window.resetAllFilters = function() {
  const searchInput = document.getElementById('scholarshipSearchInput');
  const stateSelect = document.getElementById('filterState');
  const allCatRadio = document.querySelector('input[name="filterCategory"][value="all"]');
  const allIncomeRadio = document.querySelector('input[name="filterIncome"][value="all"]');
  const checkboxes = document.querySelectorAll('.filter-card input[type="checkbox"]');

  if (searchInput) searchInput.value = '';
  if (stateSelect) stateSelect.value = '';
  if (allCatRadio) allCatRadio.checked = true;
  if (allIncomeRadio) allIncomeRadio.checked = true;
  checkboxes.forEach(cb => cb.checked = false);

  applyFilters();
  showToast("Filters Reset", "Showing all available scholarship schemes.", "info");
};

/**
 * Renders active filter pills above listing with individual remove buttons
 */
function renderActiveFilterPills() {
  const container = document.getElementById('activeFilterPills');
  if (!container) return;

  const searchQuery = document.getElementById('scholarshipSearchInput')?.value.trim();
  const selectedState = document.getElementById('filterState')?.value;
  const selectedCat = document.querySelector('input[name="filterCategory"]:checked')?.value;
  const selectedIncome = document.querySelector('input[name="filterIncome"]:checked')?.value;

  let pillsHtml = '';

  if (searchQuery) {
    pillsHtml += `<span class="filter-pill">Search: "${searchQuery}" <button onclick="document.getElementById('scholarshipSearchInput').value=''; applyFilters();">&times;</button></span>`;
  }
  if (selectedState) {
    pillsHtml += `<span class="filter-pill">State: ${selectedState} <button onclick="document.getElementById('filterState').value=''; applyFilters();">&times;</button></span>`;
  }
  if (selectedCat && selectedCat !== 'all') {
    pillsHtml += `<span class="filter-pill">Category: ${selectedCat} <button onclick="document.querySelector('input[name=\\'filterCategory\\'][value=\\'all\\']').checked=true; applyFilters();">&times;</button></span>`;
  }
  if (selectedIncome && selectedIncome !== 'all') {
    pillsHtml += `<span class="filter-pill">Income: &lt; ₹${(parseInt(selectedIncome)/100000).toFixed(1)}L <button onclick="document.querySelector('input[name=\\'filterIncome\\'][value=\\'all\\']').checked=true; applyFilters();">&times;</button></span>`;
  }

  container.innerHTML = pillsHtml;
}
