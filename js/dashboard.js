/**
 * ==========================================================================
 * ScholarSathi - Student Dashboard Controller
 * Displays Profile, Matched Schemes, Saved Bookmarks, & Application Tracking
 * ==========================================================================
 */

let studentProfile = null;

document.addEventListener('DOMContentLoaded', () => {
  loadStudentDashboard();
  initDashboardTabs();
  initEditProfileModal();
});

/**
 * Loads student profile and renders all dashboard widgets
 */
function loadStudentDashboard() {
  studentProfile = storage.getStudentProfile();

  renderProfileHeader(studentProfile);
  renderDeadlineReminders();
  renderSummaryStats();
  renderMatchedScholarships();
  renderSavedScholarships();
  renderApplicationTracker();
  renderDocumentChecklistWidget();
}

/**
 * Renders user profile card & avatar
 */
function renderProfileHeader(profile) {
  const nameEl = document.getElementById('dashStudentName');
  const subEl = document.getElementById('dashStudentCourse');
  const avatarEl = document.getElementById('dashAvatar');
  const stateEl = document.getElementById('dashStudentState');
  const catEl = document.getElementById('dashStudentCat');
  const incomeEl = document.getElementById('dashStudentIncome');

  const initial = profile.name ? profile.name.charAt(0).toUpperCase() : 'S';

  if (nameEl) nameEl.textContent = profile.name || 'Student';
  if (subEl) subEl.textContent = `${profile.course || 'Undergraduate'} | ${profile.percentage || 75}% Marks`;
  if (avatarEl) avatarEl.textContent = initial;
  if (stateEl) stateEl.textContent = profile.state || 'Pan-India';
  if (catEl) catEl.textContent = profile.category || 'General';
  if (incomeEl) {
    const inc = Number(profile.familyIncome || 250000);
    incomeEl.textContent = `₹${(inc / 100000).toFixed(2)} Lakh / yr`;
  }
}

/**
 * FEATURE 5: DEADLINE REMINDERS INSIDE DASHBOARD
 * Scans matched and saved scholarships to alert students about upcoming closing dates
 */
function renderDeadlineReminders() {
  const container = document.getElementById('dashDeadlineAlertsContainer');
  if (!container) return;

  const scholarships = storage.getScholarships();
  const bookmarks = storage.getBookmarks();
  const today = new Date();

  // Find schemes that either match student or are saved, with deadlines within 45 days
  const upcomingDeadlines = [];

  scholarships.forEach(sch => {
    const isBookmarked = bookmarks.includes(sch.id);
    let isMatch = false;

    if (typeof checkEligibility === 'function') {
      const evalResult = checkEligibility(studentProfile, sch);
      isMatch = (evalResult.status === 'ELIGIBLE' || evalResult.status === 'NEEDS VERIFICATION');
    }

    if (isBookmarked || isMatch) {
      const deadlineDate = new Date(sch.lastDate);
      const diffDays = Math.ceil((deadlineDate - today) / (1000 * 60 * 60 * 24));

      if (diffDays >= 0 && diffDays <= 45) {
        upcomingDeadlines.push({
          scheme: sch,
          diffDays,
          isBookmarked
        });
      }
    }
  });

  // Sort by urgency (fewest days left first)
  upcomingDeadlines.sort((a, b) => a.diffDays - b.diffDays);

  if (upcomingDeadlines.length === 0) {
    container.innerHTML = '';
    return;
  }

  // Render top 2 most urgent deadline alerts
  const topReminders = upcomingDeadlines.slice(0, 2);

  container.innerHTML = `
    <div style="background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%); border: 1.5px solid #fde68a; border-radius: var(--radius-xl); padding: var(--space-4) var(--space-6); box-shadow: var(--shadow-sm);">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; flex-wrap: wrap; gap: 8px;">
        <div style="display: flex; align-items: center; gap: 8px;">
          <span style="display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: #dc2626; animation: pulseDot 1.5s infinite;"></span>
          <h3 style="font-size: var(--text-base); font-weight: 800; color: #92400e; margin: 0;">
            CRITICAL APPLICATION DEADLINE REMINDERS
          </h3>
        </div>
        <span class="badge badge-warning">${topReminders.length} Closing Soon</span>
      </div>

      <div style="display: flex; flex-direction: column; gap: 10px;">
        ${topReminders.map(item => {
          const sch = item.scheme;
          const isUrgent = item.diffDays <= 15;
          const alertBadgeClass = isUrgent ? 'badge-danger' : 'badge-warning';

          return `
            <div style="background: white; border-radius: var(--radius-lg); padding: 12px 16px; border: 1px solid #fde68a; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
              <div>
                <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 2px;">
                  <span class="badge ${alertBadgeClass}">${item.diffDays} Days Remaining</span>
                  <span style="font-size: var(--text-xs); color: var(--color-gray-500); font-weight: 600;">Last Date: ${sch.lastDateFormatted || sch.lastDate}</span>
                </div>
                <div style="font-weight: 700; font-size: var(--text-sm); color: var(--color-gray-900);">
                  ${sch.name} (${sch.amount})
                </div>
                <div style="font-size: 11px; color: var(--color-gray-500); margin-top: 2px;">
                  ${item.isBookmarked ? '📌 In your Saved Scholarships' : '🎯 Direct Profile Match'} &bull; Ensure your college verification and documents are completed.
                </div>
              </div>

              <div style="display: flex; gap: 8px; flex-shrink: 0;">
                <button class="btn btn-secondary btn-sm" onclick="openDetailsModal('${sch.id}')">View Details</button>
                <button class="btn btn-primary btn-sm" onclick="openApplyConfirmationModal('${sch.id}')">Official Apply</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

/**
 * Renders Top 4 Quick Stat Cards
 */
function renderSummaryStats() {
  const scholarships = storage.getScholarships();
  const bookmarks = storage.getBookmarks();
  const applications = storage.getApplications();

  // Calculate matched count using checkEligibility
  let matched = [];
  if (typeof checkEligibility === 'function') {
    matched = scholarships.filter(s => {
      const res = checkEligibility(studentProfile, s);
      return res.status === 'ELIGIBLE' || res.status === 'NEEDS VERIFICATION';
    });
  } else {
    matched = scholarships.slice(0, 5);
  }

  const matchedCountEl = document.getElementById('statMatchedCount');
  const matchedCardEl = document.getElementById('statMatchedCardVal');
  const savedCountEl = document.getElementById('statSavedCount');
  const savedCardEl = document.getElementById('statSavedCardVal');
  const potentialAidEl = document.getElementById('statPotentialAid');
  const activeAppsEl = document.getElementById('statActiveApps');

  if (matchedCountEl) matchedCountEl.textContent = matched.length;
  if (matchedCardEl) matchedCardEl.textContent = matched.length;
  if (savedCountEl) savedCountEl.textContent = bookmarks.length;
  if (savedCardEl) savedCardEl.textContent = bookmarks.length;
  if (activeAppsEl) activeAppsEl.textContent = applications.length;

  if (potentialAidEl) {
    // Sum top 3 matching scholarships
    const topAid = matched.slice(0, 3).reduce((acc, curr) => acc + (curr.amountValue || 0), 0);
    potentialAidEl.textContent = `₹${topAid > 0 ? topAid.toLocaleString('en-IN') : '50,000'}`;
  }
}

/**
 * Tab Navigation (Matching, Saved, Applications, Documents)
 */
function initDashboardTabs() {
  const navItems = document.querySelectorAll('.dashboard-nav-item, .mobile-tab-btn');

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const tabTarget = item.dataset.tab;
      if (!tabTarget) return;

      // Update active nav button
      navItems.forEach(i => i.classList.remove('active'));
      document.querySelectorAll(`[data-tab="${tabTarget}"]`).forEach(i => i.classList.add('active'));

      // Show target tab pane
      document.querySelectorAll('.dashboard-tab-pane').forEach(pane => {
        pane.style.display = (pane.id === `tabPane-${tabTarget}`) ? 'block' : 'none';
      });
    });
  });
}

/**
 * Renders Matched Scholarships dynamically
 */
function renderMatchedScholarships() {
  const container = document.getElementById('dashMatchedList');
  if (!container) return;

  const scholarships = storage.getScholarships();
  const bookmarks = storage.getBookmarks();

  // Evaluate every scholarship using checkEligibility
  const matched = [];
  scholarships.forEach(s => {
    const evalResult = typeof checkEligibility === 'function' 
      ? checkEligibility(studentProfile, s)
      : { status: 'ELIGIBLE', reasons: ['Matches profile'] };

    if (evalResult.status === 'ELIGIBLE' || evalResult.status === 'NEEDS VERIFICATION') {
      matched.push({
        scheme: s,
        evaluation: evalResult
      });
    }
  });

  if (matched.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 40px; background: white; border-radius: var(--radius-xl); border: 1px dashed var(--color-gray-300);">
        <h4 style="font-weight: 700; font-size: var(--text-lg); color: var(--color-gray-900);">No Exact Matches Based on Current Profile</h4>
        <p style="color: var(--color-gray-600); margin: 6px 0 16px; font-size: var(--text-sm);">Try updating your profile details (marks, category, income) or explore all scholarships.</p>
        <button class="btn btn-primary btn-sm" onclick="openEditProfileModal()">Update My Profile</button>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="grid grid-cols-1" style="gap: 16px;">
      ${matched.map(item => {
        const sch = item.scheme;
        const evalData = item.evaluation;
        const isBookmarked = bookmarks.includes(sch.id);

        let badgeClass = 'badge-success';
        let borderLeftColor = 'var(--color-accent-green)';
        if (evalData.status === 'NEEDS VERIFICATION') {
          badgeClass = 'badge-warning';
          borderLeftColor = 'var(--color-accent-amber)';
        }

        return `
          <div class="scholarship-card animate-fade-in" style="flex-direction: column; border-left: 5px solid ${borderLeftColor};">
            <div class="card-top">
              <div class="card-provider-info">
                <span class="badge ${badgeClass}" style="font-weight: 700;">${evalData.status}</span>
                <span class="badge badge-primary">${sch.type}</span>
                <span class="card-provider-name">${sch.state}</span>
              </div>
              <button class="bookmark-btn ${isBookmarked ? 'bookmarked' : ''}" 
                      onclick="handleDashboardBookmarkToggle('${sch.id}')" 
                      title="Bookmark">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="${isBookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                </svg>
              </button>
            </div>

            <h3 class="card-title">
              <a href="javascript:void(0)" onclick="openDetailsModal('${sch.id}')">${sch.name}</a>
            </h3>

            <!-- Why Eligible -->
            <div style="font-size: var(--text-xs); color: var(--color-gray-700); background: #f8fafc; padding: 10px 12px; border-radius: var(--radius-md); margin-bottom: 12px; border-left: 3px solid ${borderLeftColor};">
              <strong>Evaluation Summary:</strong> ${evalData.reasons[0] || 'Matches your academic and income profile.'}
            </div>

            <div class="card-details-box">
              <div>
                <div class="detail-item-title">Benefit Amount</div>
                <div class="detail-item-value">${sch.amount}</div>
              </div>
              <div>
                <div class="detail-item-title">Application Deadline</div>
                <div class="detail-item-value deadline">${sch.lastDateFormatted || sch.lastDate}</div>
              </div>
            </div>

            <div class="card-actions">
              <button class="btn btn-secondary btn-sm" onclick="openDetailsModal('${sch.id}')">View Details & Documents</button>
              <button class="btn btn-primary btn-sm" onclick="openApplyConfirmationModal('${sch.id}')">Apply on Official Portal</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

/**
 * FEATURE 4: Renders Saved Bookmarks Tab with functional removal
 */
function renderSavedScholarships() {
  const container = document.getElementById('dashSavedList');
  if (!container) return;

  const bookmarkIds = storage.getBookmarks();
  const allSch = storage.getScholarships();
  const saved = allSch.filter(s => bookmarkIds.includes(s.id));

  const savedCountBadge = document.getElementById('dashSavedCountBadge');
  if (savedCountBadge) savedCountBadge.textContent = `${saved.length} Saved`;

  if (saved.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 40px; background: white; border-radius: var(--radius-xl); border: 1px dashed var(--color-gray-300);">
        <h4 style="font-weight: 700; font-size: var(--text-lg); color: var(--color-gray-900);">No Saved Scholarships Yet</h4>
        <p style="color: var(--color-gray-600); margin: 6px 0 16px; font-size: var(--text-sm);">Bookmark scholarships from the search directory to keep track of their deadlines and documents here.</p>
        <a href="scholarships.html" class="btn btn-primary btn-sm">Explore Scholarships Directory</a>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="grid grid-cols-1" style="gap: 16px;">
      ${saved.map(sch => `
        <div class="scholarship-card animate-fade-in" data-id="${sch.id}">
          <div class="card-top">
            <div class="card-provider-info">
              <span class="badge badge-primary">${sch.type}</span>
              <span class="card-provider-name">${sch.state}</span>
            </div>
            <!-- Functional Remove Button -->
            <button class="btn btn-secondary btn-sm" onclick="handleDashboardRemoveSaved('${sch.id}')" title="Remove Bookmark">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
              Remove Saved
            </button>
          </div>

          <h3 class="card-title">
            <a href="javascript:void(0)" onclick="openDetailsModal('${sch.id}')">${sch.name}</a>
          </h3>

          <div class="card-details-box">
            <div>
              <div class="detail-item-title">Amount</div>
              <div class="detail-item-value">${sch.amount}</div>
            </div>
            <div>
              <div class="detail-item-title">Closing Date</div>
              <div class="detail-item-value deadline">${sch.lastDateFormatted || sch.lastDate}</div>
            </div>
          </div>

          <div class="card-actions">
            <button class="btn btn-secondary btn-sm" onclick="openDetailsModal('${sch.id}')">View Details & Documents</button>
            <button class="btn btn-primary btn-sm" onclick="openApplyConfirmationModal('${sch.id}')">Official Apply</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

/**
 * Bookmark toggle inside dashboard
 */
window.handleDashboardBookmarkToggle = function(id) {
  const isAdded = storage.toggleBookmark(id);
  showToast(
    isAdded ? "Saved to Bookmarks" : "Removed Bookmark",
    isAdded ? "Scholarship added to your saved list." : "Scholarship removed from your saved list.",
    isAdded ? "success" : "info"
  );
  renderSummaryStats();
  renderMatchedScholarships();
  renderSavedScholarships();
  renderDeadlineReminders();
  if (typeof initBookmarksBadge === 'function') initBookmarksBadge();
};

window.handleDashboardRemoveSaved = function(id) {
  storage.removeBookmark(id);
  showToast("Removed from Saved", "Scholarship removed from your saved list.", "info");
  renderSummaryStats();
  renderSavedScholarships();
  renderDeadlineReminders();
  if (typeof initBookmarksBadge === 'function') initBookmarksBadge();
};

/**
 * FEATURE 5: APPLICATION TRACKER & DESCRIPTIVE STATUS MESSAGES
 */
function renderApplicationTracker() {
  const container = document.getElementById('dashApplicationList');
  if (!container) return;

  const applications = storage.getApplications();

  if (applications.length === 0) {
    container.innerHTML = `<p style="color:var(--color-gray-500); padding:20px;">No active applications found.</p>`;
    return;
  }

  container.innerHTML = applications.map(app => {
    const steps = [
      { name: "Application Submitted", date: app.appliedDate },
      { name: "College Verification", date: app.statusStep >= 2 ? "Verified" : "Pending" },
      { name: "District Officer Review", date: app.statusStep >= 3 ? "Approved" : "In Progress" },
      { name: "State Sanction Order", date: app.statusStep >= 4 ? "Sanctioned" : "Pending" },
      { name: "DBT Payment Disbursed", date: app.statusStep >= 5 ? "Disbursed" : "Pending" }
    ];

    return `
      <div class="timeline-card" style="margin-bottom: 24px;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px; margin-bottom:14px;">
          <div>
            <span class="badge badge-primary" style="margin-bottom:6px;">Application No: ${app.applicationNo}</span>
            <h3 style="font-size: var(--text-lg); font-weight: 700; color: var(--color-gray-900);">${app.scholarshipName}</h3>
            <p style="font-size: var(--text-xs); color: var(--color-gray-500);">
              Submitted on ${app.appliedDate} &bull; Expected Grant: <strong>${app.amount}</strong> &bull; Portal: ${app.portal || 'National Portal'}
            </p>
          </div>
          <span class="badge badge-warning" style="font-size: var(--text-sm); font-weight: 700;">${app.status}</span>
        </div>

        <!-- Descriptive Application Status Message as required by Feature 5 -->
        <div style="background: var(--color-primary-25); border: 1px solid var(--color-primary-100); border-radius: var(--radius-md); padding: 12px 14px; margin-bottom: 16px;">
          <div style="font-size: var(--text-xs); font-weight: 700; color: var(--color-primary-800); margin-bottom: 2px;">
            LATEST APPLICATION STATUS UPDATE:
          </div>
          <div style="font-size: var(--text-sm); color: var(--color-gray-700); line-height: 1.5;">
            ${app.statusMessage || `Your application is currently at stage: ${app.status}. Please check your registered email for portal OTP alerts.`}
          </div>
        </div>

        <!-- Timeline Stepper -->
        <div class="timeline-tracker">
          ${steps.map((st, idx) => {
            let nodeClass = '';
            const stepNum = idx + 1;
            if (stepNum < app.statusStep) nodeClass = 'completed';
            else if (stepNum === app.statusStep) nodeClass = 'current';

            return `
              <div class="timeline-node ${nodeClass}">
                <div class="timeline-dot">
                  ${nodeClass === 'completed' ? '✓' : stepNum}
                </div>
                <div class="timeline-info">
                  <div class="timeline-step-name">${st.name}</div>
                  <div class="timeline-step-date">${st.date}</div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }).join('');
}

/**
 * FEATURE 3: DOCUMENT CHECKLIST IN DASHBOARD
 * Shows checkboxes, completed & remaining counts, progress bar, and explains where every document can be obtained
 */
function renderDocumentChecklistWidget() {
  const container = document.getElementById('dashDocChecklistContainer');
  const progressWrapper = document.getElementById('dashDocProgressWrapper');
  if (!container) return;

  const checklist = storage.getDocChecklist();
  const docs = typeof DOCUMENT_GUIDES !== 'undefined' ? DOCUMENT_GUIDES : [];
  const total = docs.length;

  let completedCount = 0;
  docs.forEach(d => {
    if (checklist[d.id]) completedCount++;
  });

  const remainingCount = total - completedCount;
  const percentage = total > 0 ? Math.round((completedCount / total) * 100) : 0;

  // Render Progress Bar and Counts in Dashboard
  if (progressWrapper) {
    progressWrapper.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; flex-wrap: wrap; gap: 8px;">
        <span style="font-size: var(--text-sm); font-weight: 700; color: var(--color-gray-900);">
          Overall Document Readiness Progress
        </span>
        <span class="badge ${percentage === 100 ? 'badge-success' : 'badge-primary'}">
          ${completedCount} Completed &bull; ${remainingCount} Remaining (${percentage}%)
        </span>
      </div>
      <div style="width: 100%; height: 8px; background: var(--color-gray-100); border-radius: var(--radius-full); overflow: hidden;">
        <div style="width: ${percentage}%; height: 100%; background: linear-gradient(90deg, var(--color-primary-500), var(--color-accent-green)); transition: width 0.3s ease;"></div>
      </div>
    `;
  }

  // Render Checkbox Items with Where to Obtain Explanation
  container.innerHTML = docs.map(doc => {
    const isReady = !!checklist[doc.id];
    const sourceInfo = storage.resolveDocSource(doc.id);

    return `
      <div class="checklist-item ${isReady ? 'ready' : ''}" style="flex-direction: column; align-items: stretch; gap: 8px; padding: 14px 16px;">
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px;">
          <div class="checklist-left" style="gap: 12px;">
            <input type="checkbox" id="dash-check-${doc.id}" ${isReady ? 'checked' : ''} 
                   onchange="handleDashDocToggle('${doc.id}')" 
                   style="width: 18px; height: 18px; accent-color: var(--color-primary-600); cursor: pointer;"
                   aria-label="Toggle document ready">
            <div>
              <label for="dash-check-${doc.id}" class="checklist-title" style="cursor: pointer; font-size: var(--text-sm); font-weight: 700;">
                ${doc.name}
              </label>
              <div class="checklist-meta">${doc.issuingAuthority}</div>
            </div>
          </div>
          <span class="badge ${isReady ? 'badge-success' : 'badge-neutral'}">
            ${isReady ? '✓ Ready' : 'Pending'}
          </span>
        </div>

        <!-- Where to Obtain Explanation as required by Feature 3 -->
        <div style="font-size: 11px; color: var(--color-gray-600); padding-left: 30px; border-top: 1px dashed var(--color-gray-200); padding-top: 6px; margin-top: 2px;">
          <strong style="color: var(--color-primary-700);">Where to Obtain:</strong> ${sourceInfo.whereToObtain}
        </div>
      </div>
    `;
  }).join('');
}

/**
 * Checkbox toggle action in Dashboard
 */
window.handleDashDocToggle = function(docId) {
  const isNowReady = storage.toggleDocChecklistItem(docId);
  renderDocumentChecklistWidget();
  showToast(
    isNowReady ? "Document Marked as Ready" : "Document Marked as Pending",
    isNowReady ? "Saved to your student profile." : "Marked as pending.",
    isNowReady ? "success" : "info"
  );
};

/**
 * Modal to Edit Student Profile
 */
function initEditProfileModal() {
  const modal = document.getElementById('editProfileModal');
  const form = document.getElementById('editProfileForm');
  if (!modal || !form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const updatedProfile = {
      name: document.getElementById('editProfileName')?.value.trim() || studentProfile.name,
      course: document.getElementById('editProfileCourse')?.value.trim() || studentProfile.course,
      state: document.getElementById('editProfileState')?.value || studentProfile.state,
      category: document.getElementById('editProfileCategory')?.value || studentProfile.category,
      familyIncome: parseFloat(document.getElementById('editProfileIncome')?.value || studentProfile.familyIncome),
      percentage: parseFloat(document.getElementById('editProfileMarks')?.value || studentProfile.percentage),
      marks: parseFloat(document.getElementById('editProfileMarks')?.value || studentProfile.percentage)
    };

    storage.saveStudentProfile(updatedProfile);
    closeModal('editProfileModal');
    showToast("Profile Updated", "Your student profile and eligibility matches have been refreshed.", "success");
    loadStudentDashboard();
  });
}

window.openEditProfileModal = function() {
  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el && val !== undefined) el.value = val;
  };

  setVal('editProfileName', studentProfile.name);
  setVal('editProfileCourse', studentProfile.course);
  setVal('editProfileState', studentProfile.state);
  setVal('editProfileCategory', studentProfile.category);
  setVal('editProfileIncome', studentProfile.familyIncome);
  setVal('editProfileMarks', studentProfile.percentage);

  openModal('editProfileModal');
};
