/**
 * ==========================================================================
 * ScholarSathi - Document Guide & Interactive Readiness Checklist
 * Provides Step-by-Step Issuing Authority Instructions & State Portal Links
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  renderDocumentGuides();
  initDocumentFilters();
  initChecklistWidget();
});

/**
 * Renders the document guide cards
 * @param {string} filterCategory 
 * @param {string} searchQuery 
 */
function renderDocumentGuides(filterCategory = 'All', searchQuery = '') {
  const container = document.getElementById('documentCardsContainer');
  if (!container) return;

  const checklist = storage.getDocChecklist();
  let docs = typeof DOCUMENT_GUIDES !== 'undefined' ? [...DOCUMENT_GUIDES] : [];

  if (filterCategory !== 'All') {
    docs = docs.filter(d => d.category === filterCategory);
  }

  if (searchQuery) {
    const q = searchQuery.toLowerCase().trim();
    docs = docs.filter(d => 
      d.name.toLowerCase().includes(q) ||
      d.purpose.toLowerCase().includes(q) ||
      d.issuingAuthority.toLowerCase().includes(q)
    );
  }

  if (docs.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 40px; background: white; border-radius: var(--radius-xl); border: 1px dashed var(--color-gray-300);">
        <h4 style="font-size: var(--text-lg); font-weight: 700; color: var(--color-gray-900);">No Documents Found</h4>
        <p style="color: var(--color-gray-600); margin-top: 4px; font-size: var(--text-sm);">Try searching for a different certificate or reset categories.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = docs.map(doc => {
    const isReady = !!checklist[doc.id];
    const sourceInfo = storage.resolveDocSource(doc.id);

    return `
      <div class="document-guide-card animate-fade-in ${isReady ? 'ready' : ''}" id="doc-card-${doc.id}" 
           style="background: white; border-radius: var(--radius-xl); border: 1px solid ${isReady ? '#86efac' : 'var(--color-gray-200)'}; padding: var(--space-6); margin-bottom: var(--space-6); box-shadow: var(--shadow-sm);">
        
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin-bottom:14px; flex-wrap:wrap;">
          <div>
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
              <span class="badge badge-primary">${doc.category}</span>
              ${isReady ? '<span class="badge badge-success"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg> Completed & Ready</span>' : '<span class="badge badge-warning">Pending Acquisition</span>'}
            </div>
            <h3 style="font-size: var(--text-xl); font-weight: 700; color: var(--color-gray-900); display: flex; align-items: center; gap: 8px;">
              <input type="checkbox" id="check-${doc.id}" ${isReady ? 'checked' : ''} 
                     onchange="toggleDocumentReady('${doc.id}')"
                     style="width: 18px; height: 18px; accent-color: var(--color-primary-600); cursor: pointer;"
                     aria-label="Toggle document ready status">
              <label for="check-${doc.id}" style="cursor: pointer;">${doc.name}</label>
            </h3>
          </div>
          
          <button class="btn ${isReady ? 'btn-secondary' : 'btn-outline'} btn-sm" onclick="toggleDocumentReady('${doc.id}')" style="flex-shrink:0;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              ${isReady ? '<polyline points="20 6 9 17 4 12"/>' : '<circle cx="12" cy="12" r="10"/>'}
            </svg>
            ${isReady ? 'Mark as Pending' : 'Mark as Ready'}
          </button>
        </div>

        <!-- Where to Obtain Callout -->
        <div style="background: var(--color-primary-25); border: 1px solid var(--color-primary-100); border-radius: var(--radius-md); padding: 10px 14px; margin-bottom: 14px;">
          <div style="font-size: var(--text-xs); font-weight: 700; color: var(--color-primary-800); margin-bottom: 2px;">
            WHERE TO OBTAIN THIS DOCUMENT:
          </div>
          <div style="font-size: var(--text-sm); color: var(--color-gray-700); line-height: 1.5;">
            ${sourceInfo.whereToObtain}
          </div>
        </div>

        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap:14px; margin-bottom:16px; background:var(--color-gray-50); padding:14px; border-radius:var(--radius-lg); border:1px solid var(--color-gray-200);">
          <div>
            <div style="font-size:var(--text-xs); font-weight:700; color:var(--color-gray-500); text-transform:uppercase;">PURPOSE & IMPORTANCE</div>
            <div style="font-size:var(--text-sm); color:var(--color-gray-800); margin-top:2px;">${doc.purpose}</div>
          </div>
          <div>
            <div style="font-size:var(--text-xs); font-weight:700; color:var(--color-gray-500); text-transform:uppercase;">ISSUING AUTHORITY</div>
            <div style="font-size:var(--text-sm); font-weight:600; color:var(--color-primary-700); margin-top:2px;">${doc.issuingAuthority}</div>
          </div>
          <div>
            <div style="font-size:var(--text-xs); font-weight:700; color:var(--color-gray-500); text-transform:uppercase;">VALIDITY PERIOD</div>
            <div style="font-size:var(--text-sm); color:var(--color-gray-800); margin-top:2px;">${doc.validityPeriod}</div>
          </div>
        </div>

        <div style="margin-bottom:16px;">
          <h4 style="font-size:var(--text-sm); font-weight:700; color:var(--color-gray-900); margin-bottom:8px;">Step-by-Step Procedure to Obtain:</h4>
          <ol style="list-style-type:decimal; padding-left:20px; font-size:var(--text-sm); color:var(--color-gray-700); line-height:1.6;">
            ${doc.howToObtain.map(step => `<li>${step}</li>`).join('')}
          </ol>
        </div>

        <div style="background:#fffbeb; border:1px solid #fde68a; border-radius:var(--radius-md); padding:10px 14px;">
          <div style="font-size:var(--text-xs); font-weight:700; color:#b45309; margin-bottom:4px; display:flex; align-items:center; gap:6px;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            COMMON VERIFICATION MISTAKES TO AVOID:
          </div>
          <ul style="font-size:var(--text-xs); color:#92400e; list-style-type:disc; padding-left:18px; line-height:1.4;">
            ${doc.commonMistakes.map(m => `<li>${m}</li>`).join('')}
          </ul>
        </div>

      </div>
    `;
  }).join('');
}

/**
 * Initializes filter tabs and search bar
 */
function initDocumentFilters() {
  const tabs = document.querySelectorAll('.doc-filter-tab');
  const searchInput = document.getElementById('docSearchInput');

  let activeCategory = 'All';
  let activeSearch = '';

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeCategory = tab.dataset.category || 'All';
      renderDocumentGuides(activeCategory, activeSearch);
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      activeSearch = e.target.value;
      renderDocumentGuides(activeCategory, activeSearch);
    });
  }
}

/**
 * Toggles a document readiness state and updates persistent checklist
 * @param {string} docId 
 */
window.toggleDocumentReady = function(docId) {
  const isNowReady = storage.toggleDocChecklistItem(docId);
  const activeCategory = document.querySelector('.doc-filter-tab.active')?.dataset.category || 'All';
  const activeSearch = document.getElementById('docSearchInput')?.value || '';

  renderDocumentGuides(activeCategory, activeSearch);
  updateChecklistMeter();

  showToast(
    isNowReady ? "Document Marked as Ready" : "Document Marked as Pending",
    isNowReady ? "Saved to your student checklist. Dashboard updated." : "Document marked as pending acquisition.",
    isNowReady ? "success" : "info"
  );
};

/**
 * Initializes and updates the readiness progress bar with completed & remaining counts
 */
function initChecklistWidget() {
  updateChecklistMeter();
}

function updateChecklistMeter() {
  const checklist = storage.getDocChecklist();
  const total = typeof DOCUMENT_GUIDES !== 'undefined' ? DOCUMENT_GUIDES.length : 7;
  let readyCount = 0;

  if (typeof DOCUMENT_GUIDES !== 'undefined') {
    DOCUMENT_GUIDES.forEach(doc => {
      if (checklist[doc.id]) readyCount++;
    });
  }

  const remainingCount = total - readyCount;
  const percentage = Math.round((readyCount / total) * 100);

  const meterBar = document.getElementById('readinessProgressBar');
  const meterText = document.getElementById('readinessPercentageText');
  const countText = document.getElementById('readinessFractionText');

  if (meterBar) meterBar.style.width = `${percentage}%`;
  if (meterText) meterText.textContent = `${percentage}% Ready (${readyCount}/${total})`;
  if (countText) {
    countText.innerHTML = `<strong>${readyCount} Completed</strong> &bull; <strong>${remainingCount} Remaining</strong> out of ${total} Mandatory Documents`;
  }
}

/**
 * Print / Save Checklist action
 */
window.printDocumentChecklist = function() {
  window.print();
};
