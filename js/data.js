/**
 * ==========================================================================
 * ScholarSathi - Initial Seed Data & Constant Definitions
 * Authentic Indian Scholarships, Document Guides, and Master Data
 * ==========================================================================
 */

// List of Indian States & Union Territories
const INDIAN_STATES = [
  "All India (National)",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Delhi (NCT)",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal"
];

// Education Levels Master List
const EDUCATION_LEVELS = [
  "School (Class 1 to 8)",
  "Secondary (Class 9 & 10)",
  "Higher Secondary (Class 11 & 12)",
  "Diploma / Polytechnic",
  "Undergraduate (General - BA/B.Sc/B.Com)",
  "Undergraduate (Professional - B.Tech/MBBS/BBA/Law)",
  "Postgraduate (General & Professional)",
  "Ph.D. / Research / Post-Doctoral"
];

// Social & Economic Categories
const SOCIAL_CATEGORIES = [
  "General / Open",
  "OBC (Other Backward Classes)",
  "SC (Scheduled Caste)",
  "ST (Scheduled Tribe)",
  "EWS (Economically Weaker Section)",
  "Minority (Muslim, Christian, Sikh, Buddhist, Jain, Parsi)",
  "Specially-Abled (PwD / 40%+ Disability)"
];

// 20+ Realistic, Authentic Indian Scholarship Schemes
const DEFAULT_SCHOLARSHIPS = [
  {
    id: "sch-001",
    name: "Central Sector Scheme of Scholarship for College and University Students (PM-USP)",
    provider: "Department of Higher Education, Ministry of Education (Govt. of India)",
    type: "Central Government",
    state: "All India (National)",
    educationLevel: "Undergraduate (Professional - B.Tech/MBBS/BBA/Law)",
    educationLevelShort: "Undergraduate",
    category: "All Categories",
    gender: "All",
    amount: "₹12,000 - ₹20,000 / year",
    amountValue: 20000,
    lastDate: "2026-12-15",
    lastDateFormatted: "15 Dec 2026",
    incomeLimit: 450000,
    incomeLimitText: "Below ₹4.5 Lakh / year",
    minPercentage: 80,
    disabilityOnly: false,
    featured: true,
    description: "Financial assistance to meritorious students from low-income families to meet day-to-day college expenses while pursuing higher professional or general undergraduate courses.",
    eligibilityCriteria: [
      "Above 80th percentile of successful candidates in Class 12 board exams.",
      "Pursuing regular (not distance) undergraduate or professional course.",
      "Annual gross parental/family income does not exceed ₹4,50,000 per annum.",
      "Not availing any other government scholarship or fee reimbursement."
    ],
    requiredDocuments: [
      "Class 12 Passing Marksheet",
      "Valid Income Certificate issued by competent Revenue Officer",
      "Aadhaar Card linked to Bank Account (DBT seeded)",
      "College Admission Fee Receipt & Bonafide Certificate",
      "Bank Account Passbook (Student's single account)"
    ],
    applicationProcess: "Apply online via the National Scholarship Portal (NSP). Register with OTR (One Time Registration), choose Higher Education department, complete form, upload docs, and institute will verify.",
    officialUrl: "https://scholarships.gov.in/"
  },
  {
    id: "sch-002",
    name: "AICTE Pragati Scholarship for Girl Students (Degree & Diploma)",
    provider: "All India Council for Technical Education (AICTE)",
    type: "Central Government",
    state: "All India (National)",
    educationLevel: "Undergraduate (Professional - B.Tech/MBBS/BBA/Law)",
    educationLevelShort: "Undergraduate / Diploma",
    category: "All Categories",
    gender: "Female",
    amount: "₹50,000 / year",
    amountValue: 50000,
    lastDate: "2026-11-30",
    lastDateFormatted: "30 Nov 2026",
    incomeLimit: 800000,
    incomeLimitText: "Below ₹8.0 Lakh / year",
    minPercentage: 60,
    disabilityOnly: false,
    featured: true,
    description: "Aiming to empower women by providing financial aid of ₹50,000 per year towards tuition and computer/books purchases to girl students pursuing technical degrees or diplomas in AICTE-approved institutions.",
    eligibilityCriteria: [
      "Only female students admitted to 1st year or 2nd year (lateral entry) of technical degree/diploma program.",
      "Admitted via centralized merit admission process in an AICTE-approved college.",
      "Maximum of two girl children per family eligible.",
      "Annual family income must not exceed ₹8,00,000."
    ],
    requiredDocuments: [
      "Class 10 and 12 / ITI Marksheet",
      "Admission letter issued by Directorate of Technical Education",
      "Tuition Fee receipt for current academic year",
      "Valid Income Certificate from Tehsildar / SDO",
      "Family declaration certificate for number of girl children",
      "Aadhaar seeded bank account passbook"
    ],
    applicationProcess: "Register on National Scholarship Portal (NSP), select AICTE Schemes, submit college verification documents.",
    officialUrl: "https://www.aicte-india.org/schemes/students-development-schemes/pragati-saksham"
  },
  {
    id: "sch-003",
    name: "Post-Matric Scholarship Scheme for Minorities",
    provider: "Ministry of Minority Affairs (Govt. of India)",
    type: "Central Government",
    state: "All India (National)",
    educationLevel: "Higher Secondary (Class 11 & 12)",
    educationLevelShort: "Class 11-12 & Above",
    category: "Minority (Muslim, Christian, Sikh, Buddhist, Jain, Parsi)",
    gender: "All",
    amount: "₹10,000 / year + Admission Fees",
    amountValue: 15000,
    lastDate: "2026-12-31",
    lastDateFormatted: "31 Dec 2026",
    incomeLimit: 200000,
    incomeLimitText: "Below ₹2.0 Lakh / year",
    minPercentage: 50,
    disabilityOnly: false,
    featured: true,
    description: "Encourages students from six notified religious minority communities to pursue higher secondary, vocational, technical, or university courses by supporting tuition fees and maintenance allowance.",
    eligibilityCriteria: [
      "Belongs to Muslim, Christian, Sikh, Buddhist, Jain, or Parsi community.",
      "Scored at least 50% marks or equivalent grade in the previous final examination.",
      "Annual family income from all sources does not exceed ₹2,00,000 per year.",
      "Enrolled in a recognized government or private school/college/university."
    ],
    requiredDocuments: [
      "Self-declaration / Affidavit of Minority Community status",
      "Previous Class passing marksheet",
      "Official Income Certificate issued by Revenue Authority",
      "Current Year Institutional Fee Receipt",
      "Aadhaar Number and Bank details"
    ],
    applicationProcess: "Apply through National Scholarship Portal (NSP) under Ministry of Minority Affairs section.",
    officialUrl: "https://scholarships.gov.in/"
  },
  {
    id: "sch-004",
    name: "Post Matric Scholarship for SC Students",
    provider: "Ministry of Social Justice & Empowerment",
    type: "Central Government",
    state: "All India (National)",
    educationLevel: "Undergraduate (General - BA/B.Sc/B.Com)",
    educationLevelShort: "Post-Matric / College",
    category: "SC (Scheduled Caste)",
    gender: "All",
    amount: "Full Tuition Reimbursement + Up to ₹13,500/year allowance",
    amountValue: 65000,
    lastDate: "2027-01-31",
    lastDateFormatted: "31 Jan 2027",
    incomeLimit: 250000,
    incomeLimitText: "Below ₹2.5 Lakh / year",
    minPercentage: 40,
    disabilityOnly: false,
    featured: false,
    description: "Comprehensive scholarship covering complete compulsory non-refundable fees (tuition, library, exam fees) along with monthly living allowance for Scheduled Caste students studying beyond Class 10.",
    eligibilityCriteria: [
      "Belongs to Scheduled Caste (SC) category.",
      "Pursuing post-matriculation or post-secondary courses recognized by state/central govt.",
      "Family income from all sources must not exceed ₹2.5 Lakh per annum.",
      "Applicant must not be repeating the same class/stage."
    ],
    requiredDocuments: [
      "Caste Certificate issued by designated Tehsildar or District Magistrate",
      "Income Certificate (Current Financial Year)",
      "Domicile Certificate",
      "Aadhaar Card",
      "Fee receipt and Bonafide from college"
    ],
    applicationProcess: "Applied via respective State Scholarship Portals (e.g. MahaDBT, UP Scholarship, Oasis) or NSP with Direct Benefit Transfer (DBT).",
    officialUrl: "https://socialjustice.gov.in/"
  },
  {
    id: "sch-005",
    name: "National Means-cum-Merit Scholarship Scheme (NMMSS)",
    provider: "Department of School Education & Literacy, MoE",
    type: "Central Government",
    state: "All India (National)",
    educationLevel: "Secondary (Class 9 & 10)",
    educationLevelShort: "Class 9 to 12",
    category: "All Categories",
    gender: "All",
    amount: "₹12,000 / year (₹1,000 per month)",
    amountValue: 12000,
    lastDate: "2026-11-25",
    lastDateFormatted: "25 Nov 2026",
    incomeLimit: 350000,
    incomeLimitText: "Below ₹3.5 Lakh / year",
    minPercentage: 55,
    disabilityOnly: false,
    featured: true,
    description: "Aims to arrest dropouts at class 8 and encourage meritorious underprivileged students to complete secondary and higher secondary education up to class 12.",
    eligibilityCriteria: [
      "Studying in government, local body, or government-aided school in Class 8.",
      "Must score minimum 55% marks (50% for SC/ST) in Class 7 annual exam.",
      "Qualified in the State-level NMMS selection test (MAT & SAT).",
      "Annual parental income from all sources should not exceed ₹3,50,000."
    ],
    requiredDocuments: [
      "Class 7 & Class 8 progress reports",
      "Income Certificate from competent government officer",
      "NMMS Examination Admit Card / Result Sheet",
      "Bank Account details (Joint account with parents or single)",
      "Aadhaar Card"
    ],
    applicationProcess: "State SCERT conducts the NMMS exam. Qualified candidates register on the National Scholarship Portal (NSP).",
    officialUrl: "https://www.education.gov.in/scholarships-education-loan-0"
  },
  {
    id: "sch-006",
    name: "Reliance Foundation Undergraduate Scholarships",
    provider: "Reliance Foundation (CSR Initiative)",
    type: "Private / CSR",
    state: "All India (National)",
    educationLevel: "Undergraduate (General - BA/B.Sc/B.Com)",
    educationLevelShort: "Undergraduate (All Streams)",
    category: "All Categories",
    gender: "All",
    amount: "Up to ₹2,00,000 over course duration",
    amountValue: 200000,
    lastDate: "2026-12-10",
    lastDateFormatted: "10 Dec 2026",
    incomeLimit: 1500000,
    incomeLimitText: "Household income below ₹15 Lakh (Preference below ₹2.5L)",
    minPercentage: 60,
    disabilityOnly: false,
    featured: true,
    description: "Supports up to 5,000 meritorious undergraduate students each year across all streams in India with generous grants, mentorship, and leadership development programs.",
    eligibilityCriteria: [
      "First-year full-time undergraduate students in any recognized degree course.",
      "Scored at least 60% in Class 12 board examination.",
      "Household income up to ₹15 Lakhs (preference given to income under ₹2.5 Lakhs).",
      "Indian citizenship required."
    ],
    requiredDocuments: [
      "Class 10 and 12 Board Marksheets",
      "College Admission Proof & Bonafide Certificate",
      "Household Income Certificate or ITR acknowledgment",
      "Identity Proof (Aadhaar / Voter ID / Passport)",
      "Two passport-sized photographs"
    ],
    applicationProcess: "Complete the online application on the official Reliance Foundation portal, take the mandatory online aptitude test, followed by shortlist selection.",
    officialUrl: "https://www.reliancefoundation.org/"
  },
  {
    id: "sch-007",
    name: "Kotak Kanya Scholarship",
    provider: "Kotak Education Foundation",
    type: "Private / CSR",
    state: "All India (National)",
    educationLevel: "Undergraduate (Professional - B.Tech/MBBS/BBA/Law)",
    educationLevelShort: "Professional Degree (Girls)",
    category: "All Categories",
    gender: "Female",
    amount: "₹1,50,000 / year",
    amountValue: 150000,
    lastDate: "2026-12-20",
    lastDateFormatted: "20 Dec 2026",
    incomeLimit: 600000,
    incomeLimitText: "Below ₹6.0 Lakh / year",
    minPercentage: 85,
    disabilityOnly: false,
    featured: true,
    description: "Substantial financial assistance of ₹1.5 Lakh per year until graduation for meritorious girl students from economically disadvantaged backgrounds pursuing professional degree courses.",
    eligibilityCriteria: [
      "Meritorious girl students pursuing 1st year professional graduation courses (Engineering, MBBS, Architecture, Design, Integrated LLB, etc.).",
      "Scored 85% or above marks in Class 12 Board examination.",
      "Annual family income must be below ₹6,00,000 from all sources.",
      "Open to girl students across India."
    ],
    requiredDocuments: [
      "Class 10 and 12 Marksheets",
      "Income Certificate from Tehsildar / ITR Copy / Salary slips",
      "College admission letter & fee receipt",
      "Entrance exam scorecard (JEE, NEET, CLAT, etc.)",
      "Bank passbook copy of the student"
    ],
    applicationProcess: "Submit application on the Buddy4Study Kotak Kanya portal, upload genuine income documents, followed by telephonic and panel interview.",
    officialUrl: "https://kotak.kotakeducation.org/"
  },
  {
    id: "sch-008",
    name: "UP Post-Matric Scholarship & Fee Reimbursement (Dashmottar)",
    provider: "Social Welfare Department, Government of Uttar Pradesh",
    type: "State Government",
    state: "Uttar Pradesh",
    educationLevel: "Undergraduate (Professional - B.Tech/MBBS/BBA/Law)",
    educationLevelShort: "Post-Matric (UP Students)",
    category: "All Categories",
    gender: "All",
    amount: "Full Fee Reimbursement + Maintenance Allowance (₹20,000 - ₹55,000)",
    amountValue: 50000,
    lastDate: "2026-12-30",
    lastDateFormatted: "30 Dec 2026",
    incomeLimit: 250000,
    incomeLimitText: "Below ₹2.5 Lakh (SC/ST) or ₹2.0 Lakh (Gen/OBC/Minority)",
    minPercentage: 50,
    disabilityOnly: false,
    featured: true,
    description: "Uttar Pradesh government flagship scholarship reimbursing 100% tuition fees along with living allowance for all UP domicile students enrolled in intermediate, diploma, graduation, and PG.",
    eligibilityCriteria: [
      "Must hold a valid Uttar Pradesh Domicile (Niwas Praman Patra).",
      "Enrolled in a recognized UP institution or verified national university.",
      "Family annual income below ₹2,50,000 for SC/ST and below ₹2,00,000 for General, OBC, and Minorities.",
      "Aadhaar biometric authentication and NPCI bank account mapping mandatory."
    ],
    requiredDocuments: [
      "UP Domicile Certificate (Niwas Praman Patra)",
      "Income Certificate with verified application number",
      "Caste Certificate (Jati Praman Patra) for reserved categories",
      "College Fee Receipt & Non-refundable fee breakdown",
      "Aadhaar seeded bank account passbook"
    ],
    applicationProcess: "Register on UP Scholarship portal (scholarship.up.gov.in), fill registration, submit hard copy to institution for college nod, then district welfare approval.",
    officialUrl: "https://scholarship.up.gov.in/"
  },
  {
    id: "sch-009",
    name: "MahaDBT Rajarshi Chhatrapati Shahu Maharaj Shikshan Shulkh Shishyavrutti Yojna (EBC)",
    provider: "Directorate of Higher Education, Government of Maharashtra",
    type: "State Government",
    state: "Maharashtra",
    educationLevel: "Undergraduate (General - BA/B.Sc/B.Com)",
    educationLevelShort: "Degree & Professional (Maharashtra)",
    category: "EWS (Economically Weaker Section)",
    gender: "All",
    amount: "50% Tuition & Exam Fee Reimbursement",
    amountValue: 45000,
    lastDate: "2027-01-15",
    lastDateFormatted: "15 Jan 2027",
    incomeLimit: 800000,
    incomeLimitText: "Below ₹8.0 Lakh / year",
    minPercentage: 50,
    disabilityOnly: false,
    featured: false,
    description: "Financial assistance reimbursing 50% of the tuition fees and examination fees for students from Economically Backward Classes (EBC) in Maharashtra admitted through CAP rounds.",
    eligibilityCriteria: [
      "Domicile of Maharashtra State is mandatory.",
      "Admitted through Centralized Admission Process (CAP) in approved degree/diploma.",
      "Family annual income up to ₹8,00,000.",
      "Maximum of two children per family for professional courses."
    ],
    requiredDocuments: [
      "Maharashtra Domicile Certificate",
      "Tahsildar issued Income Certificate of previous financial year",
      "CAP Allotment Letter",
      "Ration card to verify number of children in family",
      "College Fee Receipt"
    ],
    applicationProcess: "Register on MahaDBT Portal (mahadbt.maharashtra.gov.in) using Aadhaar biometric/OTP, select DHE schemes and submit.",
    officialUrl: "https://mahadbt.maharashtra.gov.in/"
  },
  {
    id: "sch-010",
    name: "AICTE Saksham Scholarship Scheme for Specially-Abled (PwD) Students",
    provider: "All India Council for Technical Education (AICTE)",
    type: "Central Government",
    state: "All India (National)",
    educationLevel: "Undergraduate (Professional - B.Tech/MBBS/BBA/Law)",
    educationLevelShort: "Technical Degree / Diploma",
    category: "Specially-Abled (PwD / 40%+ Disability)",
    gender: "All",
    amount: "₹50,000 / year",
    amountValue: 50000,
    lastDate: "2026-11-30",
    lastDateFormatted: "30 Nov 2026",
    incomeLimit: 800000,
    incomeLimitText: "Below ₹8.0 Lakh / year",
    minPercentage: 50,
    disabilityOnly: true,
    featured: true,
    description: "Encourages and supports specially-abled students with not less than 40% disability to pursue technical education in AICTE-approved institutions with ₹50,000 annual scholarship.",
    eligibilityCriteria: [
      "Specially-abled student having disability of not less than 40%.",
      "Admitted to 1st year of Degree/Diploma course in an AICTE approved institution.",
      "Annual family income should not exceed ₹8,00,000.",
      "Holding valid UDID card or competent Medical Board Certificate."
    ],
    requiredDocuments: [
      "Disability Certificate issued by Competent Authority / UDID Card",
      "Class 10 and 12 Passing Marksheet",
      "Admission letter issued by Directorate of Technical Education",
      "Tuition Fee receipt for current academic year",
      "Income Certificate from Tehsildar / SDO"
    ],
    applicationProcess: "Submit application on the National Scholarship Portal (NSP) under AICTE Schemes, verified by Institute Nodal Officer.",
    officialUrl: "https://www.aicte-india.org/"
  },
  {
    id: "sch-011",
    name: "HDFC Bank Parivartan's Badhte Kadam Scholarship",
    provider: "HDFC Bank (CSR Initiative)",
    type: "Private / CSR",
    state: "All India (National)",
    educationLevel: "Undergraduate (General - BA/B.Sc/B.Com)",
    educationLevelShort: "School & College Students",
    category: "All Categories",
    gender: "All",
    amount: "Up to ₹1,00,000 / year",
    amountValue: 100000,
    lastDate: "2026-12-05",
    lastDateFormatted: "05 Dec 2026",
    incomeLimit: 600000,
    incomeLimitText: "Below ₹6.0 Lakh / year",
    minPercentage: 60,
    disabilityOnly: false,
    featured: true,
    description: "Supports students from economically challenged backgrounds who have faced crisis (loss of parent, medical emergency, job loss) to ensure their education continues uninterrupted.",
    eligibilityCriteria: [
      "Indian students studying in Class 11, 12, General Undergraduate, Professional, or PwD categories.",
      "Must have scored at least 60% marks in the previous academic year.",
      "Annual family income must not exceed ₹6,00,000.",
      "Students facing personal/family crisis are given top preference."
    ],
    requiredDocuments: [
      "Marksheet of previous qualifying examination",
      "Govt-issued identity proof (Aadhaar Card/PAN Card)",
      "Current year admission proof (Fee receipt/Bonafide certificate/College ID)",
      "Income proof (Salary slip, Income Certificate, ITR, or Gram Panchayat head letter)",
      "Crisis proof (Death certificate/medical proof if applicable)"
    ],
    applicationProcess: "Online application via Buddy4Study HDFC Badhte Kadam portal, document scrutiny, and telephonic verification.",
    officialUrl: "https://www.hdfcbank.com/"
  },
  {
    id: "sch-012",
    name: "Oasis Post-Matric Scholarship for SC/ST/OBC Students",
    provider: "Backward Classes Welfare Department, Govt. of West Bengal",
    type: "State Government",
    state: "West Bengal",
    educationLevel: "Undergraduate (General - BA/B.Sc/B.Com)",
    educationLevelShort: "Post-Matric (WB Students)",
    category: "SC (Scheduled Caste)",
    gender: "All",
    amount: "Up to ₹14,000 / year + Tuition Reimbursement",
    amountValue: 35000,
    lastDate: "2027-01-20",
    lastDateFormatted: "20 Jan 2027",
    incomeLimit: 250000,
    incomeLimitText: "Below ₹2.5 Lakh (SC/ST) or ₹1.0 Lakh (OBC)",
    minPercentage: 45,
    disabilityOnly: false,
    featured: false,
    description: "Financial support by the West Bengal government for SC, ST, and OBC candidates enrolled in higher secondary, polytechnic, undergraduate, and post-graduate courses.",
    eligibilityCriteria: [
      "Permanent resident/domicile of West Bengal.",
      "Belongs to SC, ST, or OBC category with valid West Bengal caste certificate.",
      "Enrolled in post-matriculation courses.",
      "Family income below ₹2,50,000 for SC/ST and ₹1,00,000 for OBC."
    ],
    requiredDocuments: [
      "West Bengal Domicile Certificate",
      "WB Caste Certificate (OBC/SC/ST)",
      "Income Certificate from BDO / SDO / Gazetted Officer",
      "Previous exam marksheet",
      "Bank passbook with IFSC code"
    ],
    applicationProcess: "Online application via Oasis portal (oasis.gov.in), print application form, submit to Block Development Officer (BDO) or PO-cum-DWO.",
    officialUrl: "https://oasis.gov.in/"
  },
  {
    id: "sch-013",
    name: "Tata Trusts Medical and Healthcare Higher Education Scholarship",
    provider: "Tata Trusts",
    type: "Private / CSR",
    state: "All India (National)",
    educationLevel: "Undergraduate (Professional - B.Tech/MBBS/BBA/Law)",
    educationLevelShort: "MBBS / BDS / Healthcare",
    category: "All Categories",
    gender: "All",
    amount: "Up to ₹50,000 / year (30% to 80% tuition fee)",
    amountValue: 50000,
    lastDate: "2026-11-28",
    lastDateFormatted: "28 Nov 2026",
    incomeLimit: 500000,
    incomeLimitText: "Below ₹5.0 Lakh / year",
    minPercentage: 65,
    disabilityOnly: false,
    featured: false,
    description: "Prestigious merit-cum-means grant by the Tata Trusts for underprivileged students enrolled in MBBS, BDS, Nursing, and allied medical healthcare programs across India.",
    eligibilityCriteria: [
      "Students enrolled in recognized medical and healthcare undergraduate or postgraduate courses.",
      "Must have secured at least 65% in the previous year or qualifying exam.",
      "Household income not exceeding ₹5,00,000 per annum.",
      "Candidates must clear basic essay and interview round."
    ],
    requiredDocuments: [
      "Previous semester/year marksheet certified by Dean/Principal",
      "Valid Income Certificate or 3-year ITR of parents",
      "Fee receipt of the current academic year",
      "Curriculum Vitae / Statement of purpose",
      "Aadhaar Card and Bank details"
    ],
    applicationProcess: "Apply online at Tata Trusts portal (tatatrusts.org) under education grants section.",
    officialUrl: "https://www.tatatrusts.org/"
  },
  {
    id: "sch-014",
    name: "e-Kalyan Jharkhand Post-Matric Scholarship",
    provider: "Scheduled Tribe, SC, Minority and BC Welfare Dept, Govt. of Jharkhand",
    type: "State Government",
    state: "Jharkhand",
    educationLevel: "Undergraduate (General - BA/B.Sc/B.Com)",
    educationLevelShort: "Post-Matric (Jharkhand)",
    category: "ST (Scheduled Tribe)",
    gender: "All",
    amount: "₹19,000 - ₹50,000 / year",
    amountValue: 40000,
    lastDate: "2027-01-10",
    lastDateFormatted: "10 Jan 2027",
    incomeLimit: 250000,
    incomeLimitText: "Below ₹2.5 Lakh / year",
    minPercentage: 45,
    disabilityOnly: false,
    featured: false,
    description: "Flagship scholarship program for backward classes in Jharkhand, assisting tribal, scheduled caste, and backward caste students with tuition fee and maintenance allowance.",
    eligibilityCriteria: [
      "Domicile/resident of Jharkhand state.",
      "Belongs to SC, ST, or BC category.",
      "Family annual income below ₹2,50,000 (SC/ST) and ₹2,50,000 (BC).",
      "Studying in an authorized institution registered on e-Kalyan portal."
    ],
    requiredDocuments: [
      "Jharkhand Residential Certificate (issued by Circle Officer/SDO)",
      "Caste Certificate issued by SDO/CO",
      "Current Financial Year Income Certificate",
      "College Bonafide Certificate with fee breakdown",
      "Aadhaar linked Bank Account details"
    ],
    applicationProcess: "Apply via e-Kalyan portal (ekalyan.cgg.gov.in) with uploaded scanned colored documents, followed by college verification.",
    officialUrl: "https://ekalyan.cgg.gov.in/"
  },
  {
    id: "sch-015",
    name: "Begum Hazrat Mahal National Scholarship for Minority Girls",
    provider: "Maulana Azad Education Foundation (Ministry of Minority Affairs)",
    type: "Central Government",
    state: "All India (National)",
    educationLevel: "Secondary (Class 9 & 10)",
    educationLevelShort: "Class 9 to 12 (Girls)",
    category: "Minority (Muslim, Christian, Sikh, Buddhist, Jain, Parsi)",
    gender: "Female",
    amount: "₹5,000 - ₹6,000 / year",
    amountValue: 6000,
    lastDate: "2026-12-25",
    lastDateFormatted: "25 Dec 2026",
    incomeLimit: 200000,
    incomeLimitText: "Below ₹2.0 Lakh / year",
    minPercentage: 50,
    disabilityOnly: false,
    featured: false,
    description: "Financial assistance exclusively for girl students belonging to six notified religious minorities studying in Classes 9th to 12th to bridge the gender divide in education.",
    eligibilityCriteria: [
      "Only for girl students belonging to national minority communities.",
      "Studying in Class 9, 10, 11, or 12.",
      "Secured minimum 50% marks in the aggregate in previous class.",
      "Annual family income not exceeding ₹2,00,000."
    ],
    requiredDocuments: [
      "School verification certificate signed by Principal",
      "Minority community self-declaration certificate",
      "Income Certificate from designated revenue official",
      "Marksheet of previous class",
      "Aadhaar card and bank account details in girl student's name"
    ],
    applicationProcess: "Applied directly on the National Scholarship Portal (NSP) without any intermediary application fee.",
    officialUrl: "https://scholarships.gov.in/"
  },
  {
    id: "sch-016",
    name: "ONGC Foundation Scholarship for SC/ST and OBC Students",
    provider: "ONGC Foundation (Oil and Natural Gas Corporation)",
    type: "Private / CSR",
    state: "All India (National)",
    educationLevel: "Undergraduate (Professional - B.Tech/MBBS/BBA/Law)",
    educationLevelShort: "Engineering / MBBS / MBA / Geology",
    category: "SC (Scheduled Caste)",
    gender: "All",
    amount: "₹48,000 / year",
    amountValue: 48000,
    lastDate: "2026-12-18",
    lastDateFormatted: "18 Dec 2026",
    incomeLimit: 450000,
    incomeLimitText: "Below ₹4.5 Lakh / year",
    minPercentage: 60,
    disabilityOnly: false,
    featured: false,
    description: "Flagship CSR scholarship by ONGC awarding ₹48,000 annually to 2,000+ underprivileged students in professional streams such as Engineering, MBBS, MBA, and Geophysics.",
    eligibilityCriteria: [
      "First-year full-time students pursuing Engineering, MBBS, 2-year MBA, or Masters in Geosciences.",
      "Belonging to SC, ST, or OBC category.",
      "Minimum 60% marks in Class 12 or graduation.",
      "Annual family income not more than ₹4.5 Lakhs from all sources."
    ],
    requiredDocuments: [
      "Class 10 and 12 Marksheet",
      "Caste Certificate issued by competent Revenue Authority",
      "Annual Income Certificate issued by Tehsildar / Magistrate",
      "College Admission receipt & ID card",
      "ECS mandate form signed by Bank Branch Manager"
    ],
    applicationProcess: "Submit application on the official ONGC Foundation Scholarship Portal (ongcscholar.org), upload verified hard copies after shortlisting.",
    officialUrl: "https://www.ongcscholar.org/"
  },
  {
    id: "sch-017",
    name: "Medhabruti / e-Medhabruti Scholarship (Odisha)",
    provider: "Higher Education Department, Government of Odisha",
    type: "State Government",
    state: "Odisha",
    educationLevel: "Undergraduate (General - BA/B.Sc/B.Com)",
    educationLevelShort: "Junior, Degree & Professional",
    category: "All Categories",
    gender: "All",
    amount: "₹10,000 / year",
    amountValue: 10000,
    lastDate: "2026-12-15",
    lastDateFormatted: "15 Dec 2026",
    incomeLimit: 600000,
    incomeLimitText: "Below ₹6.0 Lakh / year",
    minPercentage: 60,
    disabilityOnly: false,
    featured: false,
    description: "Merit scholarship provided by the Government of Odisha to encourage deserving students pursuing +2, +3 degree, technical, and professional courses across the state.",
    eligibilityCriteria: [
      "Permanent resident of Odisha State.",
      "Must have secured at least 60% marks in the qualifying examination (+2 / CHSE / Degree).",
      "Family annual income should not exceed ₹6,00,000.",
      "Studying in a government or recognized private college/university."
    ],
    requiredDocuments: [
      "Odisha Resident / Domicile Certificate",
      "Income Certificate issued by Revenue Officer / Tahsildar",
      "Qualifying exam marksheet & certificate",
      "College Bonafide certificate",
      "Aadhaar linked bank passbook"
    ],
    applicationProcess: "Apply through Odisha State Scholarship Portal (scholarship.odisha.gov.in) with Aadhaar authentication.",
    officialUrl: "https://scholarship.odisha.gov.in/"
  },
  {
    id: "sch-018",
    name: "INSPIRE Scholarship for Higher Education (SHE)",
    provider: "Department of Science and Technology (DST), Govt. of India",
    type: "Central Government",
    state: "All India (National)",
    educationLevel: "Undergraduate (General - BA/B.Sc/B.Com)",
    educationLevelShort: "B.Sc / BS / Int. M.Sc (Natural & Basic Sciences)",
    category: "All Categories",
    gender: "All",
    amount: "₹80,000 / year (₹60,000 cash + ₹20,000 mentorship)",
    amountValue: 80000,
    lastDate: "2027-01-25",
    lastDateFormatted: "25 Jan 2027",
    incomeLimit: 9999999, // Pure merit based
    incomeLimitText: "No income bar (Top 1% Class 12 Rank)",
    minPercentage: 85,
    disabilityOnly: false,
    featured: true,
    description: "Flagship innovation grant by DST offering ₹80,000 annually to top 1% Class 12 rank holders pursuing natural and basic science degrees (B.Sc., BS, Integrated M.Sc.).",
    eligibilityCriteria: [
      "Meritorious students within the top 1% cut-off in their respective Class 12 board examinations.",
      "Enrolled in regular B.Sc., B.S., or 5-year Integrated M.Sc. in Basic/Natural Sciences.",
      "Alternatively, rank holders in JEE Advanced or NEET within top 10,000.",
      "No family income ceiling; selection is purely merit-driven."
    ],
    requiredDocuments: [
      "Class 12 Passing Marksheet with Board Endorsement Certificate",
      "Class 10 Certificate (for Date of Birth proof)",
      "College Admission Proof & Bonafide signed by Head of Institution",
      "SBI Bank Account details with DBT seeding",
      "Aadhaar Card"
    ],
    applicationProcess: "Apply online at online-inspire.gov.in, download verification format, upload signed documents.",
    officialUrl: "https://online-inspire.gov.in/"
  },
  {
    id: "sch-019",
    name: "Aditya Birla Capital COVID & Merit Scholarship",
    provider: "Aditya Birla Capital Foundation",
    type: "Private / CSR",
    state: "All India (National)",
    educationLevel: "Undergraduate (General - BA/B.Sc/B.Com)",
    educationLevelShort: "Class 9 to Graduation",
    category: "All Categories",
    gender: "All",
    amount: "Up to ₹60,000 one-time / year",
    amountValue: 60000,
    lastDate: "2026-11-29",
    lastDateFormatted: "29 Nov 2026",
    incomeLimit: 600000,
    incomeLimitText: "Below ₹6.0 Lakh / year",
    minPercentage: 60,
    disabilityOnly: false,
    featured: false,
    description: "Financial grant designed to help students who have faced economic hardships or the demise of the primary earning parent to prevent educational discontinuation.",
    eligibilityCriteria: [
      "Students enrolled in Classes 9 to 12 or general/professional undergraduate programs.",
      "Must have scored at least 60% marks in the previous class.",
      "Annual household income not exceeding ₹6,00,000.",
      "Pan-India applicants welcome."
    ],
    requiredDocuments: [
      "Mark sheets of previous two academic years",
      "Government-issued ID Proof (Aadhaar/PAN/Voter ID)",
      "Family Income Certificate / Bank statement / Salary slip",
      "Current academic fee receipt / Bonafide",
      "Passport size photograph"
    ],
    applicationProcess: "Complete the online application form on Buddy4Study partner page for Aditya Birla Capital.",
    officialUrl: "https://www.adityabirlacapital.com/"
  },
  {
    id: "sch-020",
    name: "Bihar Post-Matric Scholarship Scheme (PMS Bihar)",
    provider: "Education Department, Government of Bihar",
    type: "State Government",
    state: "Bihar",
    educationLevel: "Undergraduate (General - BA/B.Sc/B.Com)",
    educationLevelShort: "Post-Matric (Bihar Domicile)",
    category: "OBC (Other Backward Classes)",
    gender: "All",
    amount: "₹10,000 - ₹35,000 / year",
    amountValue: 30000,
    lastDate: "2026-12-22",
    lastDateFormatted: "22 Dec 2026",
    incomeLimit: 300000,
    incomeLimitText: "Below ₹3.0 Lakh / year",
    minPercentage: 45,
    disabilityOnly: false,
    featured: false,
    description: "Special state initiative for BC, EBC, SC, and ST students of Bihar pursuing post-matric courses inside or outside Bihar in government-recognized institutions.",
    eligibilityCriteria: [
      "Must be a permanent resident of Bihar state.",
      "Belongs to BC, EBC, SC, or ST category.",
      "Family annual income must not exceed ₹3,00,000 per annum.",
      "Must have passed matriculation (Class 10) or higher examination."
    ],
    requiredDocuments: [
      "Bihar Residential / Niwas Certificate",
      "Bihar Caste Certificate issued by CO / SDO",
      "Current Financial Year Income Certificate",
      "Institution Bonafide Certificate with fee structure",
      "Aadhaar Number mapped with NPCI bank account"
    ],
    applicationProcess: "Apply on the dedicated PMS Bihar portal (pmsonline.bih.nic.in) or mobile app.",
    officialUrl: "https://pmsonline.bih.nic.in/"
  }
];

// Document Guides Master Data for Indian Students
const DOCUMENT_GUIDES = [
  {
    id: "doc-income",
    name: "Income Certificate (Aay Praman Patra)",
    category: "Financial Proof",
    purpose: "Proves that the student's family annual income is within the prescribed economic ceiling (e.g. Below ₹2.5L or ₹8.0L).",
    issuingAuthority: "Revenue Officer, Tehsildar, Sub-Divisional Magistrate (SDM), or District Collector.",
    validityPeriod: "Usually valid for 6 months to 1 financial year (or 3 years in some states like Maharashtra/UP). Must be issued after 1st April of current academic session.",
    howToObtain: [
      "Online: Visit your State e-District Portal (e.g. edistrict.up.gov.in, aaplesarkar.mahaonline.gov.in, edistrict.delhigovt.nic.in).",
      "Offline: Visit nearest CSC (Common Service Center), Jan Seva Kendra, or Tehsil Revenue Office.",
      "Documents required: Salary slip / Form 16 / Ration card / Self-declaration affidavit and electricity bill.",
      "Processing time: 7 to 15 working days."
    ],
    commonMistakes: [
      "Submitting an expired certificate from the previous financial year.",
      "Discrepancy in father's name spelling between Aadhaar and Income Certificate.",
      "Claiming ₹0 income without proper non-earning affidavit."
    ]
  },
  {
    id: "doc-caste",
    name: "Caste / Category Certificate (Jati Praman Patra)",
    category: "Category Proof",
    purpose: "Verifies eligibility for reservations and welfare aid designated for SC, ST, OBC, or EWS categories.",
    issuingAuthority: "Sub-Divisional Officer (SDO), Tehsildar, or District Magistrate (DM).",
    validityPeriod: "SC/ST certificates generally have lifetime validity. OBC-NCL (Non-Creamy Layer) and EWS certificates are valid for only 1 financial year.",
    howToObtain: [
      "Apply through the State e-District portal or Tehsil Sub-Divisional Magistrate office.",
      "Provide lineage caste proof (such as father's/grandfather's school leaving certificate showing caste, 1950/1967 proof depending on state norms).",
      "For OBC-NCL and EWS, an updated family income certificate is mandatory."
    ],
    commonMistakes: [
      "Submitting state OBC certificate when applying for Central Scheme (requires Central Govt format).",
      "Uploading Creamy Layer certificate instead of Non-Creamy Layer (NCL).",
      "Blurry scanned copies without the QR code / digital signature visible."
    ]
  },
  {
    id: "doc-domicile",
    name: "Domicile / Residence Certificate (Niwas / Mul Niwas Praman Patra)",
    category: "Identity & Residence",
    purpose: "Proves that the applicant is a bonafide permanent resident of the respective state for state-specific quotas.",
    issuingAuthority: "Tehsildar, Executive Magistrate, or Sub-Divisional Officer (SDO).",
    validityPeriod: "Permanent / Lifetime unless specified otherwise by state policy.",
    howToObtain: [
      "Apply on State Revenue / e-District online portal or local Jan Seva Kendra.",
      "Submit continuous 10-15 years proof of residence (Electricity bill, Land registry, Parent's voter ID, School records).",
      "Processing time: 10 to 14 working days."
    ],
    commonMistakes: [
      "Submitting temporary rental agreement instead of permanent domicile certificate.",
      "Name mismatch with High School marksheet."
    ]
  },
  {
    id: "doc-aadhaar-npci",
    name: "Aadhaar Card with NPCI / DBT Seeding",
    category: "Identity & Financial",
    purpose: "Mandatory for direct benefit transfer (DBT). The scholarship money is credited directly into the bank account linked with NPCI.",
    issuingAuthority: "UIDAI (Aadhaar) and your Bank Branch (for NPCI Mapping).",
    validityPeriod: "Lifetime. Biometric update recommended every 5-10 years.",
    howToObtain: [
      "Check Aadhaar-Bank linking status: Visit resident.uidai.gov.in/bank-mapper or use your bank's net banking.",
      "To map NPCI: Visit your bank branch, fill the 'NPCI / Aadhaar DBT Mandate Form', and ask the officer to enable DBT seeding.",
      "Ensure account is not a minor/joint account or frozen with dormant status."
    ],
    commonMistakes: [
      "Assuming Aadhaar linking is the same as NPCI DBT seeding (They are different!).",
      "Using a joint bank account with parents (scholarships require single student account).",
      "Account having balance freeze or non-KYC status."
    ]
  },
  {
    id: "doc-bonafide",
    name: "College Bonafide Certificate & Fee Receipt",
    category: "Academic Proof",
    purpose: "Certifies that the student is currently enrolled as a regular full-time student and breaks down non-refundable tuition fees.",
    issuingAuthority: "Principal, Dean, or Registrar of your College / University / School.",
    validityPeriod: "Valid for the current academic year only.",
    howToObtain: [
      "Submit a request letter to your college scholarship cell or administrative office.",
      "Download your college official fee receipt showing itemized tuition, exam, and hostel charges.",
      "Ensure it bears the official college seal and signature of the head of institution."
    ],
    commonMistakes: [
      "Submitting an unofficial handwritten receipt without registration number.",
      "Missing institution AISHE / DISE code on the bonafide certificate."
    ]
  },
  {
    id: "doc-marksheets",
    name: "Academic Marksheets & Passing Certificates",
    category: "Academic Proof",
    purpose: "Validates minimum percentage requirements and continuous academic performance.",
    issuingAuthority: "State Board, CBSE, ICSE, or Recognized University.",
    validityPeriod: "Permanent.",
    howToObtain: [
      "Original physical marksheets provided by school/college, or verified digital copies from DigiLocker.",
      "For semester results, submit university-attested web marksheets if originals are pending."
    ],
    commonMistakes: [
      "Uploading unverified internet marksheets without principal's stamp.",
      "Missing both sides of marksheet where grading scales are printed."
    ]
  },
  {
    id: "doc-pwd",
    name: "Disability Certificate (UDID Card)",
    category: "Special Category",
    purpose: "Provides proof of disability for AICTE Saksham and special PwD reservation schemes (minimum 40% disability required).",
    issuingAuthority: "Chief Medical Officer (CMO), Medical Board of Govt Hospital, or Department of Empowerment of Persons with Disabilities.",
    validityPeriod: "Permanent for lifelong disabilities, or review date specified on the card.",
    howToObtain: [
      "Apply online on Swavlamban Card Portal (swavlambancard.gov.in).",
      "Undergo medical assessment at designated district civil hospital.",
      "Download digital UDID (Unique Disability ID) card."
    ],
    commonMistakes: [
      "Submitting certificate with disability percentage less than 40%.",
      "Certificate issued by private clinic without government medical board endorsement."
    ]
  }
];

// Latest Updates / Ticker Items
const LATEST_UPDATES = [
  {
    id: "upd-1",
    title: "NSP 2026-27 OTR (One Time Registration) is mandatory for all central scholarships.",
    date: "18 Nov 2026",
    badge: "Crucial Alert",
    link: "scholarships.html"
  },
  {
    id: "upd-2",
    title: "AICTE Pragati & Saksham Scholarship deadlines extended to 30 November 2026.",
    date: "15 Nov 2026",
    badge: "Deadline Alert",
    link: "scholarships.html"
  },
  {
    id: "upd-3",
    title: "Check Aadhaar NPCI DBT Seeding Status before applying to avoid payment failures.",
    date: "12 Nov 2026",
    badge: "DBT Notice",
    link: "documents.html"
  },
  {
    id: "upd-4",
    title: "UP Dashmottar Scholarship portal verification window opened for state universities.",
    date: "08 Nov 2026",
    badge: "State Portal",
    link: "scholarships.html"
  }
];

// Success Stories / Student Testimonials
const TESTIMONIALS = [
  {
    name: "Pooja Sharma",
    course: "B.Tech Computer Science (3rd Year)",
    college: "Govt Engineering College, Lucknow (UP)",
    scheme: "AICTE Pragati Scholarship (₹50,000/yr)",
    text: "ScholarSathi made finding my eligible scheme effortless. Their document checklist saved me from rejection during the district verification stage. Every rupee was credited smoothly via DBT!",
    rating: 5
  },
  {
    name: "Rohan Patil",
    course: "B.Sc Agriculture (2nd Year)",
    college: "Mahatma Phule Krishi Vidyapeeth, Pune",
    scheme: "MahaDBT EBC Scheme (50% Fee Waiver)",
    text: "I was confused about which portal to use. ScholarSathi's eligibility checker pointed me right to the MahaDBT scheme. Their step-by-step guidance on Tahsildar income certificates is super clear.",
    rating: 5
  },
  {
    name: "Mohd. Arshad",
    course: "MBBS (1st Year)",
    college: "Patna Medical College, Bihar",
    scheme: "Central Sector Scheme (PM-USP)",
    text: "Being the first in my family to attend medical college, getting ₹20,000 yearly aid helped cover my textbooks and hostel charges. ScholarSathi is genuinely a student's true companion.",
    rating: 5
  }
];

// Export for Node.js environments / automated testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    DEFAULT_SCHOLARSHIPS,
    DOCUMENT_GUIDES,
    INDIAN_STATES,
    EDUCATION_LEVELS,
    SOCIAL_CATEGORIES,
    LATEST_UPDATES,
    TESTIMONIALS
  };
}
