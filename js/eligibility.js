/**
 * ==========================================================================
 * ScholarSathi - Multi-Step Student Eligibility Checker Engine
 * Connects Multi-step Wizard to checkEligibility(student, scholarship)
 * ==========================================================================
 */

let currentStep = 1;
const totalSteps = 3;

document.addEventListener('DOMContentLoaded', () => {
  initFormPopulations();
  initStepNavigation();
  initIncomeSlider();
  prefillExistingProfile();
});

/**
 * Populates state and category dropdowns from master data
 */
function initFormPopulations() {
  const stateSelect = document.getElementById('eligState');
  if (stateSelect && typeof INDIAN_STATES !== 'undefined') {
    stateSelect.innerHTML = `<option value="">Select Your Domicile State</option>`;
    INDIAN_STATES.filter(s => !s.includes('All India')).forEach(st => {
      const opt = document.createElement('option');
      opt.value = st;
      opt.textContent = st;
      stateSelect.appendChild(opt);
    });
  }
}

/**
 * Syncs income range slider with numeric display
 */
function initIncomeSlider() {
  const slider = document.getElementById('eligIncomeRange');
  const numberInput = document.getElementById('eligIncome');

  if (slider && numberInput) {
    slider.addEventListener('input', (e) => {
      numberInput.value = e.target.value;
      updateIncomeBadge(e.target.value);
    });

    numberInput.addEventListener('input', (e) => {
      slider.value = e.target.value;
      updateIncomeBadge(e.target.value);
    });
  }
}

function updateIncomeBadge(val) {
  const badge = document.getElementById('incomeDisplayBadge');
  if (badge) {
    const amount = Number(val);
    badge.textContent = `₹${(amount / 100000).toFixed(2)} Lakhs / year`;
  }
}

/**
 * Pre-fills with saved student profile if available
 */
function prefillExistingProfile() {
  const profile = storage.getStudentProfile();
  if (!profile) return;

  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el && val !== undefined) el.value = val;
  };

  setVal('eligName', profile.name);
  setVal('eligState', profile.state);
  setVal('eligDistrict', profile.district);
  setVal('eligGender', profile.gender);
  setVal('eligClass', profile.classLevel);
  setVal('eligCourse', profile.course);
  setVal('eligMarks', profile.percentage);
  setVal('eligIncome', profile.familyIncome);
  setVal('eligIncomeRange', profile.familyIncome);
  setVal('eligCategory', profile.category);

  if (document.getElementById('eligDisability')) {
    document.getElementById('eligDisability').checked = profile.hasDisability || false;
  }
  if (document.getElementById('eligDomicile')) {
    document.getElementById('eligDomicile').checked = profile.isDomicile !== false;
  }

  updateIncomeBadge(profile.familyIncome || 250000);
}

/**
 * Initializes Next / Previous Step navigation with step validation
 */
function initStepNavigation() {
  const nextBtn1 = document.getElementById('stepNextBtn1');
  const nextBtn2 = document.getElementById('stepNextBtn2');
  const prevBtn2 = document.getElementById('stepPrevBtn2');
  const prevBtn3 = document.getElementById('stepPrevBtn3');
  const form = document.getElementById('eligibilityForm');

  if (nextBtn1) {
    nextBtn1.addEventListener('click', () => {
      if (validateStep(1)) {
        goToStep(2);
      }
    });
  }

  if (nextBtn2) {
    nextBtn2.addEventListener('click', () => {
      if (validateStep(2)) {
        goToStep(3);
      }
    });
  }

  if (prevBtn2) {
    prevBtn2.addEventListener('click', () => goToStep(1));
  }

  if (prevBtn3) {
    prevBtn3.addEventListener('click', () => goToStep(2));
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (validateStep(3)) {
        processEligibilityMatches();
      }
    });
  }
}

/**
 * Validates inputs for a given step
 */
function validateStep(step) {
  let isValid = true;

  const checkField = (id, errorMsg) => {
    const el = document.getElementById(id);
    if (!el || !el.value.trim()) {
      showFieldError(id, errorMsg);
      isValid = false;
    } else {
      clearFieldError(id);
    }
  };

  if (step === 1) {
    checkField('eligName', 'Please enter your full name.');
    checkField('eligGender', 'Please select your gender.');
    checkField('eligState', 'Please select your domicile state.');
    checkField('eligDistrict', 'Please specify your district.');
  } else if (step === 2) {
    checkField('eligClass', 'Please select your current education level.');
    checkField('eligCourse', 'Please mention your course / branch.');
    
    const marksEl = document.getElementById('eligMarks');
    const marks = parseFloat(marksEl?.value || '0');
    if (isNaN(marks) || marks < 35 || marks > 100) {
      showFieldError('eligMarks', 'Please enter valid percentage between 35% and 100%.');
      isValid = false;
    } else {
      clearFieldError('eligMarks');
    }
  } else if (step === 3) {
    checkField('eligCategory', 'Please choose your social category.');
    
    const incomeEl = document.getElementById('eligIncome');
    const income = parseFloat(incomeEl?.value || '0');
    if (isNaN(income) || income < 0) {
      showFieldError('eligIncome', 'Please enter a valid family income.');
      isValid = false;
    } else {
      clearFieldError('eligIncome');
    }
  }

  return isValid;
}

function showFieldError(fieldId, msg) {
  const field = document.getElementById(fieldId);
  if (!field) return;
  field.style.borderColor = 'var(--color-accent-red)';
  let err = field.parentElement.querySelector('.form-error');
  if (err) {
    err.textContent = msg;
    err.classList.add('visible');
  }
}

function clearFieldError(fieldId) {
  const field = document.getElementById(fieldId);
  if (!field) return;
  field.style.borderColor = '';
  let err = field.parentElement.querySelector('.form-error');
  if (err) {
    err.classList.remove('visible');
  }
}

/**
 * Navigates to given step
 */
function goToStep(step) {
  currentStep = step;

  // Toggle step panes
  document.querySelectorAll('.wizard-step-pane').forEach((pane, idx) => {
    pane.style.display = (idx + 1 === step) ? 'block' : 'none';
  });

  // Update step indicators
  const steps = document.querySelectorAll('.wizard-step');
  steps.forEach((s, idx) => {
    const sIndex = idx + 1;
    s.classList.remove('active', 'completed');
    if (sIndex === step) {
      s.classList.add('active');
    } else if (sIndex < step) {
      s.classList.add('completed');
    }
  });

  // Update progress bar line
  const progressBar = document.getElementById('wizardProgressLine');
  if (progressBar) {
    const percentage = ((step - 1) / (totalSteps - 1)) * 100;
    progressBar.style.width = `${percentage}%`;
  }

  // Scroll smoothly to form top
  document.getElementById('eligibilityWizardContainer')?.scrollIntoView({ behavior: 'smooth' });
}

/**
 * Core Evaluation: executes checkEligibility(student, scholarship) for every scheme
 */
function processEligibilityMatches() {
  const student = {
    name: document.getElementById('eligName')?.value.trim() || 'Student',
    gender: document.getElementById('eligGender')?.value || 'All',
    state: document.getElementById('eligState')?.value || '',
    district: document.getElementById('eligDistrict')?.value || '',
    hasDisability: document.getElementById('eligDisability')?.checked || false,
    classLevel: document.getElementById('eligClass')?.value || '',
    educationLevel: document.getElementById('eligClass')?.value || '',
    course: document.getElementById('eligCourse')?.value.trim() || '',
    percentage: parseFloat(document.getElementById('eligMarks')?.value || '0'),
    marks: parseFloat(document.getElementById('eligMarks')?.value || '0'),
    category: document.getElementById('eligCategory')?.value || 'General / Open',
    familyIncome: parseFloat(document.getElementById('eligIncome')?.value || '0'),
    isDomicile: document.getElementById('eligDomicile')?.checked || false
  };

  // Save student profile to localStorage
  storage.saveStudentProfile(student);

  const scholarships = storage.getScholarships();
  const evaluationResults = [];

  scholarships.forEach(scheme => {
    // Call the centralized checkEligibility function
    const result = checkEligibility(student, scheme);
    evaluationResults.push({
      scheme,
      evaluation: result
    });
  });

  // Sort: ELIGIBLE first, then NEEDS VERIFICATION, then NOT ELIGIBLE
  evaluationResults.sort((a, b) => {
    const order = { 'ELIGIBLE': 1, 'NEEDS VERIFICATION': 2, 'NOT ELIGIBLE': 3 };
    const diff = (order[a.evaluation.status] || 4) - (order[b.evaluation.status] || 4);
    if (diff !== 0) return diff;
    return (b.scheme.amountValue || 0) - (a.scheme.amountValue || 0);
  });

  renderMatchingResults(student, evaluationResults);
  showToast("Eligibility Check Complete", `Found ${evaluationResults.filter(r => r.evaluation.status === 'ELIGIBLE').length} directly eligible schemes.`, "success");
}

/**
 * Displays tailored scholarship recommendations with exact status and reasons
 */
function renderMatchingResults(student, results) {
  const wizardSection = document.getElementById('eligibilityWizardContainer');
  const resultsSection = document.getElementById('eligibilityResultsContainer');

  if (wizardSection) wizardSection.style.display = 'none';
  if (resultsSection) {
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });
  }

  const studentNameDisplay = document.getElementById('resultsStudentName');
  if (studentNameDisplay) studentNameDisplay.textContent = student.name;

  const eligibleCount = results.filter(r => r.evaluation.status === 'ELIGIBLE').length;
  const needsVerifCount = results.filter(r => r.evaluation.status === 'NEEDS VERIFICATION').length;

  const countDisplay = document.getElementById('matchCountBadge');
  if (countDisplay) {
    countDisplay.textContent = `${eligibleCount} Fully Eligible | ${needsVerifCount} Needs Verification`;
  }

  const cardsContainer = document.getElementById('matchedCardsList');
  if (!cardsContainer) return;

  if (results.length === 0) {
    cardsContainer.innerHTML = `
      <div style="text-align: center; padding: 40px; background: white; border-radius: var(--radius-xl); border: 1px dashed var(--color-gray-300);">
        <h4 style="font-size: var(--text-lg); font-weight: 700;">No Scholarship Matches Found</h4>
        <p style="color: var(--color-gray-600); margin: 8px 0 16px;">Based on your current academic & income criteria, no active schemes were found. Try updating your profile or explore all scholarships directly.</p>
        <a href="scholarships.html" class="btn btn-primary btn-sm">Browse All 500+ Schemes</a>
      </div>
    `;
    return;
  }

  const bookmarks = storage.getBookmarks();

  cardsContainer.innerHTML = results.map(item => {
    const sch = item.scheme;
    const evalData = item.evaluation;
    const isBookmarked = bookmarks.includes(sch.id);

    let statusBadgeClass = 'badge-success';
    let borderColor = 'var(--color-accent-green)';
    let reasonBg = '#f0fdf4';
    let reasonBorder = '#bbf7d0';
    let reasonColor = '#166534';

    if (evalData.status === 'NEEDS VERIFICATION') {
      statusBadgeClass = 'badge-warning';
      borderColor = 'var(--color-accent-amber)';
      reasonBg = '#fffbeb';
      reasonBorder = '#fde68a';
      reasonColor = '#92400e';
    } else if (evalData.status === 'NOT ELIGIBLE') {
      statusBadgeClass = 'badge-danger';
      borderColor = 'var(--color-accent-red)';
      reasonBg = '#fef2f2';
      reasonBorder = '#fecaca';
      reasonColor = '#991b1b';
    }

    return `
      <div class="scholarship-card animate-fade-in" style="border-left: 5px solid ${borderColor}; margin-bottom: 20px;">
        <div class="card-top">
          <div class="card-provider-info">
            <span class="badge ${statusBadgeClass}" style="font-weight: 700;">${evalData.status}</span>
            <span class="badge badge-primary">${sch.type}</span>
            <span class="card-provider-name">${sch.state}</span>
          </div>
          <button class="bookmark-btn ${isBookmarked ? 'bookmarked' : ''}" 
                  onclick="handleBookmarkToggle('${sch.id}')" 
                  title="Bookmark">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="${isBookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
            </svg>
          </button>
        </div>

        <h3 class="card-title">
          <a href="javascript:void(0)" onclick="openDetailsModal('${sch.id}')">${sch.name}</a>
        </h3>

        <!-- Exact Evaluation Reasons as required by Feature 2 -->
        <div style="background: ${reasonBg}; border: 1px solid ${reasonBorder}; border-radius: var(--radius-md); padding: 12px 14px; margin-bottom: 14px;">
          <div style="font-size: var(--text-xs); font-weight: 700; color: ${reasonColor}; margin-bottom: 4px;">
            EVALUATION BREAKDOWN & REASONS:
          </div>
          <ul style="font-size: var(--text-xs); color: ${reasonColor}; list-style-type: disc; padding-left: 18px; line-height: 1.55;">
            ${evalData.reasons.map(r => `<li>${r}</li>`).join('')}
          </ul>
        </div>

        <div class="card-details-box">
          <div>
            <div class="detail-item-title">Estimated Aid</div>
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
    `;
  }).join('');
}

/**
 * Action to edit criteria again
 */
window.restartEligibilityWizard = function() {
  const wizardSection = document.getElementById('eligibilityWizardContainer');
  const resultsSection = document.getElementById('eligibilityResultsContainer');

  if (resultsSection) resultsSection.style.display = 'none';
  if (wizardSection) {
    wizardSection.style.display = 'block';
    goToStep(1);
  }
};
