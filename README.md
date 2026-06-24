# CitizenBenefits AI — Multi-Agent OS v4.3

A premium, enterprise-grade AI Multi-Agent Operating System designed to sit on top of public databases and welfare APIs, guiding citizens through the discovery, qualification, extraction, and submission workflows of government welfare programs.

---

## 🚀 Key Features

* **AI-Orchestrated Dashboard**: Monitor system health, agent accuracy scores, and application metrics from a central cockpit.
* **10 Collaborative AI Agents**: Specialized agents working together in a synchronized pipeline to solve complex welfare inquiries.
* **Document Intelligence**: Mock OCR extraction for Aadhaar, PAN, and Income Certificates.
* **Vibrant Localization**: Full system localization and speech support for 12 major Indian regional languages.
* **Fraud Shield**: Active scanning of circulars, SMS, and WhatsApp alerts to verify policy legitimacy and prevent scams.
* **A11y Compliance**: Full WCAG AAA contrast compliance, text scaling, high contrast toggle, and voice screen reader capability.

---

## 🏗️ Multi-Agent Collaborative Architecture

Below is the execution flow of the system. When a citizen uploads their documents or queries the system, the central orchestrator routes the request through a multi-stage validation and generation pipeline.

```mermaid
graph TD
    User([Citizen Query / Document Upload]) --> Router[System Router]
    Router --> Orchestrator{AI Orchestrator}
    
    subgraph Analysis & Extraction [Parallel Processing]
        Orchestrator --> DocIntel[Document Intelligence Agent]
        Orchestrator --> EligAgent[Eligibility Agent]
        DocIntel --> OCR[Extract Aadhaar/PAN/Income Data]
        EligAgent --> Compare[Match User Profile against Criteria]
    end
    
    subgraph Policy & Safety Verification [Security Checks]
        OCR --> PolicyAgent[Policy Intelligence Agent]
        Compare --> PolicyAgent
        PolicyAgent --> Fetch[Fetch Central Gazette Rules]
        Fetch --> FraudAgent[Fraud Shield Agent]
        FraudAgent --> Scan[Verify SMS/Circular Legitimacy]
    end
    
    subgraph Output Generation [Final Output]
        Scan --> TransAgent[Translation Agent]
        TransAgent --> Lang[Translate Output into 12 Regional Languages]
        Lang --> GenAgent[Application Generator Agent]
        GenAgent --> Draft[Auto-fill Forms & Draft Cover Letters]
        Draft --> TrackAgent[Tracking Agent]
        TrackAgent --> UserDashboard[Console Update & Application ID Issued]
    end

    classDef agent fill:#10B981,stroke:#047857,stroke-width:2px,color:#fff;
    classDef system fill:#3B82F6,stroke:#1D4ED8,stroke-width:2px,color:#fff;
    classDef process fill:#F59E0B,stroke:#D97706,stroke-width:2px,color:#fff;
    
    class DocIntel,EligAgent,PolicyAgent,FraudAgent,TransAgent,GenAgent,TrackAgent agent;
    class Router,Orchestrator system;
    class OCR,Compare,Fetch,Scan,Lang,Draft process;
```

---

## 🤖 Detailed Agent Directory & Workflows

1. **AI Orchestration Manager**: Directs workflow state, manages queue latency, and measures resource loads.
2. **Eligibility Agent**: Evaluates age, region, income status, and category to calculate match percentages for schemes.
3. **Document Intelligence Agent**: Conducts optical character recognition (OCR) and verifies document link status (e.g., Aadhaar/PAN links).
4. **Policy Intelligence Agent**: Scans central database gazettes, policy templates, and scholarship rules to keep schemes up to date.
5. **Translation Agent**: Localizes interface texts and reads messages aloud using standard Web Speech APIs.
6. **Application Generator Agent**: Drafts application support letters and populates structural government PDFs.
7. **Tracking Agent**: Creates unique application tracker tokens and follows up with status transitions.
8. **Fraud Shield Agent**: Audit logs validation checks on state communications, filtering out malicious links.

---

## 🛠️ Technology Stack

* **Frontend Framework**: React 19 + TypeScript + Vite
* **Styling & Theme**: Vanilla CSS + Tailwind CSS v4.0.0
* **Animations**: Framer Motion
* **Iconography**: Lucide React
* **Client-side Routing**: React Router v7

---

## 💻 Local Quickstart

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18+) and `npm` installed.

### Setup Steps
1. Clone the repository to your local directory:
   ```bash
   git clone <your-repo-url>
   cd vibe-code
   ```
2. Install the package dependencies:
   ```bash
   npm install
   ```
3. Run the local development server:
   ```bash
   npm run dev
   ```
4. Build the production package:
   ```bash
   npm run build
   ```
5. Preview the built package locally:
   ```bash
   npm run preview
   ```

---

## 🛡️ License
Distributed under the MIT License. See `LICENSE` for more information.
