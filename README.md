# CitizenBenefits AI — Multi-Agent OS v4.3

A premium, enterprise-grade AI Multi-Agent Operating System designed to sit on top of public databases and welfare APIs, guiding citizens through the discovery, qualification, extraction, and submission workflows of government welfare programs.

---

## 🏗️ Multi-Agent Collaborative Architecture

Below is the execution flow of the system. When a citizen uploads their documents or queries the system, the central orchestrator routes the request through a multi-stage validation and generation pipeline.

```mermaid
graph TD
    %% User Inputs
    UserQuery([Citizen Query]) --> Router[System Router]
    UserDocs([Document Upload]) --> Router
    
    %% Orchestration
    Router --> Orchestrator{AI Orchestrator Kernel}
    
    %% Stage 1: Retrieval & Eligibility
    subgraph Stage 1 [Analysis & Extraction]
        Orchestrator --> KnowledgeRetrievalAgent[Knowledge Retrieval Agent]
        Orchestrator --> DocumentIntelligenceAgent[Document Intelligence Agent]
        Orchestrator --> EligibilityAgent[Eligibility Agent]
        
        KnowledgeRetrievalAgent -->|Vectors & Policy Docs| EligibilityAgent
        DocumentIntelligenceAgent -->|Extracted OCR Fields| EligibilityAgent
    end
    
    %% Stage 2: Audit & Security
    subgraph Stage 2 [Policy & Safety Verification]
        EligibilityAgent --> PolicyIntelligenceAgent[Policy Intelligence Agent]
        PolicyIntelligenceAgent -->|Gazette Rules & Subclauses| FraudDetectionAgent[Fraud Shield Agent]
        DocumentIntelligenceAgent -->|Document Verification Markers| FraudDetectionAgent
    end
    
    %% Stage 3: Localization & Compilation
    subgraph Stage 3 [Output Generation & Localizing]
        FraudDetectionAgent --> TranslationAgent[Translation Agent]
        TranslationAgent -->|12 Indian Languages & Speech| ApplicationGeneratorAgent[Application Generator Agent]
        ApplicationGeneratorAgent -->|Filled PDFs & Cover Letters| TrackingAgent[Tracking Agent]
    end
    
    %% Stage 4: UX & Lifecycle
    subgraph Stage 4 [Lifecycle & Accessibility]
        TrackingAgent --> AccessibilityAgent[Accessibility Agent]
        AccessibilityAgent --> ReminderAgent[Reminder Agent]
        ReminderAgent --> UserDashboard[Console Update & Application ID Issued]
    end

    %% Class Styles
    classDef agent fill:#10B981,stroke:#047857,stroke-width:2px,color:#fff;
    classDef system fill:#3B82F6,stroke:#1D4ED8,stroke-width:2px,color:#fff;
    classDef process fill:#F59E0B,stroke:#D97706,stroke-width:2px,color:#fff;
    
    class EligibilityAgent,DocumentIntelligenceAgent,ApplicationGeneratorAgent,TranslationAgent,PolicyIntelligenceAgent,TrackingAgent,FraudDetectionAgent,ReminderAgent,AccessibilityAgent,KnowledgeRetrievalAgent agent;
    class Router,Orchestrator system;
    class UserQuery,UserDocs,UserDashboard process;
```

---

## 🤖 The 10-Agent Collaborative Engine

The platform operates using a synchronized mesh of 10 specialized AI agents. Each agent maintains its own in-memory context, log feed, and telemetry indicators:

| # | Agent Name | Primary Responsibility | Key Inputs & Dependencies | Simulated Memory State Example |
|---|---|---|---|---|
| **1** | **Eligibility Agent** | Evaluates age, region, income status, and social category against scheme matrices to calculate eligibility matching scores. | `KnowledgeRetrievalAgent` | *"Loaded pension scheme threshold: ₹4,00,000 yearly income, Age > 60."* |
| **2** | **Document Intelligence Agent** | Performs optical character recognition (OCR) and document integrity checks (e.g., Aadhaar/PAN linking status). | None | *"Verified Aadhaar checksum. Expired check: Permanent card."* |
| **3** | **Application Generator Agent** | Drafts application support letters and populates structural government benefits forms. | `EligibilityAgent`, `DocumentIntelligenceAgent` | *"Template loaded: WestBengalPensionForm_V3.pdf."* |
| **4** | **Translation Agent** | Localizes interface text, form fields, and transcripts into 12 major Indian regional languages; handles text-to-speech output. | None | *"Active translation engines: Bengali, Hindi, English."* |
| **5** | **Policy Intelligence Agent** | Scans central database gazettes, policy templates, and scholarship rules to ensure scheme requirements are up to date. | `KnowledgeRetrievalAgent` | *"Policy note: 3% extra points allocated to rural OBC artisans."* |
| **6** | **Tracking Agent** | Directs registration of submission tracker tokens and tracks status changes (e.g., Drafted, Submitted, Under Review, Approved). | `ApplicationGeneratorAgent` | *"API endpoint: wb.gov.in/benefits/v2/track"* |
| **7** | **Fraud Detection Agent** | Cross-checks uploads against state database records and verifies state notifications (filtering out SMS/WhatsApp scams). | `DocumentIntelligenceAgent` | *"No font alterations or document editing markers detected."* |
| **8** | **Reminder Agent** | Computes benefits expiration dates and queues proactive renewal alerts. | None | *"Reminder scheduled for: 2026-12-01."* |
| **9** | **Accessibility Agent** | Enforces WCAG 2.1 AAA accessibility conformance, dynamic text-scaling, high-contrast layouts, and screen reader queues. | None | *"Accessibility tags checked: 100% WCAG 2.1 AAA passing."* |
| **10** | **Knowledge Retrieval Agent** | Indexes and retrieves policy documents from the national benefits database using vector search models. | None | *"Active vectors index size: 10,240 tokens."* |

---

## 🔄 Core System Workflows

### 1. Citizen Welfare Inquiry Workflow
1. **Citizen Query Input**: The citizen asks a natural language question (e.g., *"Am I eligible for any retirement scheme in Bengal?"*) in the **AI Workspace**.
2. **Intent Routing**: The `Router` detects the scheme topic and triggers the `Orchestrator Kernel`.
3. **Retrieval**: `KnowledgeRetrievalAgent` queries the static welfare data to fetch matching schemes (e.g., IGNOAPS Pension).
4. **Scoring**: `EligibilityAgent` cross-references the citizen's profile attributes (income, age, state) with the policy requirements.
5. **Localization**: `TranslationAgent` converts the results into the selected regional language.
6. **Delivery**: The response is displayed as markdown with a detailed eligibility checklist and read aloud via Web Speech APIs.

### 2. Document Intake & Integrity Workflow
1. **Upload**: The user uploads documents (Aadhaar Card, PAN Card, or Income Certificate) in the **Documents Center**.
2. **OCR Parsing**: `DocumentIntelligenceAgent` extracts structured details (Name, Date of Birth, ID Number).
3. **Tamper Scan**: `FraudDetectionAgent` performs structure validation to identify font alterations, metadata mismatches, or counterfeit markers.
4. **Cross-Matching**: The system compares document fields against the citizen's registered profile (highlighting discrepancies like name variations).
5. **Status Update**: Verified fields are marked green, unlocking corresponding scheme applications.

### 3. Application Generation & Lifecycle Tracker
1. **Initiation**: The citizen selects an eligible scheme and goes to the **Application Builder**.
2. **Form Synthesis**: `ApplicationGeneratorAgent` automatically populates the government form with verified OCR data.
3. **Draft Compilation**: A formal cover letter to the block development officer is drafted automatically.
4. **Submission Tracking**: `TrackingAgent` registers the package and issues a tracker token (e.g., `#CB-482-901-WB`).
5. **Milestones**: The citizen monitors the submission steps (e.g., Biometrics, Verification, Block Approval) in the **Application Tracker**.
6. **Renewal Scheduling**: `ReminderAgent` schedules push reminders for the renewal timeline (e.g., yearly income verification updates).

---

## 🛠️ Technology Stack

* **Core Framework**: React 19 + TypeScript + Vite v8
* **Styling Engine**: Tailwind CSS v4.0.0 (utilizing `@tailwindcss/vite` plugin)
* **Animations**: Framer Motion
* **Iconography**: Lucide React
* **Client Routing**: React Router v7
* **Speech Synthesis/Recognition**: HTML5 Speech Synthesis & Speech Recognition Web APIs

---

## 📂 Codebase Directory Layout

```
CitizenBenefits-AI-Multi-Agent/
├── public/                 # Static assets and icons
├── src/
│   ├── main.tsx            # Main application bootstrap
│   ├── App.tsx             # Route declarations and core providers
│   ├── App.css             # Application-wide global styling
│   ├── index.css           # Tailwind CSS directives & CSS design tokens
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   └── AppLayout.tsx     # Shell layout containing sidebar navigation
│   │   └── ui/
│   │       ├── CommandPalette.tsx # Command palette (Ctrl+K launcher)
│   │       ├── GlassCard.tsx      # Frosted glass card containers
│   │       └── Toast.tsx          # Custom toast notification context
│   │
│   ├── contexts/
│   │   ├── ThemeContext.tsx       # Dark & Light theme controller
│   │   ├── LanguageContext.tsx    # Multi-language localization dictionary
│   │   ├── AccessibilityContext.tsx # Screen Reader (Speech) & Contrast scaling
│   │   ├── AuthContext.tsx        # Simulated user session context
│   │   └── AgentContext.tsx       # 10-Agent states, orchestration loops, and telemetry
│   │
│   ├── data/
│   │   └── schemes.ts             # Static database of Indian social welfare schemes
│   │
│   ├── services/
│   │   └── apiService.ts          # Simulated LLM, OCR, and validation API endpoints
│   │
│   └── features/
│       ├── dashboard/
│       │   └── Dashboard.tsx      # Core telemetry graphs and citizen stats
│       ├── control-center/
│       │   └── AIControlCenter.tsx# Telemetry monitors and 10-Agent logs
│       ├── workspace/
│       │   └── AIWorkspace.tsx    # Prompt playground & orchestrator flow visualizer
│       ├── profile/
│       │   └── CitizenProfile.tsx # Citizen profile configuration console
│       ├── schemes/
│       │   ├── GovernmentSchemes.tsx # Grid of matched government benefits
│       │   └── ExplainableAI.tsx  # Interactive decision trees
│       ├── documents/
│       │   └── DocumentsCenter.tsx# OCR extraction playground & fraud checker
│       ├── builder/
│       │   └── ApplicationBuilder.tsx # Application package drafting
│       ├── tracker/
│       │   └── ApplicationTracker.tsx # Milestone trackers for active claims
│       ├── knowledge/
│       │   └── KnowledgeCenter.tsx# Indexed regulatory document lookup
│       ├── fraud/
│       │   └── FraudDetectionCenter.tsx # Phishing, fake alerts, and SMS audits
│       ├── notifications/
│       │   └── NotificationsCenter.tsx # Reminders and policy updates feed
│       └── settings/
│           └── SettingsCenter.tsx # Accessibility and language tuning
```

---

## 💻 Local Quickstart

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18 or higher) and `npm` installed.

### 2. Installation
Clone the repository and install all dependencies:
```bash
git clone https://github.com/SandipanKaru/Citizen-Benefits-Al-Multi-Agent.git
cd Citizen-Benefits-Al-Multi-Agent
npm install
```

### 3. Run Development Server
Start the local development server with hot-reloading:
```bash
npm run dev
```
Open `http://localhost:5173` (or the port specified in terminal) in your browser.

### 4. Build for Production
To build the application bundle optimized for production deployment:
```bash
npm run build
```
This builds static assets into the `dist/` directory.

### 5. Preview Production Build
Preview the production build locally:
```bash
npm run preview
```

### 6. Linting
Verify code styling and rules compliance:
```bash
npm run lint
```
Live Demo: https://citizen-benefits-al-multi-agent.vercel.app/
---

## 🛡️ License

Distributed under the MIT License. See `LICENSE` for details.
