// ==========================================
// Load Projects & Render
// ==========================================
let allProjects = [];

const fallbackProjects = [
  {
    "id": "crisp-tool",
    "title": "CRISP Tool – SCP Digitalization",
    "category": "Digital Transformation",
    "summary": "A system-driven, integrated digital platform that automates Price Change Calculation (PCR) and Sales, Controlling & Planning (SCP) workflows, bringing transparency, consistency, and governance to contract management.",
    "impact": "100% traceability of price & volume changes | Eliminated Excel-based processes",
    "period": "2023 – Present",
    "organization": "Bosch Ltd",
    "problem": "CMD and SCP processes for price change calculation (PCR) and volume planning were managed through manual, Excel-based workflows. This led to limited end-to-end visibility across Contracts, Plans (TBP/CF), and Actuals, high manual effort and dependency on individual knowledge, inconsistent and non-repeatable PCR and volume calculations, delays in TBP and CF cycles, and limited auditability and explainability of price and volume deviations.",
    "solution": "CRISP is a system-driven, integrated digital platform that automates PCR and SCP workflows. It introduces a structured Plan vs Actual explanation framework (Target Cross) to clearly separate and explain price and volume deviations. The platform enables seamless traceability across the value chain: Contracts (Quotation, LOI, PO) → Plan (TBP, CF) → Actuals (YEC, POE billing prices).Currently price change and forecasting happens through this platform for 34 + OE customers",
    "modules": [
      {
        "name": "MDM",
        "description": "Add/Update Master Data – centralized management of all master data entities"
      },
      {
        "name": "Parts",
        "description": "Customer Code, Import Content, Materials, Energy, Discounts (Volume / Year-on-Year / Combined bands), Contracts (Read-Only)"
      },
      {
        "name": "Contracts",
        "description": "Engine Model, Parts, Forex, RMI, Energy — each with Contract Conditions, Category Threshold/Burden Share, Base Rates & Source; Expected Engine Volumes (Yearly); Reference Document Uploads; Other Contractual Conditions"
      },
      {
        "name": "Purchase Orders",
        "description": "Full CRUD operations for managing purchase orders end-to-end"
      },
      {
        "name": "Reconciliations",
        "description": "Rates (Forex, Material, Energy), Schedules, Parts with Approval Workflow (Pending Approvals → Pending PO → Pending GPM → History)"
      },
      {
        "name": "Forecasting",
        "description": "Schedules (CF Cycles/Year) with View/Update, CF Cycles with Manual Override, Download Price Forecasting Excel"
      }
    ],
    "technologies": [
      "Python",
      "AG Grid",
      "Power Automate",
      "Angular",
      "Data Analytics"
    ],
    "users": "Sales KAMs, SCP-IN team, PS-IN/RGB, rBUs, CTG-IN",
    "results": [
      "Digitized and automated end-to-end CMD and SCP workflows, eliminating manual Excel-based processes",
      "Seamless traceability across the value chain: Contracts (Quotation, LOI, PO) → Plan (TBP, CF) → Actuals (YEC, POE billing prices)",
      "System-driven PCR and volume forecast calculations ensuring consistency and accuracy",
      "Clear ownership and accountability for pricing, planning, and volume data",
      "Improved forecast accuracy and faster decision-making through reliable, timely, and explainable insights",
      "Reduced planning cycle times and manual effort across TBP and CF cycles"
    ],
    "successCriteria": [
      "100% traceability of price and volume changes across Contracts, Plans, Bottom Line, and Actuals",
      "Consistent, explainable, and auditable PCR calculations with full audit trails",
      "Measurable improvement in productivity and efficiency driven by reduced manual effort and cycle times",
      "Improved forecast accuracy across TBP and CF cycles with stronger alignment to Actuals",
      "High adoption and sustained usage of CRISP by CMD and SCP teams",
      "Single, trusted version of Target Cross outputs used for reviews and decision-making"
    ]
  },
  {
    "id": "ecu-diagnosis-assist",
    "title": "MSIL – ECU Diagnosis Assist",
    "category": "AI",
    "summary": "AI-assisted diagnostic platform that transforms physical, reactive warranty investigations into a digital, data-driven process — enabling faster, more accurate, and standardized claim decisions.",
    "impact": "Investigation time: Days → Minutes | NTF reduction: 30–40%",
    "period": "2024 – Present",
    "organization": "Bosch Ltd",
    "problem": "Current warranty and quality investigations are parts-return driven, manual, and time-consuming, resulting in long investigation cycles (days/weeks), unnecessary parts replacement and logistics cost, high dealer dependency and variability in diagnosis quality, and limited use of available vehicle, diagnostic, and field data.",
    "solution": "ECU Diagnosis Assist transforms physical, reactive investigations into a digital, data-driven, AI-assisted diagnostic process. It enables faster, more accurate, and standardized claim decisions by leveraging AI-guided diagnostics to identify defect vs. non-defect cases, reducing unnecessary part returns and NTF (No Trouble Found) cases.",
    "technologies": [
      "AI",
      "Machine Learning",
      "Data Analytics",
      "Python"
    ],
    "users": "Dealers / Service Technicians, MSIL Warranty & Claims Teams, Customer Quality Teams",
    "results": [
      "Reduce end-to-end investigation time from days to minutes",
      "Enable AI-guided dealer diagnostics to identify defect vs. non-defect cases",
      "Reduce unnecessary part returns and NTF (No Trouble Found) cases",
      "Improve claim accuracy, consistency, and customer satisfaction",
      "Build a scalable foundation for future data-driven customer quality"
    ],
    "successCriteria": [
      "Investigation cycle time reduced from days to minutes",
      "NTF cases reduced by 30–40%",
      "Significant reduction in unnecessary parts returns",
      "Dealer adoption >80% in pilot phase",
      "Continuous improvement in diagnostic accuracy via AI learning"
    ]
  },
  {
    "id": "dike",
    "title": "DIKE – Document Insights Knowledge Engine",
    "category": "AI",
    "summary": "An LLM + RAG-powered knowledge platform that acts as a secure, internal ChatGPT — grounded entirely in Bosch engineering documentation, enabling data democratization and instant access to critical product knowledge.",
    "impact": "100+ visits/month | ~1,000 hours saved on information retrieval | Bosch India Engineering",
    "period": "2024 – Present",
    "organization": "Bosch Ltd",
    "problem": "Engineering teams spend significant time searching for information across servers, SharePoint folders, legacy reports, and multiple repositories. With many experts from conventional product development approaching retirement, critical engineering knowledge risks being lost. New engineers face steep onboarding curves to understand product history, system behavior, field learnings, and past design decisions. Teams frequently encounter information gaps — questions like: Have we seen this issue before? How did the product behave in the field? Where is the reference documentation?",
    "solution": "DIKE combines a Large Language Model with Retrieval-Augmented Generation (RAG), built on top of Bosch internal engineering data. Users can ask questions in plain natural language, and the platform retrieves the most relevant internal documents, generates context-aware answers, and provides source references and links for validation. Data from SharePoint and other systems is indexed into an Azure-based vector database, enabling engineers to interact with this knowledge instantly.",
    "technologies": [
      "LLM",
      "RAG",
      "Azure",
      "Vector Database",
      "GPT",
      "Python"
    ],
    "users": "Engineering Teams, New Joiners, Product Development Teams",
    "results": [
      "100+ visits per month from Bosch India engineering teams",
      "~1,000 hours of engineering time saved on information retrieval",
      "Enabled data democratization — critical engineering knowledge accessible to everyone",
      "Instant retrieval of relevant documents via plain natural language queries",
      "Context-aware answers grounded in internal product and engineering documentation",
      "Source references and document links provided for validation and traceability",
      "Preserved institutional knowledge from retiring domain experts"
    ],
    "successCriteria": [
      "Significant reduction in time spent searching for engineering information",
      "Faster onboarding for new engineers with instant access to product history and design decisions",
      "High adoption across engineering teams",
      "Accurate, context-aware responses grounded in internal documentation",
      "Multi-domain data connectivity unlocking new engineering insights across products and systems"
    ],
    "evaluation": [
      "Outcome-based system prompts — each prompt is written around the business outcome and the exact output the user needs, encoding the domain method rather than relying on generic chat",
      "Evaluation suite checks outputs against reference cases before any prompt or model change goes live"
    ]
  },
  {
    "id": "ai-drbfm",
    "title": "IRIS – AI-Assisted DRBFM",
    "category": "AI",
    "summary": "IRIS (Impact, Risk, Identification and Solving) — a 4-agent AI platform (plus a library-ranking agent and a document-grounded copilot) with a 6-step guided workflow that transforms DRBFM draft preparation from 3 weeks to 1 week, with source citations and mandatory expert validation. Nominated for Bosch People Awards 2026 (AI in Operations). Scaling across PS-GH and PS-DC R&D teams.",
    "impact": "DRBFM draft: 3 weeks → 1 week | 4 specialized AI agents | Nominated for People Awards 2026",
    "period": "2024 – Present",
    "organization": "Bosch Ltd",
    "problem": "Before any DRBFM risk discussion, engineers had to manually interpret requirements, drawings, documents, application conditions, past DRBFMs and expert inputs — taking approximately 3 weeks to prepare an initial draft. Engineering evidence was scattered across documents, drawings, sheets and old DRBFMs. Information had to be pulled together by hand for every review. The depth of the first draft hinged entirely on individual experience and expert availability. Insights from previous DRBFMs were hard to retrieve and apply. Every design change needs a DRBFM, so slow preparation delayed the review and ultimately the release.",
    "solution": "IRIS (Impact · Risk · Identification and Solving) connects engineering evidence and AI-assisted reasoning in one traceable, 6-step guided workflow: Set Context → Select Evidence → Impact Analysis → Risk Finding → Risk Matrix → Risk Solving — with source citations throughout. Four specialized AI agents power the platform: an Ingestion Agent that retrieves relevant information from engineering evidence, an Impact Agent that identifies functions affected by a design change, a Risk Finding Agent that explores possible failure modes, and a Risk Solving Agent that supports causes and actions for each identified risk. Historical DRBFM knowledge is reused, not lost. All AI recommendations come with source citations and mandatory expert validation — AI prepares, experts decide. The tool is product-agnostic by design, allowing it to scale across all PS-IN products.",
    "modules": [
      {
        "name": "Ingestion Agent",
        "description": "Retrieves relevant information from engineering evidence — documents, drawings, past DRBFMs, application conditions"
      },
      {
        "name": "Impact Agent",
        "description": "Identifies the functions affected by a design change, tracing each change to connected components"
      },
      {
        "name": "Risk Finding Agent",
        "description": "Explores possible failure modes across the design, providing a broader view of risks with historical context"
      },
      {
        "name": "Risk Solving Agent",
        "description": "Supports causes and actions for each identified risk, with source-linked suggestions wherever evidence is available"
      },
      {
        "name": "Library Ranking Agent",
        "description": "Ranks past DRBFMs from the org-wide library by relevance, so every new project starts from prior learnings"
      },
      {
        "name": "Copilot Chat",
        "description": "Project-scoped Q&A grounded in the uploaded documents, returning answers with citations and suggested actions"
      }
    ],
    "technologies": [
      "Claude (Azure AI Foundry)",
      "React + TypeScript",
      "FastAPI",
      "SQL Server",
      "Azure AD SSO",
      "Vision OCR",
      "Python"
    ],
    "users": "PS-SB/ENC-IN Product Engineers, L1–L4 DRBFM Certified Engineers, Design Engineers. Scaling across PS-GH and PS-DC R&D teams in India and Germany",
    "results": [
      "Reduced initial DRBFM draft preparation time from 3 weeks to 1 week",
      "Non-L1 engineers can now prepare DRBFM drafts with improved engineering depth — L1/L2 experts review and decide",
      "4 specialized AI agents deliver structured risk analysis with source citations and mandatory expert validation",
      "6-step guided workflow: Set Context → Select Evidence → Impact Analysis → Risk Finding → Risk Matrix → Risk Solving",
      "Historical DRBFM knowledge reused across projects — knowledge grows with every design review",
      "Product-agnostic architecture enables scaling across all PS-IN products",
      "Nominated for Bosch People Awards 2026 in AI in Operations category",
      "Under evaluation across PS-GH and PS-DC R&D teams; closely working with AI@DRBFM team in Germany and India"
    ],
    "successCriteria": [
      "DRBFM draft preparation time reduced from 3 weeks to 1 week, validated by user feedback",
      "High-quality AI outputs validated by L1-certified expert reviewers with source citations",
      "Adoption by non-L1 engineers for draft preparation, freeing expert time for validation and decisions",
      "Scaling across PS-GH, PS-DC and additional R&D teams in India and Germany",
      "Reusable engineering knowledge base that grows with every DRBFM project",
      "Repeatable foundation for faster releases and safer engineering decisions across product lines"
    ],
    "evaluation": [
      "Outcome-based system prompts — each agent is prompted for the exact output an engineer needs at that step: affected functions, failure modes with priority, root causes and countermeasures, in the DRBFM method's structure",
      "Evaluation suite checks agent outputs against reference cases before any prompt or model change goes live",
      "Self-scored confidence on every risk the Risk Finding Agent proposes, so engineers know where to focus review",
      "Grounded in uploaded evidence with citations for every recommendation — AI prepares, L1/L2 experts decide",
      "Every LLM call is audit-logged with token usage for cost tracking; retries and a circuit breaker keep the service stable"
    ],
    "architecture": [
      {
        "layer": "Users",
        "items": [
          "Product & design engineers",
          "Azure AD single sign-on"
        ]
      },
      {
        "layer": "Frontend · React + TypeScript",
        "items": [
          "6-step guided workflow",
          "Radial impact canvas & risk matrix",
          "AI agent orchestration",
          "Copilot chat panel"
        ]
      },
      {
        "layer": "Backend API · FastAPI",
        "items": [
          "Secure gateway to the LLM",
          "Document grounding",
          "Audit log & token tracking",
          "Retries + circuit breaker"
        ]
      },
      {
        "layer": "Async document worker",
        "items": [
          "PDF, Excel & text extraction",
          "Vision OCR for scanned pages",
          "Deduplicated, cached extraction"
        ]
      },
      {
        "layer": "AI & data",
        "items": [
          "Claude models via Azure AI Foundry",
          "SQL Server",
          "Blob storage",
          "Org-wide DRBFM library"
        ]
      }
    ]
  },
  {
    "id": "eaxle-change-eval",
    "title": "Change Evaluation AI Assistant – Bosch eAxle",
    "category": "AI",
    "summary": "An AI-powered copilot for eAxle validation engineers that transforms manual, expert-driven change evaluation into a structured, explainable, and repeatable AI-supported workflow — enabling faster and more consistent responses to OEM change requests and DVP updates.",
    "impact": "50+ visits | >250 hours of validation engineers' time saved on document preparation",
    "period": "2024 – Present",
    "organization": "Bosch Ltd",
    "problem": "Bosch eAxle development and validation teams face frequent OEM change requests and DVP (Design Verification Plan) updates that require rapid, accurate evaluation. Today's process is manual and expert-driven — identifying which tests to carry over, re-execute, or newly add depends heavily on individual knowledge and experience. This leads to inconsistent responses, slow turnaround times, lack of structured justification and document-level traceability, and reduced responsiveness to OEM queries during critical development and validation phases.",
    "solution": "The Change Evaluation AI Assistant acts as a copilot for validation engineers, providing AI-assisted decision support for OEM change requests and DVP evaluations. Built on Azure OpenAI GPT-5.2 with embeddings and MongoDB Atlas as a vector database, it retrieves relevant test histories, validation records, and engineering documentation to recommend tests for carry-over, re-execution, or new addition. A SerpAPI integration provides external perspectives on design changes. The React-based UI delivers clear justifications with document-level traceability, enabling engineers to respond quickly and consistently to market and OEM queries.",
    "technologies": [
      "Azure OpenAI",
      "GPT-5.2",
      "Embeddings",
      "MongoDB Atlas Vector DB",
      "React",
      "SerpAPI",
      "Python"
    ],
    "users": "eAxle Validation Engineers, Development Engineers, DVP Teams",
    "results": [
      "50+ visits from eAxle validation and development engineers",
      ">250 hours of validation engineers' time saved on document preparation",
      "Transformed manual change evaluation into a structured, explainable AI-supported workflow",
      "Faster identification of tests to carry over, re-execute, or newly add for each change request",
      "Clear justification with document-level traceability for every recommendation",
      "Improved responsiveness to OEM queries during development and validation phases",
      "Consistent, repeatable evaluations independent of individual expert availability"
    ],
    "successCriteria": [
      "Measurable reduction in OEM change request response time",
      "High accuracy of test carry-over and re-execution recommendations validated by experts",
      "Adoption by eAxle validation and development engineering teams",
      "Full document-level traceability for all AI-generated recommendations",
      "Standardized change evaluation process across eAxle product variants"
    ],
    "evaluation": [
      "Outcome-based system prompts — each prompt is written around the business outcome and the exact output the user needs, encoding the domain method rather than relying on generic chat",
      "Evaluation suite checks outputs against reference cases before any prompt or model change goes live"
    ]
  },
  {
    "id": "2wp-req-engineering",
    "title": "AI Requirements Engineering Assistant – Bosch 2WP",
    "category": "AI",
    "summary": "A fully deployed AI-powered platform that automates the requirements engineering lifecycle for Bosch Two-Wheeler & Powersports (2WP) — converting unstructured customer inputs into structured, categorized L1 and L2 engineering requirements with gap detection, conflict identification, and full traceability.",
    "impact": "Requirement drafting: Hours → Minutes | 50 engineers across 5 product lines",
    "period": "2024 – Present",
    "organization": "Bosch Ltd",
    "problem": "System engineers in the 2WP division manually convert unstructured customer inputs — meeting notes, emails, diagrams, and technical documents — into structured engineering requirements across L1 (high-level) and L2 (detailed) stages. This process is time-consuming, error-prone, and heavily dependent on individual expert knowledge. Engineers struggle with identifying gaps, missing information, and conflicts across requirement categories such as CAN Messages, Diagnostics, Monitoring, Fault Implementation, Hardware Tolerances, Software Implementations, and Calibration. With multiple product lines (ABS/Safety, Engine Management, Electric Powertrain, Connectivity, Vehicle Computer), maintaining consistency and traceability across teams is a significant challenge.",
    "solution": "A fully deployed AI-powered requirements engineering assistant that automates the entire L1-to-L2 lifecycle. Engineers upload documents (PDF, Excel, Word) and images (diagrams, whiteboard photos), and the AI generates structured, categorized L1 requirements automatically. It identifies missing information, assumptions, and gaps. After engineer review, the system generates detailed L2 requirements with test approaches, conflict detection against existing system specifications, and safety/cyber linkage. The platform includes DOORS integration for existing requirements, session history for saving and resuming work, Word document export, web search for datasheets and technical references, and an admin panel with usage analytics. Deployed on-premises within Bosch infrastructure with Azure AD SSO and SC2 data classification.",
    "modules": [
      {
        "name": "L1 Requirement Generation",
        "description": "Parses unstructured inputs (meeting notes, emails, diagrams) and generates clear, atomic, categorized L1 requirements across CAN, Diagnostics, Monitoring, Fault, Hardware, Software, and Calibration domains"
      },
      {
        "name": "L2 Requirement Decomposition",
        "description": "Decomposes L1 requirements into detailed L2 specifications with technical details, algorithms, interfaces, and constraints. Includes conflict detection and change impact analysis"
      },
      {
        "name": "Gap & Conflict Detection",
        "description": "Identifies missing requirements, assumptions, redundancies, and conflicts against existing system specifications and architecture"
      },
      {
        "name": "Traceability & Safety Linkage",
        "description": "Bidirectional traceability between L1/L2, design elements, diagnostics (DTCs), CAN signals, calibration parameters, tests, and safety/cyber work products"
      },
      {
        "name": "Document Management",
        "description": "Multi-format upload (PDF, Excel, Word, images), Word export, DOORS integration (read-only), and persistent session history"
      },
      {
        "name": "Admin & Analytics",
        "description": "User management via Azure AD SSO, usage analytics dashboard, and system monitoring for up to 50 concurrent engineers"
      }
    ],
    "technologies": [
      "Azure OpenAI",
      "GPT-5.1",
      "MongoDB Atlas",
      "React",
      "Python",
      "DOORS Integration",
      "Azure AD SSO",
      "SerpAPI"
    ],
    "users": "2WP System Engineers (up to 50 concurrent), Product Owners, across ABS/Safety, Engine Management, Electric Powertrain, Connectivity, Vehicle Computer product lines",
    "results": [
      "Reduced initial requirement drafting time from hours to minutes across all 2WP product lines",
      "Automated L1-to-L2 requirement decomposition with test approach suggestions and full traceability",
      "AI-driven gap detection identifies missing information, assumptions, and conflicts that manual reviews may overlook",
      "Standardized requirement format and categorization across 5 product lines ensuring cross-team consistency",
      "Domain knowledge embedded in the system, reducing dependency on individual experts and improving knowledge retention",
      "Production-deployed on-premises with SC2 data classification, Azure AD SSO, and support for 50 concurrent users"
    ],
    "successCriteria": [
      "Adoption by 2WP system engineers across all 5 product lines",
      "Measurable reduction in requirement creation cycle time from hours to minutes",
      "High accuracy in AI-generated requirements validated by engineering reviewers",
      "Complete bidirectional traceability between L1, L2, design elements, tests, and safety work products",
      "Consistent requirement quality and categorization across teams and product variants",
      "Successful on-premises deployment with SC2 compliance and cybersecurity clearance"
    ],
    "evaluation": [
      "Outcome-based system prompts — each prompt is written around the business outcome and the exact output the user needs, encoding the domain method rather than relying on generic chat",
      "Evaluation suite checks outputs against reference cases before any prompt or model change goes live"
    ]
  },
  {
    "id": "ask-maintenance",
    "title": "Ask Maintenance – LLM-Powered Troubleshooting Bot",
    "category": "AI",
    "summary": "An LLM-powered troubleshooting assistant for maintenance technicians that leverages historical SAP breakdown data and technician-documented repair measures to provide guided, context-aware troubleshooting — reducing MTTR by 35% at the Bosch Bidadi pilot plant.",
    "impact": "MTTR reduced by 35% | Improved technician productivity & machine utilization",
    "period": "2024 – Present",
    "organization": "Bosch Ltd",
    "problem": "Maintenance technicians on the shop floor face machine breakdowns that require rapid diagnosis and resolution. Critical troubleshooting knowledge is scattered across SAP breakdown records where technicians document their repair measures in free-text comments. This institutional knowledge is difficult to search, not structured for quick retrieval, and heavily dependent on experienced technicians being available. New or less experienced technicians struggle to find relevant past solutions, leading to longer Mean Time To Repair (MTTR), repeated trial-and-error approaches, reduced machine utilization, and production losses.",
    "solution": "Ask Maintenance is an LLM-powered troubleshooting bot that ingests historical SAP breakdown data — including technician-documented troubleshooting measures and repair comments — into a vector database. Built on Azure OpenAI GPT-5.2 with embeddings and MongoDB Atlas, it enables technicians to describe a machine issue in plain language and receive guided, step-by-step troubleshooting recommendations grounded in actual past repairs. A SerpAPI integration provides external technical references when needed. Piloted at the Bosch Bidadi manufacturing plant, the bot acts as a 24/7 digital maintenance expert that any technician can consult instantly.",
    "technologies": [
      "Azure OpenAI",
      "GPT-5.2",
      "Embeddings",
      "MongoDB Atlas Vector DB",
      "React",
      "SerpAPI",
      "Python",
      "SAP Integration"
    ],
    "users": "Maintenance Technicians, Shift Engineers, Plant Maintenance Teams (Bosch Bidadi Plant)",
    "results": [
      "Reduced Mean Time To Repair (MTTR) by 35% at the Bosch Bidadi pilot plant",
      "Improved technician productivity through guided, context-aware troubleshooting from historical SAP data",
      "Improved machine utilization by enabling faster breakdown resolution",
      "Preserved and democratized institutional maintenance knowledge from experienced technicians",
      "Enabled less experienced technicians to resolve issues independently using AI-guided recommendations"
    ],
    "successCriteria": [
      "Sustained 35% or greater reduction in MTTR across targeted machine groups",
      "High adoption by maintenance technicians across shifts at the Bidadi plant",
      "Measurable improvement in machine utilization and reduction in production downtime",
      "Accurate troubleshooting recommendations validated against actual repair outcomes",
      "Scalability for rollout to additional Bosch manufacturing plants"
    ],
    "evaluation": [
      "Outcome-based system prompts — each prompt is written around the business outcome and the exact output the user needs, encoding the domain method rather than relying on generic chat",
      "Evaluation suite checks outputs against reference cases before any prompt or model change goes live"
    ]
  },
  {
    "id": "fta-cth-classification",
    "title": "FTA & CTH Classification using GenAI",
    "category": "AI",
    "summary": "A GenAI-powered customs classification tool that automates CTH (Customs Tariff Heading) identification and FTA (Free Trade Agreement) applicability analysis — returning the nearest 3 matching HSN codes with duty rates, eliminating manual errors across 98 CBIC chapters, and enabling proactive FTA savings for Bosch India imports.",
    "impact": "50% reduction in penalties & bad cost | FTE reduction from 6 to 3 annually | Proactive FTA savings",
    "period": "2024 – Present",
    "organization": "Bosch Ltd",
    "problem": "Determining basic customs duty for imported parts/components in India involves a manual, error-prone process. The foreign trade and taxation teams at Bosch manually navigate the government CBIC portal, sifting through 98 chapter IDs to ascertain the correct CTH code and customs duty rates based on product type, make, and end use. Selecting an incorrect HSN code has two costly outcomes: if the chosen rate is lower than actual, Bosch receives customs notices for underpayment; if higher, Bosch incurs direct financial loss from overpayment. Additionally, Free Trade Agreements (FTAs) between India and countries of origin offer concessional duty rates, but neglecting to identify and apply applicable FTAs results in further direct losses — Bosch pays more customs duty than necessary. The entire process depends heavily on SME knowledge, lacks standardization, and carries significant compliance and financial risk.",
    "solution": "A GenAI-powered customs classification tool that comprehensively scans all 98 CBIC chapters and FTA notifications released by the Indian government. For indirect materials, users input product description, usage, material type, and dismantled status, and the tool returns the nearest 3 matching HSN codes along with corresponding BCD (Basic Customs Duty) and IGST rates. For FTA identification, the tool takes HSN and country of origin to surface applicable Free Trade Agreements with concessional duty rates and notification numbers. Built on Azure OpenAI GPT-5.2 with embeddings and MongoDB Atlas as a vector database, the system uses natural language search over the Custom Tariff dataset. A bulk update module enables the foreign trade team to batch-process FTA applicability, savings, and notification numbers across multiple parts. Change history tracking ensures full auditability of CTH, BCD, FTA, and IGST modifications. The project runs in 2 phases: Phase 1 (FTA) and Phase 2 (CTH).",
    "modules": [
      {
        "name": "CTH Classification",
        "description": "Natural language search across all 98 CBIC chapters — returns nearest 3 matching HSN codes with BCD and IGST rates based on product description, usage, material, and dismantled status"
      },
      {
        "name": "FTA Identification",
        "description": "Identifies applicable Free Trade Agreements based on HSN and country of origin, surfacing concessional duty rates and notification numbers from government FTA notifications"
      },
      {
        "name": "Bulk Update",
        "description": "Batch processing of FTA applicability, savings, notification numbers for multiple parts by country of origin and part description"
      },
      {
        "name": "Change History Tracking",
        "description": "Full audit trail tracking changes to CTH, BCD, FTA, and IGST classifications over time"
      }
    ],
    "technologies": [
      "Azure OpenAI",
      "GPT-5.2",
      "Embeddings",
      "MongoDB Atlas Vector DB",
      "React",
      "SerpAPI",
      "Python",
      "CBIC Data Integration"
    ],
    "users": "Foreign Trade Team (C/TXR-IN-F), Taxation Team (GS/OSD4-IN), Bosch India",
    "results": [
      "Automated CTH identification across all 98 CBIC chapters, returning nearest 3 matching HSN codes with duty rates",
      "Proactive FTA identification enabling concessional duty rates and direct cost savings on imports",
      "Reduced penalties and bad cost by 50% through accurate customs classification (Phase 1 target)",
      "FTE reduction from 6 to 3 annually for FTA and CTH classification turnaround",
      "Eliminated manual navigation of the CBIC portal and dependency on individual SME knowledge",
      "Bulk update capability for batch processing FTA applicability across multiple parts and countries of origin",
      "Full change history tracking ensuring compliance auditability for CTH, BCD, FTA, and IGST modifications"
    ],
    "successCriteria": [
      "Reduction in error observations from C/TAX or notices from Customs authorities",
      "50% reduction in penalties and bad cost after Phase 1 implementation",
      "Year-on-year increase in FTA savings realization percentage for Bosch India direct materials",
      "High adoption by foreign trade and taxation teams as the primary classification tool",
      "Accurate top-3 HSN code recommendations validated against expert classifications",
      "Quarterly metrics demonstrating sustained reduction in penalties, bad cost, and customs notices"
    ],
    "evaluation": [
      "Outcome-based system prompts — each prompt is written around the business outcome and the exact output the user needs, encoding the domain method rather than relying on generic chat",
      "Evaluation suite checks outputs against reference cases before any prompt or model change goes live"
    ]
  },
  {
    "id": "strategic-workforce-planning",
    "title": "Strategic Workforce Planning – PS/HRM-IN",
    "category": "Digital Transformation",
    "summary": "Led the rollout of a SaaS strategic workforce planning platform for Bosch India HR (PS/HRM-IN), then rebuilt the entire platform in-house with AI-assisted development when the licence ended in 2025 — keeping demand planning, gap analysis and people strategy capabilities while saving 10M INR a year in subscription costs.",
    "impact": "10M INR annual subscription savings | Platform rebuilt in-house with AI | Data-driven workforce decisions",
    "period": "2024 – Present",
    "organization": "Bosch Ltd",
    "problem": "Bosch India’s HR function (PS/HRM-IN) lacked a structured, data-driven approach to strategic workforce planning. Planning was fragmented across spreadsheets and manual processes, making it difficult to accurately forecast workforce demand, identify skill gaps, develop targeted people strategies, and align workforce plans with long-term business objectives. Without a unified platform, HR teams struggled with inconsistent data, limited scenario modeling capability, and slow turnaround on workforce insights needed for strategic decision-making.",
    "solution": "Identified and selected a SaaS vendor and led the full rollout for PS/HRM-IN — vendor selection, process design, implementation and stakeholder training — with structured modules for demand planning, gap analysis, people strategy and business alignment. The SaaS platform was licensed through 2025. Instead of renewing, we rebuilt the entire platform in-house using AI-assisted development, retaining the complete planning workflow and eliminating 10M INR in annual subscription costs.",
    "modules": [
      {
        "name": "Demand Planning",
        "description": "Forecasts future workforce requirements based on business growth projections, attrition trends, and strategic priorities"
      },
      {
        "name": "Gap Analysis",
        "description": "Identifies gaps between current workforce capabilities and future requirements across roles, skills, and competencies"
      },
      {
        "name": "People Strategy",
        "description": "Develops targeted strategies for talent acquisition, development, retention, and succession planning based on gap analysis outcomes"
      },
      {
        "name": "Business Alignment",
        "description": "Ensures workforce plans are aligned with long-term business goals, enabling scenario modeling and strategic what-if analysis"
      }
    ],
    "technologies": [
      "AI-Assisted Development",
      "In-house Platform",
      "Data Analytics",
      "Workforce Planning",
      "Cloud"
    ],
    "users": "PS/HRM-IN (Bosch India HR), HR Leadership, Business Unit Heads",
    "results": [
      "Rebuilt the full SaaS platform in-house with AI-assisted development after the licence ended in 2025",
      "10M INR saved every year in subscription costs",
      "Implemented a unified, data-driven strategic workforce planning platform for Bosch India HR",
      "Streamlined the end-to-end workforce planning process from fragmented spreadsheets to a single SaaS solution",
      "Enabled structured demand planning with forecasting based on business projections and attrition trends",
      "Systematic gap analysis identifying skill and capability gaps across the organization",
      "Data-driven people strategy development for talent acquisition, development, and succession planning",
      "Alignment of workforce plans with long-term business objectives through scenario modeling"
    ],
    "successCriteria": [
      "Successful SaaS vendor selection, implementation, and go-live for PS/HRM-IN",
      "Adoption by HR leadership and business unit heads as the primary workforce planning tool",
      "Measurable improvement in workforce forecast accuracy and planning cycle time",
      "Stakeholder training completed with high satisfaction and self-sufficiency",
      "Workforce plans demonstrably aligned with long-term business strategy and goals",
      "Sustained usage across planning cycles with continuous improvement in data quality"
    ],
    "role": "Led SaaS vendor selection and rollout for PS/HRM-IN. When the licence ended in 2025, led the AI-assisted rebuild of the entire platform in-house — replacing a recurring subscription with a Bosch-owned solution."
  },
  {
    "id": "roin-one-hr-dashboard",
    "title": "ROIN One HR Dashboard – Unified Workforce Analytics",
    "category": "Data Analytics",
    "summary": "A unified, full-stack HR analytics platform that consolidates siloed workforce data across 40,000 Bosch India employees and 17 manufacturing plants into a single Databricks-powered dashboard — giving HR leadership real-time, end-to-end visibility across Demography, Attrition, Talent Acquisition, Talent Profile, and Rewards.",
    "impact": "50% reduction in HR reporting time | Analytics at management’s fingertips | 40,000 employees across 17 plants, BGSW and corporate",
    "period": "2025 – Present",
    "organization": "Bosch Ltd",
    "problem": "HR data for 40,000 Bosch India employees was fragmented across multiple independent systems — Talent Acquisition, Performance Management, Rewards & Recognition, Demography (central team), and Login/WFO/WFH data. Each function maintained its own data silo with no unified view available to HR leadership or plant management. This made it impossible to get a consolidated picture of the workforce, slowed down reporting, and limited the ability to make timely, data-driven HR decisions across Bosch India’s 17 manufacturing plants.",
    "solution": "Designed and led the development of the ROIN One HR Dashboard — a centralized analytics platform that mirrors and integrates all siloed HR data into a Databricks instance. Structured data models were built and published to a Databricks SQL Warehouse, consumed by a Python backend, and surfaced through a React and Vue-based frontend with layered access control. The platform provides HR leadership and management with a single, real-time view of the entire Bosch India workforce across all associate dimensions — from demography and attrition to talent acquisition and rewards.",
    "modules": [
      {
        "name": "Demography",
        "description": "End-to-end associate demographic insights — headcount distribution, age, tenure, gender diversity, and location-wise breakdowns across 17 manufacturing plants"
      },
      {
        "name": "Attrition",
        "description": "Attrition trends, patterns, and early indicators across business units, plants, and tenure bands — enabling proactive retention strategies"
      },
      {
        "name": "Talent Profile",
        "description": "Consolidated talent profiles including skills, qualifications, performance indicators, and career history for associates across Bosch India"
      },
      {
        "name": "Rewards & Recognition",
        "description": "Visibility into rewards distribution, recognition patterns, and alignment with performance outcomes across the organization"
      },
      {
        "name": "Talent Acquisition",
        "description": "Real-time recruitment pipeline status — open positions, hiring progress, offer conversions, and time-to-hire metrics across functions and plants"
      }
    ],
    "technologies": [
      "Databricks",
      "SQL Warehouse",
      "Python",
      "React",
      "Vue",
      "Azure",
      "Layered Access Control"
    ],
    "users": "HR Leadership, Plant Managers, Business Unit Heads — across Bosch India’s 17 manufacturing plants",
    "results": [
      "Consolidated HR data for 40,000 Bosch India employees from 5+ siloed systems into a single Databricks-powered platform",
      "50% reduction in HR reporting time through automated data pipelines and real-time dashboards",
      "Enabled data-driven decision-making with analytics readily available to HR and plant management",
      "End-to-end workforce visibility across Demography, Attrition, Talent Profile, Rewards, and Talent Acquisition",
      "Layered access control ensuring the right level of data visibility for each stakeholder group",
      "Transformed HR insights into active leadership talking points, driving strategic workforce conversations across Bosch India"
    ],
    "successCriteria": [
      "Successful go-live in March 2026 with adoption by HR leadership and plant managers across all 17 plants",
      "Sustained 50% or greater reduction in HR reporting effort post go-live",
      "All 5 data domains (Demography, Attrition, Talent Profile, Rewards, Talent Acquisition) live and up-to-date",
      "High adoption and regular usage by management as the primary HR analytics interface",
      "Data accuracy validated against source systems with layered access control enforced across user roles",
      "Measurable improvement in speed and quality of HR decision-making at leadership level"
    ]
  },
  {
    "id": "prop-el",
    "title": "PROP-EL – Prohibition of Parts – End of Life",
    "category": "Data Analytics",
    "summary": "A big data-driven dashboard and analytics solution that identifies non-moving and prohibition-eligible parts across 50,000+ part numbers and 820 suppliers — enabling transparent prohibition alignment between M/PU, BU, rBU, and MA, and supporting a 33–37% purchase volume reduction through elimination of unutilized part numbers.",
    "impact": "33–37% PV reduction | ~6,900 unutilized PNs identified | 194 MEUR purchase volume transparency",
    "period": "2024 (Completed)",
    "organization": "Bosch Ltd",
    "problem": "Bosch’s purchasing organization manages ~50,000 part numbers across 820 suppliers with a purchase volume of 194 MEUR, but only 30% (~15,330) of these part numbers are active. Supply chain planning and price planning year-on-year are complicated by this large volume of dormant parts. For CONV (conventional powertrain) alone, the dataset includes 180,000 line items. Proposing prohibition is challenging because pump-level prohibition differs from component-level prohibition, and alignment with BU prohibition strategy and delivery obligations adds complexity. Non-moving and exotic parts create firefighting situations, and supplier insolvencies or exits — common in CONV — amplify cost risks for parts that may no longer be needed.",
    "solution": "A big data approach for data collation and analysis across 6 years of purchasing data (2018–2023) from PS consolidation onwards, covering IP, NHA, VE, UP, and UIN categories across JP, IN, DE, BR, and TH locations. The PROP-EL dashboard provides interactive analytics with multiple selection criteria, part number search functionality, Plan vs Actual comparisons for quantity and purchase volume, and annual trend distributions. The pilot at CONV @ RBJP identified ~300 unique PNs with planned quantities but zero deliveries, and ~6,600 unique PNs with zero planned quantity and zero deliveries — all representing unrealized purchase volume affecting PUR performance. Findings were shared with JP purchasing management, stakeholders, PS-AB, and MA to jointly define a roadmap for inclusion into the prohibition campaign.",
    "modules": [
      {
        "name": "Data Collation",
        "description": "Big data approach aggregating 6 years of purchasing data (2018–2023) across IP, NHA, VE, UP, UIN categories and 5 country locations (JP, IN, DE, BR, TH)"
      },
      {
        "name": "PROP-EL Dashboard",
        "description": "Interactive dashboard with PN search, multiple selection criteria, Plan vs Actual charts for quantity and PV, and annual trend distributions for PN count and purchase volume"
      },
      {
        "name": "Non-Moving Parts Analysis",
        "description": "Identification of PNs with planned quantities but no deliveries (~300 PNs) and PNs with zero planning and zero deliveries (~6,600 PNs)"
      },
      {
        "name": "Prohibition Alignment",
        "description": "Transparency layer for prohibition alignment between M/PU, BU, rBU, and MA with roadmap for inclusion into prohibition campaigns"
      }
    ],
    "technologies": [
      "Big Data",
      "Data Analytics",
      "Dashboard",
      "Power BI",
      "Python"
    ],
    "users": "M/PPS-DC-CO (Project Owner: Krishna C A, Mentor: Rajesh V), RBIN/BDO-DT (Santhosh Kumar, Dhiraj P), JP Purchasing Management, PS-AB, MA, BU and rBU stakeholders",
    "results": [
      "Identified ~6,900 unutilized part numbers (~300 with planned qty but no deliveries + ~6,600 with zero planning and zero deliveries)",
      "Projected 33–37% purchase volume reduction through prohibition of unutilized part numbers (CONV: 113→71 MEUR, IP-P00400: 191→128 MEUR by 2031)",
      "Created full transparency across 194 MEUR purchase volume, 820 suppliers, and 50,000+ part numbers",
      "Interactive dashboard with 6 years of purchasing data enabling data-driven prohibition decisions",
      "Enabled prohibition alignment between M/PU, BU, rBU, and MA with structured stakeholder engagement",
      "Minimized firefighting risks from exotic/non-moving parts and supplier insolvency exposure in CONV"
    ],
    "successCriteria": [
      "Dashboard deployed with 6 years of purchasing data across all 5 country locations",
      "Stakeholder alignment completed with JP purchasing management, PS-AB, and MA",
      "Prohibition roadmap defined and integrated into prohibition campaign",
      "Measurable reduction in non-moving parts and associated purchase volume",
      "Reduced cost impact from supplier insolvencies through proactive prohibition of unutilized parts",
      "Pilot findings at CONV @ RBJP validated and extended to broader scope"
    ]
  },
  {
    "id": "variant-optimizer",
    "title": "AI-Based Variant Optimizer – Camshaft Rationalization",
    "category": "AI",
    "summary": "An AI agent that compares 1,500+ camshaft variant drawings against master specifications to identify rationalizable part numbers — achieving 20–22% part number reduction across 200+ components, streamlining the supply chain and reducing costs for diesel inline pump production.",
    "impact": "12M INR annual recurring savings | 20–22% part numbers rationalized | 200+ components analyzed",
    "period": "2024 (Completed)",
    "organization": "Bosch Ltd",
    "problem": "Bosch had accumulated over 1,500 variants of camshafts for the diesel inline pump, primarily due to design indiscipline — the design team released new drawings with unique part numbers for every customer demand, even when specifications were identical or nearly identical to existing parts. The organization estimated that at least 30% of camshafts shared the same specifications but carried different part numbers. This variant explosion made supply chain management inefficient, increased inventory complexity, and drove up costs through unnecessary tooling, procurement, and logistics for duplicate parts.",
    "solution": "Built an AI agent that systematically compares all offer drawings against the master drawing to identify rationalizable part numbers. The Streamlit-based front end, hosted on Azure with AI Search, allows designers to upload a master drawing and key in basic dimensions. The agent then crawls across all part numbers in the system, extracts and compares dimensions from engineering drawings, and identifies part numbers with matching or equivalent specifications that can be consolidated. Results are loaded into Excel for review and rationalization decisions. Executed as a one-time, mission-mode activity across 200+ components.",
    "technologies": [
      "Azure AI Search",
      "Streamlit",
      "Azure",
      "Python",
      "AI Agent",
      "Document Intelligence"
    ],
    "users": "Design Engineers, Supply Chain Teams, Production Planning",
    "results": [
      "Analyzed 1,500+ camshaft variants across 200+ components in mission-mode execution",
      "Achieved 20–22% part number rationalization across all analyzed components",
      "Automated extraction and comparison of dimensions from engineering drawings against master specifications",
      "Enabled data-driven rationalization decisions with structured Excel output for review",
      "Streamlined supply chain by eliminating duplicate part numbers with identical specifications",
      "Reduced inventory complexity, tooling costs, and procurement overhead from variant explosion",
      "Delivered 12 million INR in annual recurring savings through supply chain optimization and part number consolidation"
    ],
    "successCriteria": [
      "200+ components fully analyzed with rationalization recommendations generated",
      "20–22% part number reduction validated by design and supply chain teams",
      "Accurate dimension extraction and comparison against master drawing specifications",
      "Rationalization decisions acted upon with measurable supply chain cost reduction",
      "Design team adoption of rationalized part numbers for future orders",
      "One-time mission-mode execution completed within target timeline"
    ],
    "evaluation": [
      "Outcome-based system prompts — each prompt is written around the business outcome and the exact output the user needs, encoding the domain method rather than relying on generic chat",
      "Evaluation suite checks outputs against reference cases before any prompt or model change goes live"
    ]
  },
  {
    "id": "bom-rfq-assistant",
    "title": "BoM Generator & RFQ Assistant",
    "category": "AI",
    "summary": "An AI-powered web platform for throttle-valve actuator quotations (DV-E / RKL-E) that automates Bill of Materials generation with pricing, converts multi-format customer RFQ documents into structured Excel with 99.8%+ completeness, and provides a Bosch knowledge base for semantic evaluation of requirements — deployed on Azure Static Web Apps with GitHub CI/CD.",
    "impact": "RFQ processing: Hours → Minutes | 99.8%+ extraction completeness | 34 customer formats supported",
    "period": "2024 – Present",
    "organization": "Bosch Ltd",
    "problem": "The throttle-valve actuator quotation process (DV-E / RKL-E) involved significant manual effort across multiple stages. Generating Bills of Materials required engineers to manually select components, apply pricing rules, and handle currency conversions. Customer RFQ documents arrived in widely varying formats — from VW Lastenheft to Ford specifications — across 34 different customers, each with unique layouts, tables, charts, and sometimes German-language content. Converting these into structured, comparable Excel formats was time-consuming, error-prone, and required per-customer setup. Additionally, evaluating RFQ requirements against Bosch's own product specifications and standards required engineers to manually search through internal PDFs, with no systematic way to assess compliance or identify gaps across requirement rows.",
    "solution": "A comprehensive AI-powered web platform deployed on Azure Static Web Apps with GitHub CI/CD (v0.21.1) that addresses the full quotation lifecycle through three integrated modules. The BoM Generator enables family and diameter selection with automatic bill of materials construction from fixed rules, configurable component inclusion/exclusion, INR pricing with real-time currency conversion, Bosch-branded Excel export, and full generation history. The RFQ-to-Excel module reads customer requirement PDFs in any format across 34 customers without per-customer setup — extracting sections, tables, and charts as images, translating German to English, adding page number references, and achieving 99.8%+ field completeness. The Bosch Knowledge Base & Evaluation module allows users to upload Bosch PDFs, perform semantic and keyword search, and generate verdicts per RFQ row with source citations for compliance assessment.",
    "modules": [
      {
        "name": "BoM Generator",
        "description": "Family/diameter selection with automatic BoM construction from fixed rules, configurable components, INR pricing with currency conversion, Bosch-branded Excel export, and generation history tracking"
      },
      {
        "name": "RFQ → Excel",
        "description": "Reads customer requirement PDFs in any format (34 customers, no per-customer setup), extracts sections, tables as images, charts as images, German→English translation, page number references — 99.8%+ field completeness"
      },
      {
        "name": "Bosch Knowledge Base & Evaluation",
        "description": "Upload Bosch PDFs for semantic + keyword search, generates verdict per RFQ row with source citations for compliance assessment against Bosch product specifications"
      }
    ],
    "technologies": [
      "Azure Static Web Apps",
      "GitHub CI/CD",
      "Azure OpenAI",
      "OCR",
      "Document Intelligence",
      "Python",
      "React"
    ],
    "users": "Sales Engineers, Quotation Teams, Product Management (DV-E / RKL-E Throttle-Valve Actuators)",
    "results": [
      "Automated end-to-end BoM generation with pricing, currency conversion, and Bosch-branded Excel export",
      "RFQ document processing across 34 customer formats without any per-customer setup or configuration",
      "99.8%+ field extraction completeness from customer requirement PDFs including tables, charts, and mixed-language content",
      "Automatic German-to-English translation with page number traceability for every extracted requirement",
      "Semantic knowledge base enabling compliance evaluation of RFQ requirements against Bosch product specifications",
      "Verdict generation per RFQ row with source citations — no invented content, full traceability to uploaded Bosch documents",
      "Standardized, structured output across all customer formats enabling faster comparison and gap identification",
      "Early visibility into compliance gaps and risks during the quotation phase"
    ],
    "successCriteria": [
      "99.8%+ extraction completeness maintained across all 34 supported customer RFQ formats",
      "BoM generation with accurate pricing and currency conversion validated by quotation teams",
      "Adoption by sales engineers and quotation teams as the primary RFQ processing tool",
      "Accurate semantic search and verdict generation validated against manual expert evaluations",
      "Measurable reduction in RFQ intake and quotation preparation time",
      "Zero hallucinated content — all verdicts traceable to source documents with citations"
    ],
    "evaluation": [
      "Outcome-based system prompts — each prompt is written around the business outcome and the exact output the user needs, encoding the domain method rather than relying on generic chat",
      "Evaluation suite checks outputs against reference cases before any prompt or model change goes live"
    ]
  },
  {
    "id": "dbc-req-generator",
    "title": "DBC → Requirements Document Generator",
    "category": "Digital Transformation",
    "summary": "A web application that converts customer DBC files into draft CAN requirement specifications in the Bosch Word template — reducing document preparation from ~10 days to ~2 days (~80% effort reduction) with built-in DBC quality checks and consistent, error-free output.",
    "impact": "~80% effort reduction per document | 10 days → 2 days | Built-in DBC quality checks",
    "period": "2024 – Present",
    "organization": "Bosch Ltd",
    "problem": "Some OEMs send their CAN communication requirements only as a DBC file, with no requirements document. Before development can start, a Bosch 2WP engineer has to read every message and signal and write the CAN requirement specification by hand. For one vehicle network that takes about 10 working days. The work is repetitive and easy to get wrong: bit positions, ranges, default and invalid values are all copied by hand, leading to errors that propagate into development.",
    "solution": "A web application that turns the customer DBC into a draft CAN requirement specification in the Bosch Word template. The engineer uploads the DBC file in the browser, chooses the ECU(s) to document (e.g. ABS, or all ECUs), marks messages as same-as-general-spec or not-requested where needed, and downloads the Word document. For each ECU the document is split into Transmit and Receive messages and signals. For every message it lists the transmitter, receivers, periodicity and DLC. For every signal it lists unit, range, resolution, invalid values, byte/bit layout, default value and value tables. The table of contents, header, footer and cover page are filled in automatically. The tool also performs a DBC quality check — listing problems such as overlapping signals, ranges that don't fit the bit length, missing units and missing receivers — which can be raised with the OEM early.",
    "technologies": [
      "Python",
      "React",
      "Azure",
      "GitHub Actions",
      "CI/CD"
    ],
    "users": "Bosch 2WP Engineers, System Engineers, CAN Communication Teams",
    "results": [
      "Draft preparation reduced from ~10 days to ~2 days — roughly 80% less effort per document",
      "Fewer errors: every value is calculated directly from the DBC instead of being retyped by hand",
      "Built-in DBC quality check automatically identifies overlapping signals, range/bit-length mismatches, missing units and missing receivers",
      "DBC quality issues can be raised with the OEM early in the process, before development begins",
      "Consistent output: every document follows the same Bosch template and structure, regardless of who generates it",
      "Faster start of development: requirements are ready for review within days of receiving the DBC",
      "Customer DBC files processed in memory and never stored, ensuring data security"
    ],
    "successCriteria": [
      "~80% reduction in document preparation effort validated by 2WP engineering teams",
      "Accurate extraction of all message and signal parameters from DBC files",
      "Consistent Bosch Word template output across all generated documents",
      "DBC quality issues identified and flagged before development begins",
      "Adoption by 2WP engineers as the standard tool for CAN requirement specification generation",
      "Secure processing with Bosch account authentication and MFA"
    ]
  },
  {
    "id": "agentic-customer-intelligence",
    "title": "Agentic AI Customer Intelligence Platform",
    "category": "AI",
    "summary": "An agentic AI platform that ingests and classifies stakeholder emails from SQW (field quality) and Sales teams across 3 OEMs (Tata, MSIL, M&M), scoring each thread on 8 polarity dimensions to give C-suite leaders a real-time, citation-backed intelligence briefing — replacing reactive, post-mortem analysis with early-warning alerts and a centralized, searchable knowledge base per OEM.",
    "impact": "3 OEMs onboarded | 8 scoring dimensions | Productionized with automated daily pipelines",
    "period": "2025 – Present",
    "organization": "Bosch Ltd",
    "problem": "Bosch management visiting OEM customers had no structured way to prepare on current burning issues. Customer intelligence was scattered across individual email threads in SQW (field complaints / downstream quality) and Sales (upstream topics like acquisitions, commercial negotiations) teams. Issues surfaced only after escalation, subtle sentiment shifts went unnoticed for months, communication knowledge was tribal and fragmented across reps, and there was no shared analytical framework — leading to inconsistent, post-mortem analysis rather than proactive relationship management.",
    "solution": "An agentic AI platform that productionizes stakeholder-email data pipelines from PoC to production. Email data is collected via two pipelines: a one-time Power Automate backfill of 6 months of legacy mailbox history (since Jan 2025) to seed the knowledge base, and a daily scheduled bot (Power Automate, 11:30 PM) that auto-routes emails from specified customer domains through Outlook folders → OneDrive → Azure Blob (month-wise Excel files) → the platform. The platform ingests and classifies email threads, scoring each on 8 polarity dimensions across Quality and Sales contexts. Three views are provided: a Dashboard with OEM-level score snapshots and confidence ratings, a Portfolio view for strategic customer briefings (Tata, MSIL, M&M), and an Ask Engine for citation-backed Q&A with confidence scoring. The platform enables C-suite leaders to walk into OEM meetings fully prepared on current issues, sentiment trends, and relationship health.",
    "modules": [
      {
        "name": "Data Pipeline — Backfill",
        "description": "One-time Power Automate bulk load of 6-month email history from legacy mailboxes to seed the knowledge base and establish baseline OEM relationship scores"
      },
      {
        "name": "Data Pipeline — Daily Bot",
        "description": "Automated nightly collection (11:30 PM) capturing emails from specified customer domains via Outlook → OneDrive → Azure Blob → Platform, with no manual email dumps required"
      },
      {
        "name": "8-Dimension Polarity Scoring",
        "description": "Scores every email thread across 8 dimensions — including Response Velocity & Closure Discipline, Technical Authority & Problem-Solving Depth, Ownership Clarity & Governance Structure, Deal Progression & Program Velocity, Commercial Power & Value Positioning, and Customer Engagement Depth & Strategic Access"
      },
      {
        "name": "Dashboard & Portfolio",
        "description": "OEM-level intelligence briefings with score snapshots, confidence ratings, overall summaries, and dimension-wise polarity charts for Quality and Sales contexts across Tata, MSIL, and M&M"
      },
      {
        "name": "Ask Engine",
        "description": "Citation-backed Q&A interface enabling natural language queries across the OEM knowledge base with confidence scoring and source thread references"
      }
    ],
    "technologies": [
      "Agentic AI",
      "Power Automate",
      "Azure Blob",
      "Neo4j",
      "Vector Database",
      "Python",
      "React"
    ],
    "users": "C-Suite Leaders, Senior Management, Sales Leadership, SQW (Quality) Leadership — for OEM visit preparation and strategic relationship management",
    "results": [
      "3 OEMs onboarded (Tata, MSIL, M&M) with continuous email thread scoring across Quality and Sales dimensions",
      "Early-warning alerts fire the moment sentiment or risk shifts — replacing late signal detection that surfaced issues only after escalation",
      "Continuous 8-dimension scoring tracks customer preference and strategy shifts in real time — eliminating months of missed early indicators",
      "One centralized, searchable intelligence base per OEM — replacing scattered communication and tribal knowledge across reps",
      "Standardized analytical framework across the entire OEM portfolio — replacing inconsistent, post-mortem analysis",
      "Automated daily email collection with clean data boundary — no manual email dumps from teams",
      "C-suite leaders can walk into OEM management meetings fully prepared on current burning issues, sentiment trends, and relationship health"
    ],
    "successCriteria": [
      "Successful transition from PoC to production with automated daily email pipelines",
      "High adoption by C-suite and senior management for OEM visit preparation",
      "8-dimension polarity scoring validated against actual relationship outcomes",
      "Incremental knowledge base refresh operational with Neo4j + vector store",
      "Automated re-scoring on new threads with alerting for sentiment shifts",
      "Coverage extended across all strategic OEM accounts"
    ],
    "evaluation": [
      "Outcome-based system prompts — each prompt is written around the business outcome and the exact output the user needs, encoding the domain method rather than relying on generic chat",
      "Evaluation suite checks outputs against reference cases before any prompt or model change goes live"
    ]
  }
];

const DEFAULT_ROLE = 'Built the working PoC myself to show stakeholders what was possible, secured sign-off, then led production delivery as a turnkey project &mdash; coordinating developers, solution architects, the quality coordinator for document management, and the cybersecurity team for TARA.';

async function loadProjects() {
  try {
    const response = await fetch('projects.json');
    if (!response.ok) throw new Error('Fetch failed');
    allProjects = await response.json();
  } catch (error) {
    console.warn('Falling back to embedded project data:', error.message);
    allProjects = fallbackProjects;
  }
  renderFilters();
  renderProjects(allProjects);
}

// ==========================================
// Filter Buttons
// ==========================================
function renderFilters() {
  const filterBar = document.getElementById('filterBar');
  const categories = ['All', ...new Set(allProjects.map(p => p.category))];

  filterBar.innerHTML = categories.map((cat, i) =>
    `<button class="filter-btn${i === 0 ? ' active' : ''}" data-filter="${cat}">${cat}</button>`
  ).join('');

  filterBar.addEventListener('click', (e) => {
    if (!e.target.classList.contains('filter-btn')) return;

    filterBar.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');

    const filter = e.target.dataset.filter;
    const filtered = filter === 'All' ? allProjects : allProjects.filter(p => p.category === filter);
    renderProjects(filtered);
  });
}

// ==========================================
// Project Cards
// ==========================================
function renderProjects(projects) {
  const grid = document.getElementById('projectsGrid');

  if (projects.length === 0) {
    grid.innerHTML = '<p style="color: var(--text-light); grid-column: 1/-1;">No projects found in this category.</p>';
    return;
  }

  grid.innerHTML = projects.map(project => `
    <div class="project-card" data-id="${project.id}">
      <span class="card-arrow">&rarr;</span>
      <span class="card-category">${project.category}</span>
      <h3>${project.title}</h3>
      <p class="card-summary">${project.summary}</p>
      <p class="card-impact">${project.impact}</p>
      <p class="card-period">${project.organization} &middot; ${project.period}</p>
    </div>
  `).join('');

  // Attach click handlers
  grid.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
      const project = allProjects.find(p => p.id === card.dataset.id);
      if (project) openModal(project);
    });
  });
}

// ==========================================
// Modal
// ==========================================
function openModal(project) {
  const overlay = document.getElementById('modalOverlay');
  const body = document.getElementById('modalBody');

  let modulesHTML = '';
  if (project.modules && project.modules.length > 0) {
    modulesHTML = `
      <div class="modal-section">
        <h3>Modules</h3>
        <table class="module-table">
          <thead><tr><th>Module</th><th>Description</th></tr></thead>
          <tbody>
            ${project.modules.map(m => `<tr><td><strong>${m.name}</strong></td><td>${m.description}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  const role = project.role || DEFAULT_ROLE;
  const roleHTML = `
    <div class="modal-section modal-role">
      <h3>My Role</h3>
      <p>${role}</p>
    </div>
  `;

  let archHTML = '';
  if (project.architecture && project.architecture.length > 0) {
    archHTML = `
      <div class="modal-section">
        <h3>Architecture</h3>
        <div class="arch-diagram">
          ${project.architecture.map(l => `
            <div class="arch-layer">
              <span class="arch-layer-name">${l.layer}</span>
              <div class="arch-items">${l.items.map(it => `<span class="arch-item">${it}</span>`).join('')}</div>
            </div>
          `).join('<div class="arch-arrow">&darr;</div>')}
        </div>
      </div>
    `;
  }

  let evalHTML = '';
  if (project.evaluation && project.evaluation.length > 0) {
    evalHTML = `
      <div class="modal-section">
        <h3>AI Quality &amp; Evaluation</h3>
        <ul>
          ${project.evaluation.map(e => `<li>${e}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  let techHTML = '';
  if (project.technologies && project.technologies.length > 0) {
    techHTML = `
      <div class="modal-section">
        <h3>Technologies</h3>
        <div class="tech-tags">
          ${project.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('')}
        </div>
      </div>
    `;
  }

  let resultsHTML = '';
  if (project.results && project.results.length > 0) {
    resultsHTML = `
      <div class="modal-section">
        <h3>Results & Impact</h3>
        <ul>
          ${project.results.map(r => `<li>${r}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  let successHTML = '';
  if (project.successCriteria && project.successCriteria.length > 0) {
    successHTML = `
      <div class="modal-section">
        <h3>Success Criteria</h3>
        <ul>
          ${project.successCriteria.map(s => `<li>${s}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  body.innerHTML = `
    <span class="modal-category">${project.category}</span>
    <h2>${project.title}</h2>
    <p class="modal-meta">${project.organization} &middot; ${project.period}${project.users ? ' &middot; Users: ' + project.users : ''}</p>

    <div class="modal-section">
      <h3>Problem</h3>
      <p>${project.problem}</p>
    </div>

    <div class="modal-section">
      <h3>Solution</h3>
      <p>${project.solution}</p>
    </div>

    ${roleHTML}
    ${archHTML}
    ${modulesHTML}
    ${evalHTML}
    ${techHTML}
    ${resultsHTML}
    ${successHTML}
  `;

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalOverlay').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// ==========================================
// Mobile Nav Toggle
// ==========================================
document.getElementById('navToggle').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

// Close mobile nav on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});

// ==========================================
// Navbar scroll effect
// ==========================================
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  const scrollY = window.scrollY;

  if (scrollY > 10) {
    navbar.style.boxShadow = '0 1px 8px rgba(0,0,0,0.08)';
  } else {
    navbar.style.boxShadow = 'none';
  }
  lastScroll = scrollY;
});

// ==========================================
// Scroll to Top
// ==========================================
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ==========================================
// Scroll Animations
// ==========================================
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.section, .hero').forEach(section => {
  section.classList.add('fade-in');
  fadeObserver.observe(section);
});

// ==========================================
// Active Nav Link Highlighting
// ==========================================
const navLinksAll = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    if (window.scrollY >= top) {
      current = section.getAttribute('id');
    }
  });
  navLinksAll.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

// ==========================================
// Initialize
// ==========================================
document.addEventListener('DOMContentLoaded', loadProjects);
