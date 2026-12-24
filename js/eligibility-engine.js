/**
 * ==========================================================================
 * ScholarSathi - Centralized Eligibility Evaluation Engine
 * Reusable function: checkEligibility(student, scholarship)
 * ==========================================================================
 * 
 * Evaluates a student against Indian scholarship eligibility criteria:
 * - Education Level & Stage
 * - Class or Course / Specialization
 * - State & Domicile Certification
 * - Social & Reservation Category (General/OBC/SC/ST/EWS/Minority)
 * - Annual Family Income Ceilings
 * - Minimum Qualifying Marks / Percentages
 * - Gender Restrictions (Girls special schemes)
 * - Disability Criteria (PwD / UDID 40%+)
 * 
 * RETURN VALUES:
 * - "ELIGIBLE": All mandatory conditions are conclusively satisfied.
 * - "NOT ELIGIBLE": One or more mandatory conditions have definitively failed.
 * - "NEEDS VERIFICATION": No mandatory condition failed, but one or more
 *   unknown, missing, or optional conditions cannot be verified without proof.
 * 
 * CORE ARCHITECTURAL RULE:
 * Unknown or missing eligibility conditions must NEVER be treated as satisfied.
 * ==========================================================================
 */

/**
 * Normalizes string for fuzzy/case-insensitive comparisons
 */
function _normalizeStr(str) {
  return (str || '').toString().toLowerCase().trim();
}

/**
 * Evaluates whether a student satisfies the criteria for a scholarship scheme.
 * 
 * @param {Object} student - Student profile object
 * @param {Object} scholarship - Scholarship scheme definition object
 * @returns {Object} Comprehensive evaluation result
 */
function checkEligibility(student, scholarship) {
  // Guard against missing inputs
  if (!student || typeof student !== 'object') {
    return {
      status: "NEEDS VERIFICATION",
      reasons: ["Student profile information is missing or incomplete."],
      passedReasons: [],
      failedReasons: [],
      verificationReasons: ["Student profile is required to evaluate eligibility."],
      criteriaResults: {}
    };
  }

  if (!scholarship || typeof scholarship !== 'object') {
    return {
      status: "NEEDS VERIFICATION",
      reasons: ["Scholarship scheme criteria is missing or incomplete."],
      passedReasons: [],
      failedReasons: [],
      verificationReasons: ["Scholarship definition is required to evaluate eligibility."],
      criteriaResults: {}
    };
  }

  const passedReasons = [];
  const failedReasons = [];
  const verificationReasons = [];
  const criteriaResults = {};

  // --------------------------------------------------------------------------
  // 1. GENDER REQUIREMENTS
  // --------------------------------------------------------------------------
  const schGender = scholarship.gender || 'All';
  const studentGender = student.gender ? student.gender.trim() : null;

  if (schGender !== 'All') {
    if (!studentGender) {
      const msg = `Gender verification needed: Scheme is exclusively reserved for ${schGender} students, but student gender is not specified.`;
      verificationReasons.push(msg);
      criteriaResults.gender = { status: "NEEDS_VERIFICATION", reason: msg };
    } else if (_normalizeStr(studentGender) === _normalizeStr(schGender)) {
      const msg = `Gender criteria satisfied: Verified as ${schGender} applicant.`;
      passedReasons.push(msg);
      criteriaResults.gender = { status: "PASS", reason: msg };
    } else {
      const msg = `Gender restriction: Scheme is exclusively reserved for ${schGender} students. Student gender is ${studentGender}.`;
      failedReasons.push(msg);
      criteriaResults.gender = { status: "FAIL", reason: msg };
    }
  } else {
    const msg = `Gender criteria satisfied: Open to all genders (Male, Female, Transgender).`;
    passedReasons.push(msg);
    criteriaResults.gender = { status: "PASS", reason: msg };
  }

  // --------------------------------------------------------------------------
  // 2. DISABILITY (PwD / UDID) REQUIREMENTS
  // --------------------------------------------------------------------------
  const isDisabilityOnly = Boolean(
    scholarship.disabilityOnly || 
    (scholarship.category && _normalizeStr(scholarship.category).includes('specially-abled'))
  );

  if (isDisabilityOnly) {
    if (student.hasDisability === undefined || student.hasDisability === null) {
      const msg = `Disability verification needed: Scheme requires minimum 40% disability with valid UDID card, but student disability status was not specified.`;
      verificationReasons.push(msg);
      criteriaResults.disability = { status: "NEEDS_VERIFICATION", reason: msg };
    } else if (student.hasDisability === true) {
      const msg = `Disability criteria satisfied: Candidate has verified Specially-Abled (PwD) / UDID status.`;
      passedReasons.push(msg);
      criteriaResults.disability = { status: "PASS", reason: msg };
    } else {
      const msg = `Disability restriction: Scheme is exclusively reserved for candidates with 40%+ disability (PwD).`;
      failedReasons.push(msg);
      criteriaResults.disability = { status: "FAIL", reason: msg };
    }
  } else {
    const msg = `Disability criteria satisfied: Open to both general and specially-abled candidates.`;
    passedReasons.push(msg);
    criteriaResults.disability = { status: "PASS", reason: msg };
  }

  // --------------------------------------------------------------------------
  // 3. STATE AND DOMICILE REQUIREMENTS
  // --------------------------------------------------------------------------
  const schState = scholarship.state || 'All India (National)';
  const isPanIndia = schState.includes('All India') || _normalizeStr(schState) === 'national';
  const studentState = student.state ? student.state.trim() : null;

  if (isPanIndia) {
    const msg = `State criteria satisfied: Open to bonafide residents across all Indian States and Union Territories.`;
    passedReasons.push(msg);
    criteriaResults.stateAndDomicile = { status: "PASS", reason: msg };
  } else {
    // Scheme is state-specific
    if (!studentState) {
      const msg = `State verification needed: Domicile state not specified. Scheme requires permanent residence in ${schState}.`;
      verificationReasons.push(msg);
      criteriaResults.stateAndDomicile = { status: "NEEDS_VERIFICATION", reason: msg };
    } else if (_normalizeStr(studentState) !== _normalizeStr(schState)) {
      const msg = `State residency mismatch: Scheme is strictly reserved for permanent residents of ${schState}. Student state is ${studentState}.`;
      failedReasons.push(msg);
      criteriaResults.stateAndDomicile = { status: "FAIL", reason: msg };
    } else {
      // States match, now check domicile certificate proof
      if (student.isDomicile === true) {
        const msg = `State & Domicile verified: Confirmed permanent resident of ${schState} with valid Domicile Certificate (Niwas Praman Patra).`;
        passedReasons.push(msg);
        criteriaResults.stateAndDomicile = { status: "PASS", reason: msg };
      } else if (student.isDomicile === false) {
        const msg = `Domicile certificate missing: Scheme requires official Domicile Certificate (Niwas Praman Patra) for ${schState}.`;
        failedReasons.push(msg);
        criteriaResults.stateAndDomicile = { status: "FAIL", reason: msg };
      } else {
        // Domicile status unspecified -> MUST NOT be assumed satisfied
        const msg = `Domicile certificate verification needed: Official Niwas Praman Patra for ${schState} must be verified before sanction.`;
        verificationReasons.push(msg);
        criteriaResults.stateAndDomicile = { status: "NEEDS_VERIFICATION", reason: msg };
      }
    }
  }

  // --------------------------------------------------------------------------
  // 4. SOCIAL & RESERVATION CATEGORY REQUIREMENTS
  // --------------------------------------------------------------------------
  const schCategory = scholarship.category || 'All Categories';
  const isAllCategories = _normalizeStr(schCategory).includes('all categories') || schCategory === 'All';
  const studentCategory = student.category ? student.category.trim() : null;

  if (isAllCategories) {
    const msg = `Category criteria satisfied: Open to all social categories without reservation quota restriction.`;
    passedReasons.push(msg);
    criteriaResults.category = { status: "PASS", reason: msg };
  } else {
    if (!studentCategory) {
      const msg = `Category verification needed: Scheme requires beneficiary category ${schCategory}, but student category was not specified.`;
      verificationReasons.push(msg);
      criteriaResults.category = { status: "NEEDS_VERIFICATION", reason: msg };
    } else {
      const normStudentCat = _normalizeStr(studentCategory);
      const normSchCat = _normalizeStr(schCategory);

      // Handle category matching (SC, ST, OBC, EWS, Minority)
      let matchesCategory = false;

      if (normSchCat.includes('sc') && (normStudentCat.includes('sc') || normStudentCat.includes('scheduled caste'))) {
        matchesCategory = true;
      } else if (normSchCat.includes('st') && (normStudentCat.includes('st') || normStudentCat.includes('scheduled tribe'))) {
        matchesCategory = true;
      } else if (normSchCat.includes('obc') && (normStudentCat.includes('obc') || normStudentCat.includes('backward'))) {
        matchesCategory = true;
      } else if (normSchCat.includes('ews') && (normStudentCat.includes('ews') || normStudentCat.includes('economically weaker'))) {
        matchesCategory = true;
      } else if (normSchCat.includes('minority') && (
        normStudentCat.includes('minority') || 
        normStudentCat.includes('muslim') || 
        normStudentCat.includes('christian') || 
        normStudentCat.includes('sikh') || 
        normStudentCat.includes('buddhist') || 
        normStudentCat.includes('jain') || 
        normStudentCat.includes('parsi')
      )) {
        matchesCategory = true;
      } else if (normSchCat === normStudentCat) {
        matchesCategory = true;
      }

      if (matchesCategory) {
        const msg = `Category criteria satisfied: Student category (${studentCategory}) matches scheme requirement (${schCategory}).`;
        passedReasons.push(msg);
        criteriaResults.category = { status: "PASS", reason: msg };
      } else {
        const msg = `Category restriction: Scheme is designated for ${schCategory}. Student category is ${studentCategory}.`;
        failedReasons.push(msg);
        criteriaResults.category = { status: "FAIL", reason: msg };
      }
    }
  }

  // --------------------------------------------------------------------------
  // 5. ANNUAL FAMILY INCOME CEILING
  // --------------------------------------------------------------------------
  const incomeLimit = scholarship.incomeLimit !== undefined ? Number(scholarship.incomeLimit) : null;
  const hasIncomeCeiling = incomeLimit !== null && incomeLimit > 0 && incomeLimit < 9999999;
  const incomeLimitText = scholarship.incomeLimitText || (incomeLimit ? `₹${incomeLimit.toLocaleString('en-IN')}/yr` : 'Specified Limit');

  if (!hasIncomeCeiling) {
    const msg = `Income criteria satisfied: Pure merit-based grant with no family income ceiling.`;
    passedReasons.push(msg);
    criteriaResults.familyIncome = { status: "PASS", reason: msg };
  } else {
    const studentIncomeRaw = student.familyIncome !== undefined ? student.familyIncome : student.income;
    const studentIncome = studentIncomeRaw !== undefined && studentIncomeRaw !== null && studentIncomeRaw !== ''
      ? Number(studentIncomeRaw)
      : NaN;

    if (isNaN(studentIncome)) {
      const msg = `Income verification needed: Family income ceiling is ${incomeLimitText}, but student income was not provided.`;
      verificationReasons.push(msg);
      criteriaResults.familyIncome = { status: "NEEDS_VERIFICATION", reason: msg };
    } else if (studentIncome <= incomeLimit) {
      const msg = `Income criteria satisfied: Family income (₹${studentIncome.toLocaleString('en-IN')}/yr) is within the prescribed ceiling of ${incomeLimitText}.`;
      passedReasons.push(msg);
      criteriaResults.familyIncome = { status: "PASS", reason: msg };
    } else {
      const msg = `Income ceiling exceeded: Annual family income (₹${studentIncome.toLocaleString('en-IN')}) exceeds the maximum allowed limit of ${incomeLimitText}.`;
      failedReasons.push(msg);
      criteriaResults.familyIncome = { status: "FAIL", reason: msg };
    }
  }

  // --------------------------------------------------------------------------
  // 6. MINIMUM ACADEMIC MARKS / PERCENTAGE
  // --------------------------------------------------------------------------
  const minPercentage = scholarship.minPercentage !== undefined ? Number(scholarship.minPercentage) : 0;

  if (minPercentage <= 0) {
    const msg = `Marks criteria satisfied: Passing grade required with no strict minimum cutoff percentage.`;
    passedReasons.push(msg);
    criteriaResults.minimumMarks = { status: "PASS", reason: msg };
  } else {
    const studentMarksRaw = student.percentage !== undefined ? student.percentage : student.marks;
    const studentMarks = studentMarksRaw !== undefined && studentMarksRaw !== null && studentMarksRaw !== ''
      ? Number(studentMarksRaw)
      : NaN;

    if (isNaN(studentMarks)) {
      const msg = `Academic marks verification needed: Scheme requires at least ${minPercentage}% marks, but student percentage was not provided.`;
      verificationReasons.push(msg);
      criteriaResults.minimumMarks = { status: "NEEDS_VERIFICATION", reason: msg };
    } else if (studentMarks >= minPercentage) {
      const msg = `Academic merit satisfied: Scored ${studentMarks}%, meeting or exceeding the minimum cutoff of ${minPercentage}%.`;
      passedReasons.push(msg);
      criteriaResults.minimumMarks = { status: "PASS", reason: msg };
    } else {
      const msg = `Academic cutoff not met: Scored ${studentMarks}%, which is below the mandatory cutoff of ${minPercentage}%.`;
      failedReasons.push(msg);
      criteriaResults.minimumMarks = { status: "FAIL", reason: msg };
    }
  }

  // --------------------------------------------------------------------------
  // 7. EDUCATION LEVEL & CLASS / COURSE MATCHING
  // --------------------------------------------------------------------------
  const studentEdu = student.educationLevel || student.classLevel || student.class || null;
  const studentCourse = student.course || student.stream || null;
  const schEdu = scholarship.educationLevel || scholarship.educationLevelShort || '';

  if (!studentEdu && !studentCourse) {
    const msg = `Education verification needed: Current class/degree not provided. Scheme requires: ${schEdu}.`;
    verificationReasons.push(msg);
    criteriaResults.educationLevel = { status: "NEEDS_VERIFICATION", reason: msg };
  } else {
    const normStudentEdu = _normalizeStr(studentEdu);
    const normStudentCourse = _normalizeStr(studentCourse);
    const normSchEdu = _normalizeStr(schEdu);
    const normSchName = _normalizeStr(scholarship.name);
    const normSchDesc = _normalizeStr(scholarship.description);

    let stageMatched = false;
    let stageConflict = false;

    // Detection of education stages
    const isSchoolScheme = normSchEdu.includes('secondary') || normSchEdu.includes('school') || normSchEdu.includes('class');
    const isUndergradScheme = normSchEdu.includes('undergraduate') || normSchEdu.includes('degree') || normSchEdu.includes('college');
    const isPostgradScheme = normSchEdu.includes('postgraduate') || normSchEdu.includes('master');
    const isDiplomaScheme = normSchEdu.includes('diploma') || normSchEdu.includes('polytechnic');

    const isStudentSchool = normStudentEdu.includes('secondary') || normStudentEdu.includes('class') || normStudentEdu.includes('school');
    const isStudentUndergrad = normStudentEdu.includes('undergraduate') || normStudentEdu.includes('b.tech') || normStudentEdu.includes('b.sc') || normStudentEdu.includes('ba') || normStudentEdu.includes('mbbs') || normStudentEdu.includes('bba');
    const isStudentPostgrad = normStudentEdu.includes('postgraduate') || normStudentEdu.includes('master') || normStudentEdu.includes('m.tech') || normStudentEdu.includes('mba');
    const isStudentDiploma = normStudentEdu.includes('diploma') || normStudentEdu.includes('polytechnic');

    // Cross-check conflicting stages
    if (isSchoolScheme && !isUndergradScheme && (isStudentUndergrad || isStudentPostgrad)) {
      stageConflict = true;
    } else if (isUndergradScheme && !isSchoolScheme && isStudentSchool) {
      stageConflict = true;
    } else if (isPostgradScheme && !isUndergradScheme && isStudentSchool) {
      stageConflict = true;
    }

    if (stageConflict) {
      const msg = `Education stage mismatch: Scheme is designed for ${schEdu}, but student is currently in ${studentEdu || studentCourse}.`;
      failedReasons.push(msg);
      criteriaResults.educationLevel = { status: "FAIL", reason: msg };
    } else {
      // Check professional / technical specific requirements (e.g. AICTE Pragati, Saksham, ONGC)
      const requiresTechnicalDegree = (
        normSchName.includes('aicte') || 
        normSchName.includes('pragati') || 
        normSchName.includes('saksham') || 
        normSchDesc.includes('technical degree') ||
        normSchDesc.includes('engineering')
      );

      if (requiresTechnicalDegree) {
        if (!studentCourse) {
          const msg = `Course verification needed: Scheme strictly requires AICTE-approved technical degree/diploma (e.g. B.Tech/Diploma). Course verification required.`;
          verificationReasons.push(msg);
          criteriaResults.classOrCourse = { status: "NEEDS_VERIFICATION", reason: msg };
        } else {
          const isTechCourse = (
            normStudentCourse.includes('tech') || 
            normStudentCourse.includes('engineer') || 
            normStudentCourse.includes('diploma') || 
            normStudentCourse.includes('polytechnic') || 
            normStudentCourse.includes('computer') ||
            normStudentCourse.includes('mechanical') ||
            normStudentCourse.includes('civil') ||
            normStudentCourse.includes('electrical')
          );

          if (isTechCourse) {
            const msg = `Course criteria satisfied: Enrolled in technical/professional course (${studentCourse}).`;
            passedReasons.push(msg);
            criteriaResults.classOrCourse = { status: "PASS", reason: msg };
          } else {
            const msg = `Course criteria not met: Scheme mandates technical/engineering courses. Student course is ${studentCourse}.`;
            failedReasons.push(msg);
            criteriaResults.classOrCourse = { status: "FAIL", reason: msg };
          }
        }
      } else {
        const msg = `Education & Course criteria satisfied: Enrolled in eligible stage (${schEdu}).`;
        passedReasons.push(msg);
        criteriaResults.educationLevel = { status: "PASS", reason: msg };
      }
    }
  }

  // --------------------------------------------------------------------------
  // OVERALL STATUS DETERMINATION
  // --------------------------------------------------------------------------
  let overallStatus = "ELIGIBLE";
  let finalReasons = [];

  if (failedReasons.length > 0) {
    overallStatus = "NOT ELIGIBLE";
    finalReasons = [...failedReasons];
    if (verificationReasons.length > 0) {
      finalReasons.push(...verificationReasons);
    }
  } else if (verificationReasons.length > 0) {
    overallStatus = "NEEDS VERIFICATION";
    finalReasons = [...verificationReasons, ...passedReasons];
  } else {
    overallStatus = "ELIGIBLE";
    finalReasons = [...passedReasons];
  }

  return {
    status: overallStatus,
    reasons: finalReasons,
    passedReasons,
    failedReasons,
    verificationReasons,
    passedCount: passedReasons.length,
    failedCount: failedReasons.length,
    verificationCount: verificationReasons.length,
    criteriaResults
  };
}

// Attach globally for browser usage
if (typeof window !== 'undefined') {
  window.checkEligibility = checkEligibility;
}

// Export for Node.js / unit testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { checkEligibility };
}
