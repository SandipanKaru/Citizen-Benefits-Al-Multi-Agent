import type { Scheme } from '../services/apiService';

export const MOCK_SCHEMES: Scheme[] = [
  {
    id: "ab-pmjay",
    name: "Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB PM-JAY)",
    benefitAmount: "₹5 Lakhs health insurance coverage per family / year",
    department: "Department of Health & Family Welfare",
    eligibilityScore: 95,
    aiConfidence: 97,
    requiredDocuments: ["Aadhar Card", "Ration Card / Food Security Card", "Family details form"],
    deadline: "Rolling Enrollment",
    estimatedApprovalChance: "High",
    description: "Comprehensive cashless secondary and tertiary medical insurance covering all family members in government/empanelled hospitals.",
    policyReferences: ["Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB PM-JAY) Trust Rules and Regulations Handbook, Clause 12"],
    eligibilityFactors: [
      { factor: "Family not covered under any other Govt health insurance", weight: "50%", status: "pass" },
      { factor: "Residence verification", weight: "30%", status: "pass" },
      { factor: "Smart health card biometric enrollment complete", weight: "20%", status: "pass" }
    ]
  },
  {
    id: "ignops",
    name: "Indira Gandhi National Old Age Pension Scheme (IGNOAPS)",
    benefitAmount: "₹1,000 / month",
    department: "Ministry of Rural Development",
    eligibilityScore: 92,
    aiConfidence: 96,
    requiredDocuments: ["Aadhar Card", "Income Certificate", "Age Proof Certificate", "Bank Account details"],
    deadline: "2026-12-31",
    estimatedApprovalChance: "High",
    description: "Financial assistance for senior citizens living below the poverty line (BPL) across India.",
    policyReferences: ["Sec 4(a) of National Social Assistance Programme (NSAP) Circular 2024-B"],
    eligibilityFactors: [
      { factor: "Age is 60 or above", weight: "40%", status: "pass" },
      { factor: "Income is below state BPL line", weight: "30%", status: "pass" },
      { factor: "Domicile of active state verified", weight: "20%", status: "pass" },
      { factor: "Active bank account linked", weight: "10%", status: "pass" }
    ]
  },
  {
    id: "pmay",
    "name": "Pradhan Mantri Awas Yojana - Urban (PMAY-U)",
    benefitAmount: "Up to ₹2.67 Lakhs interest subsidy on home loans",
    department: "Ministry of Housing and Urban Affairs",
    eligibilityScore: 74,
    aiConfidence: 89,
    requiredDocuments: ["Aadhar Card", "Income Certificate", "Non-Own House Affidavit", "Land details (if applicable)", "Pancard"],
    deadline: "2026-09-30",
    estimatedApprovalChance: "Medium",
    description: "Housing for All scheme supporting families in urban sectors to construct or purchase affordable housing.",
    policyReferences: ["PMAY-U Implementation Guide Section 10.2 (Credit Linked Subsidy)"],
    eligibilityFactors: [
      { factor: "Family does not own a pucca house in India", weight: "40%", status: "pass" },
      { factor: "Annual household income matches brackets (LIG/MIG)", weight: "30%", status: "pass" },
      { factor: "Aadhar biometric verification linked", weight: "20%", status: "pass" },
      { factor: "Pancard submission", weight: "10%", status: "pass" }
    ]
  },
  {
    id: "wbscc",
    name: "West Bengal Student Credit Card Scheme (WBSCC)",
    benefitAmount: "Up to ₹10 Lakhs education loan at 4% simple interest",
    department: "Higher Education Department, WB",
    eligibilityScore: 88,
    aiConfidence: 94,
    requiredDocuments: ["Aadhar Card", "PAN Card", "Income Certificate", "Admission Receipt", "Co-borrower Aadhaar/PAN"],
    deadline: "2026-10-15",
    estimatedApprovalChance: "High",
    description: "Providing student loans with flexible repayment terms for pursuing higher secondary, UG, PG, or doctoral degrees.",
    policyReferences: ["West Bengal Higher Education Gazette (Loan-Edu/109/2021)"],
    eligibilityFactors: [
      { factor: "Student resided in WB for last 10 years", weight: "40%", status: "pass" },
      { factor: "Age is 40 years or below", weight: "30%", status: "pass" },
      { factor: "Course admission confirmed", weight: "20%", status: "pass" },
      { factor: "Co-borrower income verified", weight: "10%", status: "pass" }
    ]
  },
  {
    id: "pm-kisan",
    name: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",
    benefitAmount: "₹6,000 / year in three equal installments",
    department: "Ministry of Agriculture and Farmers Welfare",
    eligibilityScore: 85,
    aiConfidence: 91,
    requiredDocuments: ["Aadhar Card", "Land Ownership Documents (Khatauni)", "Bank Account details", "Mobile Number"],
    deadline: "Rolling Enrollment",
    estimatedApprovalChance: "High",
    description: "Income support scheme for all landholding farmer families to meet agricultural and domestic needs.",
    policyReferences: ["PM-KISAN Operational Guidelines, Section 3.1"],
    eligibilityFactors: [
      { factor: "Must be a cultivable landholding farmer family", weight: "50%", status: "pass" },
      { factor: "No family member is an institutional land holder", weight: "30%", status: "pass" },
      { factor: "Aadhaar and bank account linked and verified", weight: "20%", status: "pass" }
    ]
  },
  {
    id: "pmuy",
    name: "Pradhan Mantri Ujjwala Yojana (PMUY)",
    benefitAmount: "Free LPG connection with ₹1,600 support and subsidy per cylinder",
    department: "Ministry of Petroleum and Natural Gas",
    eligibilityScore: 90,
    aiConfidence: 93,
    requiredDocuments: ["Aadhar Card", "Ration Card (BPL)", "BPL Certificate", "Bank Account details"],
    deadline: "Rolling Enrollment",
    estimatedApprovalChance: "High",
    description: "Providing clean cooking fuel LPG to women from Below Poverty Line (BPL) households, replacing unhealthy firewood.",
    policyReferences: ["PMUY Scheme Allocation Rules 2016 (amended 2024)"],
    eligibilityFactors: [
      { factor: "Applicant must be a woman aged 18 or above", weight: "40%", status: "pass" },
      { factor: "Belongs to a BPL household or specific categories (SC/ST/etc.)", weight: "40%", status: "pass" },
      { factor: "No active LPG connection in the same household", weight: "20%", status: "pass" }
    ]
  },
  {
    id: "pmjjby",
    name: "Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY)",
    benefitAmount: "₹2,00,000 life insurance cover for a premium of ₹436/year",
    department: "Department of Financial Services",
    eligibilityScore: 98,
    aiConfidence: 99,
    requiredDocuments: ["Aadhar Card", "Bank Account Details", "Consent Form for Auto-debit"],
    deadline: "Rolling Enrollment",
    estimatedApprovalChance: "High",
    description: "One-year life insurance scheme renewable from year to year offering coverage for death due to any reason.",
    policyReferences: ["PMJJBY Rules and Claim Settlement Protocol, Clause 5"],
    eligibilityFactors: [
      { factor: "Age is between 18 and 50 years", weight: "60%", status: "pass" },
      { factor: "Active savings bank account with auto-debit consent", weight: "40%", status: "pass" }
    ]
  },
  {
    id: "pmsby",
    name: "Pradhan Mantri Suraksha Bima Yojana (PMSBY)",
    benefitAmount: "₹2,00,000 accidental death/total disability cover for ₹20/year",
    department: "Department of Financial Services",
    eligibilityScore: 98,
    aiConfidence: 99,
    requiredDocuments: ["Aadhar Card", "Bank Account Details", "Consent Form for Auto-debit"],
    deadline: "Rolling Enrollment",
    estimatedApprovalChance: "High",
    description: "Accident insurance scheme offering protection against death or disability caused by an accident.",
    policyReferences: ["PMSBY Core Underwriting and Claim Guidelines, Clause 3"],
    eligibilityFactors: [
      { factor: "Age is between 18 and 70 years", weight: "60%", status: "pass" },
      { factor: "Savings bank account with auto-debit capability", weight: "40%", status: "pass" }
    ]
  },
  {
    id: "apy",
    name: "Atal Pension Yojana (APY)",
    benefitAmount: "Guaranteed minimum pension of ₹1,000 to ₹5,000 / month after age 60",
    department: "Pension Fund Regulatory and Development Authority (PFRDA)",
    eligibilityScore: 80,
    aiConfidence: 87,
    requiredDocuments: ["Aadhar Card", "Active Savings Bank Account", "Mobile Number"],
    deadline: "Rolling Enrollment",
    estimatedApprovalChance: "High",
    description: "Pension scheme for citizens of India focused on the unorganized sector workers.",
    policyReferences: ["Atal Pension Yojana Scheme Guidelines v3.0"],
    eligibilityFactors: [
      { factor: "Age is between 18 and 40 years", weight: "50%", status: "pass" },
      { factor: "Not a beneficiary of any statutory social security scheme", weight: "30%", status: "pass" },
      { factor: "Not an income taxpayer", weight: "20%", status: "pass" }
    ]
  },
  {
    id: "ssy",
    name: "Sukanya Samriddhi Yojana (SSY)",
    benefitAmount: "High interest savings account for girl child education and marriage",
    department: "Ministry of Women and Child Development",
    eligibilityScore: 60,
    aiConfidence: 82,
    requiredDocuments: ["Girl Child Birth Certificate", "Guardian Aadhaar/PAN", "Address Proof"],
    deadline: "Rolling Enrollment",
    estimatedApprovalChance: "Medium",
    description: "A government-backed savings scheme aimed at encouraging parents to build a fund for the future education and marriage of their female child.",
    policyReferences: ["Sukanya Samriddhi Account Rules 2016, amended 2024"],
    eligibilityFactors: [
      { factor: "Girl child is below 10 years of age", weight: "50%", status: "pass" },
      { factor: "Guardian is an Indian resident and citizen", weight: "30%", status: "pass" },
      { factor: "Maximum 2 accounts per family (with exceptions)", weight: "20%", status: "pass" }
    ]
  },
  {
    id: "pmmy",
    name: "Pradhan Mantri Mudra Yojana (PMMY)",
    benefitAmount: "Collateral-free business loans up to ₹10 Lakhs (Shishu/Kishor/Tarun)",
    department: "Ministry of Finance",
    eligibilityScore: 70,
    aiConfidence: 85,
    requiredDocuments: ["Aadhar Card", "PAN Card", "Business Registration Proof", "Project Report", "Bank Statement"],
    deadline: "Rolling Enrollment",
    estimatedApprovalChance: "Medium",
    description: "Loans provided to micro/small business enterprises in manufacturing, trading, or service sectors.",
    policyReferences: ["Mudra Loans Lending and Credit Policy Handbook 2024"],
    eligibilityFactors: [
      { factor: "Applicant has a viable business plan for non-farm income generating activity", weight: "50%", status: "pass" },
      { factor: "Loan requirement matches Mudra slabs (Shishu/Kishor/Tarun)", weight: "30%", status: "pass" },
      { factor: "Clean credit history and no bank default", weight: "20%", status: "pass" }
    ]
  },
  {
    id: "nmms",
    name: "National Means-cum-Merit Scholarship Scheme (NMMSS)",
    benefitAmount: "₹12,000 / year scholarship from Class IX to XII",
    department: "Department of School Education & Literacy",
    eligibilityScore: 75,
    aiConfidence: 88,
    requiredDocuments: ["Student Marksheet (Class VIII)", "Income Certificate of Parents", "Aadhar Card", "Caste Certificate (if applicable)"],
    deadline: "2026-11-30",
    estimatedApprovalChance: "Medium",
    description: "Awarding scholarships to meritorious students of economically weaker sections to arrest their drop-out at class VIII and encourage them to continue study.",
    policyReferences: ["NMMSS Central Guidelines and Centrally Sponsored Schemes Regulations, Clause 4.2"],
    eligibilityFactors: [
      { factor: "Family income not more than ₹3,50,000 per annum", weight: "40%", status: "pass" },
      { factor: "Scored minimum 55% marks in Class VIII (or equivalent)", weight: "40%", status: "pass" },
      { factor: "Studying in a Government, Government-aided, or Local Body school", weight: "20%", status: "pass" }
    ]
  }
];
