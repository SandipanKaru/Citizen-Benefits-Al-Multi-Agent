/* eslint-disable prefer-const */
/* eslint-disable no-useless-assignment */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
// Service layer interfaces and mock systems for CitizenBenefits AI.

export interface OCRResult {
  success: boolean;
  documentType: string;
  extractedData: Record<string, string>;
  warnings: string[];
  missingFields: string[];
  expiryDetected: boolean;
}

export interface Scheme {
  id: string;
  name: string;
  benefitAmount: string;
  department: string;
  eligibilityScore: number;
  aiConfidence: number;
  requiredDocuments: string[];
  deadline: string;
  estimatedApprovalChance: 'High' | 'Medium' | 'Low';
  description: string;
  policyReferences: string[];
  eligibilityFactors: {
    factor: string;
    weight: string;
    status: 'pass' | 'fail' | 'warn';
  }[];
}

export const MOCK_SCHEMES: Scheme[] = [
  {
    id: 'ignops',
    name: 'Indira Gandhi National Old Age Pension Scheme (IGNOAPS)',
    benefitAmount: '₹1,000 / month',
    department: 'Ministry of Rural Development',
    eligibilityScore: 92,
    aiConfidence: 96,
    requiredDocuments: ['Aadhar Card', 'Income Certificate', 'Age Proof Certificate', 'Bank Account details'],
    deadline: '2026-12-31',
    estimatedApprovalChance: 'High',
    description: 'Financial assistance for senior citizens living below the poverty line (BPL) across India.',
    policyReferences: ['Sec 4(a) of National Social Assistance Programme (NSAP) Circular 2024-B'],
    eligibilityFactors: [
      { factor: 'Age is 60 or above', weight: '40%', status: 'pass' },
      { factor: 'Income is below state BPL line', weight: '30%', status: 'pass' },
      { factor: 'Domicile of active state verified', weight: '20%', status: 'pass' },
      { factor: 'Active bank account linked', weight: '10%', status: 'pass' },
    ],
  },
  {
    id: 'wbscc',
    name: 'West Bengal Student Credit Card Scheme (WBSCC)',
    benefitAmount: 'Up to ₹10 Lakhs education loan at 4% simple interest',
    department: 'Higher Education Department, WB',
    eligibilityScore: 88,
    aiConfidence: 94,
    requiredDocuments: ['Aadhar Card', 'PAN Card', 'Income Certificate', 'Admission Receipt', 'Co-borrower Aadhaar/PAN'],
    deadline: '2026-10-15',
    estimatedApprovalChance: 'High',
    description: 'Providing student loans with flexible repayment terms for pursuing higher secondary, UG, PG, or doctoral degrees.',
    policyReferences: ['West Bengal Higher Education Gazette (Loan-Edu/109/2021)'],
    eligibilityFactors: [
      { factor: 'Student resided in WB for last 10 years', weight: '40%', status: 'pass' },
      { factor: 'Age is 40 years or below', weight: '30%', status: 'pass' },
      { factor: 'Course admission confirmed', weight: '20%', status: 'pass' },
      { factor: 'Co-borrower income verified', weight: '10%', status: 'pass' },
    ],
  },
  {
    id: 'pmay',
    name: 'Pradhan Mantri Awas Yojana - Urban (PMAY-U)',
    benefitAmount: 'Up to ₹2.67 Lakhs interest subsidy on home loans',
    department: 'Ministry of Housing and Urban Affairs',
    eligibilityScore: 74,
    aiConfidence: 89,
    requiredDocuments: ['Aadhar Card', 'Income Certificate', 'Non-Own House Affidavit', 'Land details (if applicable)', 'Pancard'],
    deadline: '2026-09-30',
    estimatedApprovalChance: 'Medium',
    description: 'Housing for All scheme supporting families in urban sectors to construct or purchase affordable housing.',
    policyReferences: ['PMAY-U Implementation Guide Section 10.2 (Credit Linked Subsidy)'],
    eligibilityFactors: [
      { factor: 'Family does not own a pucca house in India', weight: '40%', status: 'pass' },
      { factor: 'Annual household income matches brackets (LIG/MIG)', weight: '30%', status: 'pass' },
      { factor: 'Aadhar biometric verification linked', weight: '20%', status: 'pass' },
      { factor: 'Pancard submission', weight: '10%', status: 'pass' },
    ],
  },
  {
    id: 'ab-pmjay',
    name: 'Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB PM-JAY)',
    benefitAmount: '₹5 Lakhs health insurance coverage per family / year',
    department: 'Department of Health & Family Welfare, WB',
    eligibilityScore: 95,
    aiConfidence: 97,
    requiredDocuments: ['Aadhar Card', 'Ration Card / Food Security Card', 'Family details form'],
    deadline: 'Rolling Enrollment',
    estimatedApprovalChance: 'High',
    description: 'Comprehensive cashless secondary and tertiary medical insurance covering all family members in government/empanelled hospitals.',
    policyReferences: ['Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB PM-JAY) Trust Rules and Regulations Handbook, Clause 12'],
    eligibilityFactors: [
      { factor: 'Family not covered under any other Govt health insurance', weight: '50%', status: 'pass' },
      { factor: 'WB residence verification', weight: '30%', status: 'pass' },
      { factor: 'Smart health card biometric enrollment complete', weight: '20%', status: 'pass' },
    ],
  },
];

export const mockOcrUpload = async (file: File): Promise<OCRResult> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const fileNameLower = file.name.toLowerCase();
      
      let docType = 'Unknown Document';
      let extractedData: Record<string, string> = {
        'File Name': file.name,
        'File Size': `${(file.size / 1024).toFixed(1)} KB`,
        'Uploaded At': new Date().toLocaleString(),
      };
      
      let warnings: string[] = [];
      let missingFields: string[] = [];
      let expiryDetected = false;

      if (fileNameLower.includes('aadhar') || fileNameLower.includes('id') || fileNameLower.includes('card')) {
        docType = 'Aadhaar Card';
        extractedData = {
          ...extractedData,
          'Document ID': 'XXXX XXXX 9081',
          'Full Name': 'Sandipan Karu',
          'Date of Birth': '15-08-1992',
          'Gender': 'Male',
          'Address': 'Sector V, Salt Lake, Kolkata, West Bengal - 700091',
        };
      } else if (fileNameLower.includes('income') || fileNameLower.includes('salary') || fileNameLower.includes('tax')) {
        docType = 'Income Certificate';
        extractedData = {
          ...extractedData,
          'Certificate ID': 'INC/2026/09283-WB',
          'Full Name': 'Sandipan Karu',
          'Annual Income': '₹3,80,000',
          'Issued Date': '12-04-2026',
          'Valid Till': '11-04-2027',
          'Issuing Authority': 'Block Development Officer (BDO)',
        };
      } else if (fileNameLower.includes('pan') || fileNameLower.includes('taxpayer')) {
        docType = 'PAN Card';
        extractedData = {
          ...extractedData,
          'PAN Number': 'ASDKP9081K',
          'Full Name': 'SANDIPAN KARU',
          'Father\'s Name': 'L. KARU',
          'Date of Birth': '15-08-1992',
        };
      } else {
        docType = 'General Document';
        extractedData = {
          ...extractedData,
          'Status': 'Scanned successfully, type unclassified.',
        };
        warnings.push('Document type could not be automatically matched. Manual review recommended.');
        missingFields.push('Unified Identity number');
      }

      resolve({
        success: true,
        documentType: docType,
        extractedData,
        warnings,
        missingFields,
        expiryDetected,
      });
    }, 2000);
  });
};

export const mockGeminiResponse = async (
  query: string, 
  userProfile: any, 
  _activeLanguage: string
): Promise<{ text: string; reasoning: any }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let responseText = '';
      let activeAgents = ['EligibilityAgent', 'KnowledgeRetrievalAgent', 'TranslationAgent'];
      
      const queryLower = query.toLowerCase();
      
      if (queryLower.includes('pension') || queryLower.includes('senior') || queryLower.includes('old age')) {
        responseText = `### Senior Citizen Pension Assistance Report
Based on your profile data, you are **strongly eligible** for the **Indira Gandhi National Old Age Pension Scheme (IGNOAPS)**.

#### Eligibility Score Details:
* **Current Score**: **92/100**
* **Verification Status**: Aadhaar Linked, PAN Linked.
* **Missing Documents**: You need to submit a verified *Income Certificate* issued by a Gazetted Block Officer to lock in the 92% approval rate.

#### Recommended Action Plan:
1. Complete the *Income Certificate* upload in the Documents Center.
2. We will auto-fill the IGNOAPS application in the Application Builder.
3. The *Application Generator Agent* will compile the file and push it to the West Bengal State Welfare portal.`;
        
        activeAgents = ['EligibilityAgent', 'PolicyIntelligenceAgent', 'KnowledgeRetrievalAgent', 'TranslationAgent'];
      } else if (queryLower.includes('hello') || queryLower.includes('hi') || queryLower.includes('help')) {
        responseText = `### Welcome to CitizenBenefits AI Workspace

I am your primary orchestrator. I manage **10 collaborative AI Agents** to simplify digital governance for you.

**Ask me questions like:**
* *"Am I eligible for the Old Age Pension scheme?"*
* *"What documents are required for the Student Credit Card?"*
* *"Can you verify this WhatsApp benefit message for scams?"*

All responses are processed securely with **Explainable AI models**, verifying the policy clauses and referencing actual government notifications.`;
      } else {
        responseText = `### Inquiry Processed: "${query}"

Our AI Multi-Agent kernel has processed your request. Here are the core insights:

1. **Eligibility Check**: Based on your location (**${userProfile?.state || 'West Bengal'}**) and income (**₹${userProfile?.income?.toLocaleString() || '3,80,000'}**), you qualify for **2 active schemes**.
2. **Next Steps**: Go to the **Schemes Explorer** to compare benefits or click **Documents Center** to drop in files for OCR reading.`;
      }

      const reasoning = {
        participatingAgents: activeAgents,
        executionOrder: [...activeAgents, 'AccessibilityAgent'],
        confidenceScore: 94 + Math.floor(Math.random() * 5),
        processingTime: Math.floor(Math.random() * 600) + 800, // in ms
        knowledgeSources: ['National Welfare Scheme Directory v12.4', 'State Welfare Board Database (WB-2025)'],
        policyReferences: ['IGNOAPS Pension Act 1995, Sec 4A', 'Digital Governance Act of India 2024'],
      };

      resolve({
        text: responseText,
        reasoning,
      });
    }, 1500);
  });
};
