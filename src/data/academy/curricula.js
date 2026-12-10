// Public curriculum transcribed from the sixteen numbered HIWA course specifications.
// Shared delivery and evaluation requirements are factored out; each lab retains all of its topics and exercises.
export const deliveryStandard = {
  "format": "Professional skills lab | Trainer-led, practical workplace enablement",
  "cohort": "20–25 participants; one lead trainer and one lab facilitator",
  "masterclass": "A 100–200-person masterclass may demonstrate selected modules and use group exercises; individual practical completion requires the full lab and assessment.",
  "labSafety": "Use synthetic datasets and isolated practice accounts. No live transactions, confidential records or production changes. Trainer must test exercises and provide offline alternatives before delivery.",
  "evidence": "Completed lab artifact or screenshot, test notes and trainer feedback; record any unresolved exception.",
  "assessment": [
    {
      "criterion": "Module practical tasks",
      "weight": "30%",
      "evidence": "Six lab artifacts; 5 points per module."
    },
    {
      "criterion": "Capstone correctness",
      "weight": "30%",
      "evidence": "Required deliverables work; reconcile or verify outputs."
    },
    {
      "criterion": "Scenario / exception handling",
      "weight": "15%",
      "evidence": "Demonstrate at least one normal and one exception case."
    },
    {
      "criterion": "Security and process controls",
      "weight": "15%",
      "evidence": "Permissions, safe data, human approvals and audit evidence as relevant."
    },
    {
      "criterion": "Handover and explanation",
      "weight": "10%",
      "evidence": "Clear SOP, owner, baseline and implementation next steps."
    }
  ],
  "completion": "At least 80% attendance, 70/100 overall, submitted capstone and no unresolved critical safety or privacy breach. Trainer scores individual contribution; one reassessment may be offered. Hanova completion only, not external accreditation.",
  "adoption": "Before training: agree a baseline and process owner. Days 1–7: obtain management approval and pilot with a small group. Days 8–21: monitor errors, access and adoption; resolve exceptions. Day 30: compare with baseline and record evidence, lessons and next actions."
}

export const courseSpecifications = [
  {
    "id": "HIWA-01",
    "title": "AI at Work",
    "slug": "ai-at-work",
    "track": "professional",
    "focus": "Digital Workforce",
    "description": "Learn to use AI for everyday office work in a 12-hour practical lab covering prompt design, research, document verification and confidential information.",
    "concept": "Unstructured AI use wastes time and introduces incorrect or confidential outputs. Build a repeatable, reviewable AI workflow for everyday office work.",
    "duration": "12 hours / 2 days × 6 teaching hours (breaks excluded)",
    "hours": 12,
    "days": 2,
    "level": "Foundational",
    "audience": "All working professionals, supervisors and office staff",
    "prerequisites": "Basic email, browser and document skills; no coding required.",
    "result": "Personal AI workflow and prompt library",
    "outcomes": [
      "Rank six workplace tasks and select a low-risk pilot with a measurable baseline.",
      "Create and test three prompt templates against identical sample inputs.",
      "Convert fictional meeting notes into minutes, a client email and action register.",
      "Check an AI-produced summary against provided source documents and independently verify a calculation.",
      "Redact a synthetic record, spot unsafe instructions and complete a verification checklist.",
      "Demonstrate the management brief workflow, log errors and present an adoption plan."
    ],
    "tools": "Approved AI assistant, word processor, spreadsheet, sample documents. Confirm accounts, licensing and device compatibility before enrollment.",
    "trainer": "AI adoption specialist with enterprise workflow experience; domain manager who can verify business outputs. Verify credentials, references, practical portfolio and a teaching demonstration.",
    "moduleFormat": "Each module is 2 contact hours: 1 hour concept/demo and 1 hour guided practice, feedback and checks. Total across six modules: 12 hours.",
    "modules": [
      {
        "title": "AI literacy and use-case selection",
        "duration": "2 hours",
        "topics": [
          "Model capabilities and limitations",
          "Generative versus deterministic tools",
          "classify tasks by impact, risk and repeatability"
        ],
        "lab": "Rank six workplace tasks and select a low-risk pilot with a measurable baseline."
      },
      {
        "title": "Prompt design and iteration",
        "duration": "2 hours",
        "topics": [
          "Task, context, constraints and output format",
          "examples and clarification",
          "compare outputs and revise prompts"
        ],
        "lab": "Create and test three prompt templates against identical sample inputs."
      },
      {
        "title": "Professional communication",
        "duration": "2 hours",
        "topics": [
          "Email tone and audience",
          "meeting notes and action ownership",
          "structured reports and document rewriting"
        ],
        "lab": "Convert fictional meeting notes into minutes, a client email and action register."
      },
      {
        "title": "Research and data assistance",
        "duration": "2 hours",
        "topics": [
          "Source verification and citation checking",
          "spreadsheet summaries and formula review",
          "distinguish facts from inference"
        ],
        "lab": "Check an AI-produced summary against provided source documents and independently verify a calculation."
      },
      {
        "title": "Responsible AI and security",
        "duration": "2 hours",
        "topics": [
          "Confidentiality and approved accounts",
          "hallucinations, bias and human sign-off",
          "prompt injection and suspicious links"
        ],
        "lab": "Redact a synthetic record, spot unsafe instructions and complete a verification checklist."
      },
      {
        "title": "Workflow design and capstone",
        "duration": "2 hours",
        "topics": [
          "Repeatable prompt library and versioning",
          "handoff and approval checkpoints",
          "baseline versus assisted timing"
        ],
        "lab": "Demonstrate the management brief workflow, log errors and present an adoption plan."
      }
    ],
    "workplaceCase": "A fictional service company needs a weekly management brief, client email and action register from mixed meeting notes and a small sales table.",
    "deliverables": "Produce three verified artifacts, a reusable five-prompt library and a one-page safe-use SOP; compare completion time against a manual attempt.",
    "measures": "Task completion time; factual correction rate; policy-compliant reuse. These are measurement targets, not promised improvements.",
    "benchmarks": [
      {
        "name": "Google AI Essentials (course outline)",
        "url": "https://www.grow.google/intl/en_pk/ai-essentials/"
      },
      {
        "name": "Google Prompting Essentials",
        "url": "https://grow.google/intl/en_pk/prompting-essentials/"
      }
    ],
    "related": [
      "business-automation",
      "smart-office",
      "data-business-intelligence"
    ]
  },
  {
    "id": "HIWA-02",
    "title": "Business Automation",
    "slug": "business-automation",
    "track": "professional",
    "focus": "Business Operations",
    "description": "Map a business process and build a sandbox approval workflow in this 18-hour lab on forms, no-code automation and exception handling.",
    "concept": "Manual approvals and duplicate entry create delays. Map and automate one low-risk business workflow with human controls and exception handling.",
    "duration": "18 hours / 3 days × 6 teaching hours (breaks excluded)",
    "hours": 18,
    "days": 3,
    "level": "Foundational to applied",
    "audience": "Business owners, operations managers, administrative leads",
    "prerequisites": "Basic spreadsheets and access to a sandbox account; AI at Work helpful but optional.",
    "result": "Automated request-to-approval workflow",
    "outcomes": [
      "Map the purchase request process and define a cycle-time baseline.",
      "Build a validated form and register; reject missing or duplicate input.",
      "Create a sandbox flow that captures a form submission and assigns an ID.",
      "Implement a two-path approval and denial flow with logged decisions.",
      "Simulate a failed connector and duplicate event; document recovery steps.",
      "Demonstrate three end-to-end paths, export a run log and deliver a pilot checklist."
    ],
    "tools": "Microsoft Power Automate or Make/n8n sandbox, forms, spreadsheet or test database. Confirm accounts, licensing and device compatibility before enrollment.",
    "trainer": "Automation practitioner experienced in deployed integrations; operations manager familiar with controls and SOPs. Verify credentials, references, practical portfolio and a teaching demonstration.",
    "moduleFormat": "Each module is 3 contact hours: 1 hour concept/demo and 2 hours guided practice, feedback and checks. Total across six modules: 18 hours.",
    "modules": [
      {
        "title": "Process discovery and redesign",
        "duration": "3 hours",
        "topics": [
          "Current-state swimlanes",
          "bottlenecks, handoffs and waste",
          "target-state process and ROI assumptions"
        ],
        "lab": "Map the purchase request process and define a cycle-time baseline."
      },
      {
        "title": "Data capture and structure",
        "duration": "3 hours",
        "topics": [
          "Form fields and validation",
          "unique request IDs and statuses",
          "access roles and source of truth"
        ],
        "lab": "Build a validated form and register; reject missing or duplicate input."
      },
      {
        "title": "Automation foundations",
        "duration": "3 hours",
        "topics": [
          "Triggers, actions and connectors",
          "conditional branching and expressions",
          "test versus production environments"
        ],
        "lab": "Create a sandbox flow that captures a form submission and assigns an ID."
      },
      {
        "title": "Approvals and notifications",
        "duration": "3 hours",
        "topics": [
          "Approval rules and delegation",
          "escalation and timeouts",
          "approved communication channels and message templates"
        ],
        "lab": "Implement a two-path approval and denial flow with logged decisions."
      },
      {
        "title": "Reliability and governance",
        "duration": "3 hours",
        "topics": [
          "Retries, idempotency and error logging",
          "credentials and least privilege",
          "rollback, monitoring and ownership"
        ],
        "lab": "Simulate a failed connector and duplicate event; document recovery steps."
      },
      {
        "title": "Deployment planning and capstone",
        "duration": "3 hours",
        "topics": [
          "Acceptance testing",
          "SOP and handover",
          "cost-benefit assumptions and phased pilot"
        ],
        "lab": "Demonstrate three end-to-end paths, export a run log and deliver a pilot checklist."
      }
    ],
    "workplaceCase": "A fictional distributor processes purchase requests by email; requests are lost and approvals are undocumented.",
    "deliverables": "Build a form, structured register, conditional approval, status notification and exception log; demonstrate approved, rejected and duplicate cases.",
    "measures": "Median approval cycle time; duplicate rate; failed-run rate; percentage with audit trail. These are measurement targets, not promised improvements.",
    "benchmarks": [
      {
        "name": "Microsoft Learn: Automate a business process",
        "url": "https://learn.microsoft.com/en-us/training/paths/automate-process-power-automate/"
      },
      {
        "name": "SMEDA Training Services",
        "url": "https://smeda.org.pk/index.php?Itemid=122&id=20&option=com_content&view=article"
      }
    ],
    "related": [
      "ai-at-work",
      "smart-office",
      "digital-sales-crm"
    ]
  },
  {
    "id": "HIWA-03",
    "title": "Smart Office",
    "slug": "smart-office",
    "track": "professional",
    "focus": "Digital Workforce",
    "description": "Organize shared files, meeting actions and office requests in a 12-hour lab using spreadsheets, forms and collaboration tools.",
    "concept": "Scattered files, email attachments and manual trackers undermine coordination. Establish a shared digital office workflow with clear document ownership.",
    "duration": "12 hours / 2 days × 6 teaching hours (breaks excluded)",
    "hours": 12,
    "days": 2,
    "level": "Foundational",
    "audience": "Office administrators, executives, HR and support staff",
    "prerequisites": "Basic computer use and file navigation; bring approved office-suite access.",
    "result": "Digital request tracker and standardized document process",
    "outcomes": [
      "Organize sample documents into a shared folder with a naming standard.",
      "Prepare a meeting pack and calendar invitation with clear action owners.",
      "Clean and reconcile a 30-row request register and flag overdue requests.",
      "Assign five tasks from meeting minutes and build a deadline view.",
      "Build a request form; test viewer and editor roles using dummy accounts.",
      "Demonstrate request-to-close workflow and train a colleague to follow the SOP."
    ],
    "tools": "Microsoft 365 or Google Workspace, Excel/Sheets, Forms, Planner/Tasks or equivalent. Confirm accounts, licensing and device compatibility before enrollment.",
    "trainer": "Office productivity trainer with enterprise collaboration deployments; office administrator or operations lead. Verify credentials, references, practical portfolio and a teaching demonstration.",
    "moduleFormat": "Each module is 2 contact hours: 1 hour concept/demo and 1 hour guided practice, feedback and checks. Total across six modules: 12 hours.",
    "modules": [
      {
        "title": "Digital office foundations",
        "duration": "2 hours",
        "topics": [
          "Cloud versus local files",
          "naming conventions and folder taxonomy",
          "file versions and recovery"
        ],
        "lab": "Organize sample documents into a shared folder with a naming standard."
      },
      {
        "title": "Documents and communication",
        "duration": "2 hours",
        "topics": [
          "Styles, templates and tracked changes",
          "meeting agendas and minutes",
          "email triage and calendar scheduling"
        ],
        "lab": "Prepare a meeting pack and calendar invitation with clear action owners."
      },
      {
        "title": "Spreadsheet operations",
        "duration": "2 hours",
        "topics": [
          "Data types and tables",
          "SUMIFS, COUNTIFS and lookups",
          "filters, validation and conditional formatting"
        ],
        "lab": "Clean and reconcile a 30-row request register and flag overdue requests."
      },
      {
        "title": "Collaboration and tasks",
        "duration": "2 hours",
        "topics": [
          "Co-editing and comments",
          "task owner, due date and status",
          "shared calendars and meeting permissions"
        ],
        "lab": "Assign five tasks from meeting minutes and build a deadline view."
      },
      {
        "title": "Forms, access and security",
        "duration": "2 hours",
        "topics": [
          "Structured intake",
          "viewer/editor permissions and external sharing",
          "MFA, phishing and backup recovery"
        ],
        "lab": "Build a request form; test viewer and editor roles using dummy accounts."
      },
      {
        "title": "Capstone and office adoption",
        "duration": "2 hours",
        "topics": [
          "Document approval and version history",
          "simple dashboard and SOP",
          "weekly review cadence"
        ],
        "lab": "Demonstrate request-to-close workflow and train a colleague to follow the SOP."
      }
    ],
    "workplaceCase": "A professional services office receives leave, supply and document requests across email and chat.",
    "deliverables": "Build a shared folder, permissions matrix, request form and spreadsheet tracker with deadlines and summary chart; demonstrate safe sharing.",
    "measures": "Request resolution time; overdue requests; duplicate file versions; access exceptions. These are measurement targets, not promised improvements.",
    "benchmarks": [
      {
        "name": "Google Workspace Learning Center",
        "url": "https://support.google.com/a/users/answer/9389764"
      },
      {
        "name": "DigiSkills course catalogue",
        "url": "https://www.digiskills.pk/courses.aspx"
      }
    ],
    "related": [
      "ai-at-work",
      "business-automation",
      "smart-institution"
    ]
  },
  {
    "id": "HIWA-04",
    "title": "Data & Business Intelligence",
    "slug": "data-business-intelligence",
    "track": "professional",
    "focus": "Business Operations",
    "description": "Use Power Query and Power BI to clean data, validate KPIs and build a management dashboard in this 24-hour practical lab.",
    "concept": "Decisions suffer when reports conflict or use stale data. Develop a validated management dashboard with transparent KPI definitions.",
    "duration": "24 hours / 4 days × 6 teaching hours (breaks excluded)",
    "hours": 24,
    "days": 4,
    "level": "Applied",
    "audience": "Managers, reporting staff, analysts and finance/operations teams",
    "prerequisites": "Comfortable with spreadsheet tables and basic formulas; Windows PC for Power BI Desktop or prearranged lab.",
    "result": "Management dashboard with KPI dictionary",
    "outcomes": [
      "Define six KPIs including net sales and return rate with explicit definitions.",
      "Clean sample transactions and document transformations and rejected rows.",
      "Build a simple star schema and verify relationship uniqueness.",
      "Create net sales, gross margin and return-rate measures; reconcile to source totals.",
      "Build executive and branch-level report pages answering agreed business questions.",
      "Demonstrate filters and totals, document refresh steps and explain two decisions supported by the data."
    ],
    "tools": "Excel, Power Query, Power BI Desktop (Windows); optional licensed sharing environment. Confirm accounts, licensing and device compatibility before enrollment.",
    "trainer": "BI developer with data modeling and dashboard experience; manager responsible for business KPIs. Verify credentials, references, practical portfolio and a teaching demonstration.",
    "moduleFormat": "Each module is 4 contact hours: 2 hours concept/demo and 2 hours guided practice, feedback and checks. Total across six modules: 24 hours.",
    "modules": [
      {
        "title": "Business questions and KPI design",
        "duration": "4 hours",
        "topics": [
          "Decision audience and metric purpose",
          "numerator, denominator and grain",
          "baseline, target and owner"
        ],
        "lab": "Define six KPIs including net sales and return rate with explicit definitions."
      },
      {
        "title": "Data preparation",
        "duration": "4 hours",
        "topics": [
          "Import CSV and Excel",
          "types, missing values and duplicates",
          "merge, append and reusable Power Query steps"
        ],
        "lab": "Clean sample transactions and document transformations and rejected rows."
      },
      {
        "title": "Data modeling",
        "duration": "4 hours",
        "topics": [
          "Fact and dimension tables",
          "keys, cardinality and date tables",
          "filter direction and data quality checks"
        ],
        "lab": "Build a simple star schema and verify relationship uniqueness."
      },
      {
        "title": "Calculations and validation",
        "duration": "4 hours",
        "topics": [
          "Measures versus calculated columns",
          "SUM, DIVIDE and CALCULATE basics",
          "totals and context checks"
        ],
        "lab": "Create net sales, gross margin and return-rate measures; reconcile to source totals."
      },
      {
        "title": "Visualization and storytelling",
        "duration": "4 hours",
        "topics": [
          "Chart selection and accessible labels",
          "slicers, drill-down and interactions",
          "avoid misleading scales and disclose uncertainty"
        ],
        "lab": "Build executive and branch-level report pages answering agreed business questions."
      },
      {
        "title": "Publishing and capstone",
        "duration": "4 hours",
        "topics": [
          "Refresh and access concepts",
          "row-level security principles and license constraints",
          "KPI dictionary and presentation"
        ],
        "lab": "Demonstrate filters and totals, document refresh steps and explain two decisions supported by the data."
      }
    ],
    "workplaceCase": "A regional wholesaler supplies messy monthly sales, returns, product and branch tables.",
    "deliverables": "Clean tables, relate dimensions to transactions, calculate net sales and return rate, create a filtered dashboard and reconcile totals to controls.",
    "measures": "Reporting preparation time; reconciliation variance; refresh failures; KPI usage in review meetings. These are measurement targets, not promised improvements.",
    "benchmarks": [
      {
        "name": "Microsoft Learn: Prepare and visualize data with Power BI",
        "url": "https://learn.microsoft.com/en-us/training/paths/prepare-visualize-data-power-bi/"
      },
      {
        "name": "DigiSkills Data Analytics and Business Intelligence",
        "url": "https://www.digiskills.pk/CourseDetails.aspx?Id=DBI101"
      }
    ],
    "related": [
      "digital-finance",
      "smart-factory",
      "digital-supply-chain"
    ]
  },
  {
    "id": "HIWA-05",
    "title": "Digital Finance",
    "slug": "digital-finance",
    "track": "professional",
    "focus": "Business Operations",
    "description": "Practise digital bookkeeping, bank reconciliation and month-end reporting in an 18-hour accounting lab using fictional transactions.",
    "concept": "Manual bookkeeping can conceal errors and delay month-end reporting. Practice controlled digital transaction processing and reconciliation.",
    "duration": "18 hours / 3 days × 6 teaching hours (breaks excluded)",
    "hours": 18,
    "days": 3,
    "level": "Applied",
    "audience": "Accountants, bookkeepers, finance assistants and SME managers",
    "prerequisites": "Basic bookkeeping, debit/credit and spreadsheet skills; no real financial credentials or bank access.",
    "result": "Sample monthly close and cash-flow dashboard",
    "outcomes": [
      "Set up a fictional company in a sandbox and check opening trial balance.",
      "Record sample credit sales, a receipt and a return; reconcile customer balances.",
      "Enter supplier transactions and flag a duplicate without making real payments.",
      "Reconcile a simulated bank statement and explain all unresolved items.",
      "Prepare a weekly cash forecast and review an exception report with the accountant.",
      "Complete a sample close, balance control totals and present cash-flow risks with assumptions."
    ],
    "tools": "QuickBooks Online trial/demo or Odoo Accounting sandbox, Excel. Confirm accounts, licensing and device compatibility before enrollment.",
    "trainer": "Experienced accountant (CA/ACCA/CMA or equivalent where appropriate) and accounting-software implementation trainer. Verify credentials, references, practical portfolio and a teaching demonstration.",
    "moduleFormat": "Each module is 3 contact hours: 1 hour concept/demo and 2 hours guided practice, feedback and checks. Total across six modules: 18 hours.",
    "modules": [
      {
        "title": "Digital accounting setup",
        "duration": "3 hours",
        "topics": [
          "Chart of accounts and opening balances",
          "customer/vendor masters",
          "period settings and user roles"
        ],
        "lab": "Set up a fictional company in a sandbox and check opening trial balance."
      },
      {
        "title": "Sales and receivables",
        "duration": "3 hours",
        "topics": [
          "Quotes, invoices and receipts",
          "credit notes and discounts",
          "aging and collections controls"
        ],
        "lab": "Record sample credit sales, a receipt and a return; reconcile customer balances."
      },
      {
        "title": "Purchasing and payables",
        "duration": "3 hours",
        "topics": [
          "Supplier bills and expense categories",
          "approvals and duplicate invoice checks",
          "payment matching and aging"
        ],
        "lab": "Enter supplier transactions and flag a duplicate without making real payments."
      },
      {
        "title": "Bank reconciliation",
        "duration": "3 hours",
        "topics": [
          "Bank import or manual statement matching",
          "outstanding items and corrections",
          "audit trail and supporting evidence"
        ],
        "lab": "Reconcile a simulated bank statement and explain all unresolved items."
      },
      {
        "title": "Management reporting and controls",
        "duration": "3 hours",
        "topics": [
          "Profit and loss, balance sheet and cash movements",
          "aging and cash forecast",
          "segregation of duties, backup and review"
        ],
        "lab": "Prepare a weekly cash forecast and review an exception report with the accountant."
      },
      {
        "title": "Month-end capstone",
        "duration": "3 hours",
        "topics": [
          "Closing checklist and review",
          "controlled exports and audit evidence",
          "local tax treatment referred to qualified adviser"
        ],
        "lab": "Complete a sample close, balance control totals and present cash-flow risks with assumptions."
      }
    ],
    "workplaceCase": "A fictional trading business has opening balances, supplier bills, credit sales, collections and a bank statement with discrepancies.",
    "deliverables": "Record sample transactions, reconcile the bank, produce receivables aging and cash report, and submit a reviewed closing checklist.",
    "measures": "Days to close; unmatched transactions; reconciliation variance; overdue receivables. These are measurement targets, not promised improvements.",
    "benchmarks": [
      {
        "name": "Intuit QuickBooks Online Curricula",
        "url": "https://www.intuit.com/solutions/education/resources/quickbooks-support/curriculum/"
      },
      {
        "name": "Odoo Learn",
        "url": "https://www.odoo.com/slides"
      }
    ],
    "related": [
      "data-business-intelligence",
      "smart-retail",
      "digital-people-operations"
    ]
  },
  {
    "id": "HIWA-06",
    "title": "Digital Sales & CRM",
    "slug": "digital-sales-crm",
    "track": "professional",
    "focus": "Business Operations",
    "description": "Build a CRM pipeline in an 18-hour lab on lead capture, qualification, consent-aware follow-up and sales reporting.",
    "concept": "Leads disappear in chat and follow-ups rely on memory. Establish a measurable pipeline and consent-aware customer engagement.",
    "duration": "18 hours / 3 days × 6 teaching hours (breaks excluded)",
    "hours": 18,
    "days": 3,
    "level": "Applied",
    "audience": "Sales managers, business development teams and customer support staff",
    "prerequisites": "Basic browser and spreadsheet skills; familiarity with existing sales process helpful.",
    "result": "Working CRM pipeline and follow-up procedure",
    "outcomes": [
      "Map a sample sales process and define entry/exit criteria for five stages.",
      "Import 30 fictional inquiries and resolve duplicates and missing fields.",
      "Qualify leads and progress deals using evidence-based stage criteria.",
      "Design a follow-up sequence and test an opt-out case without sending real messages.",
      "Build a pipeline dashboard and identify three stalled deals with next actions.",
      "Demonstrate inquiry-to-close with won, lost and opt-out scenarios; present the dashboard."
    ],
    "tools": "HubSpot CRM or Odoo CRM sandbox, forms and spreadsheets. Confirm accounts, licensing and device compatibility before enrollment.",
    "trainer": "CRM implementation specialist and experienced sales manager or customer service lead. Verify credentials, references, practical portfolio and a teaching demonstration.",
    "moduleFormat": "Each module is 3 contact hours: 1 hour concept/demo and 2 hours guided practice, feedback and checks. Total across six modules: 18 hours.",
    "modules": [
      {
        "title": "Sales process and CRM foundations",
        "duration": "3 hours",
        "topics": [
          "Lead, contact, company and deal distinctions",
          "pipeline stage criteria",
          "ownership and service levels"
        ],
        "lab": "Map a sample sales process and define entry/exit criteria for five stages."
      },
      {
        "title": "Lead capture and data hygiene",
        "duration": "3 hours",
        "topics": [
          "Forms and import mapping",
          "required fields and deduplication",
          "source, consent and access roles"
        ],
        "lab": "Import 30 fictional inquiries and resolve duplicates and missing fields."
      },
      {
        "title": "Qualification and deal management",
        "duration": "3 hours",
        "topics": [
          "Needs, budget and timing",
          "task reminders and handoffs",
          "reason codes for won/lost deals"
        ],
        "lab": "Qualify leads and progress deals using evidence-based stage criteria."
      },
      {
        "title": "Communication and follow-up",
        "duration": "3 hours",
        "topics": [
          "Approved templates and personalization",
          "permission-based channels and opt-outs",
          "escalation and human review"
        ],
        "lab": "Design a follow-up sequence and test an opt-out case without sending real messages."
      },
      {
        "title": "Reporting and service",
        "duration": "3 hours",
        "topics": [
          "Conversion and stage aging",
          "response time and forecasting assumptions",
          "service tickets and escalation"
        ],
        "lab": "Build a pipeline dashboard and identify three stalled deals with next actions."
      },
      {
        "title": "Capstone and adoption",
        "duration": "3 hours",
        "topics": [
          "Sales SOP and ownership",
          "testing, backup and export",
          "weekly pipeline review and coaching"
        ],
        "lab": "Demonstrate inquiry-to-close with won, lost and opt-out scenarios; present the dashboard."
      }
    ],
    "workplaceCase": "A fictional B2B services firm receives 30 inquiries from web, referrals and messaging channels.",
    "deliverables": "Import clean contacts, create pipeline stages and ownership, log tasks and opt-out requests, generate a conversion dashboard and SOP.",
    "measures": "Lead response time; qualified conversion rate; stale deals; opt-out compliance. These are measurement targets, not promised improvements.",
    "benchmarks": [
      {
        "name": "HubSpot Academy Sales Hub Software",
        "url": "https://academy.hubspot.com/courses/hubspot-sales-hub-software"
      },
      {
        "name": "Odoo Learn",
        "url": "https://www.odoo.com/slides"
      }
    ],
    "related": [
      "digital-property-office",
      "smart-retail",
      "business-automation"
    ]
  },
  {
    "id": "HIWA-07",
    "title": "Smart Factory",
    "slug": "smart-factory",
    "track": "industry",
    "focus": "Manufacturing & Textiles",
    "description": "Connect manufacturing orders, inventory and quality records in a 24-hour ERP lab using a simulated production line.",
    "concept": "Disconnected production and stock records make shortages, scrap and delays hard to see. Build a digital production-to-stock workflow.",
    "duration": "24 hours / 4 days × 6 teaching hours (breaks excluded)",
    "hours": 24,
    "days": 4,
    "level": "Applied",
    "audience": "Factory supervisors, planners, inventory and quality teams",
    "prerequisites": "Basic production and stock concepts, spreadsheets; no machinery operation required.",
    "result": "Stock and production dashboard",
    "outcomes": [
      "Map material receipt through finished goods for a sample production line.",
      "Create stock items, receive a batch and reconcile a simulated count discrepancy.",
      "Create a simple BOM and production order; identify a missing component.",
      "Record two production shifts and isolate a defective fictional batch.",
      "Create a dashboard and reconcile material consumption to finished output.",
      "Run a simulated order from receipt to finished goods and present a variance report; no live machinery operation."
    ],
    "tools": "Odoo Manufacturing/Inventory or ERPNext sandbox; Excel; optional barcode scanner. Confirm accounts, licensing and device compatibility before enrollment.",
    "trainer": "Manufacturing or industrial engineer with plant experience plus ERP implementation specialist. Verify credentials, references, practical portfolio and a teaching demonstration.",
    "moduleFormat": "Each module is 4 contact hours: 2 hours concept/demo and 2 hours guided practice, feedback and checks. Total across six modules: 24 hours.",
    "modules": [
      {
        "title": "Digital manufacturing foundations",
        "duration": "4 hours",
        "topics": [
          "Production stages and information flow",
          "ERP versus standalone tools",
          "master data, responsibilities and baseline metrics"
        ],
        "lab": "Map material receipt through finished goods for a sample production line."
      },
      {
        "title": "Inventory and traceability",
        "duration": "4 hours",
        "topics": [
          "SKU, units and locations",
          "receipts, issues, transfers and cycle counts",
          "batch/lot records and barcode concepts"
        ],
        "lab": "Create stock items, receive a batch and reconcile a simulated count discrepancy."
      },
      {
        "title": "Planning and manufacturing orders",
        "duration": "4 hours",
        "topics": [
          "Bill of materials and routings concepts",
          "demand, capacity and material availability",
          "order status and shortages"
        ],
        "lab": "Create a simple BOM and production order; identify a missing component."
      },
      {
        "title": "Shop-floor and quality records",
        "duration": "4 hours",
        "topics": [
          "Output, downtime and scrap logs",
          "quality checks and nonconformance",
          "escalation and traceability"
        ],
        "lab": "Record two production shifts and isolate a defective fictional batch."
      },
      {
        "title": "Performance reporting and controls",
        "duration": "4 hours",
        "topics": [
          "Yield, plan attainment and inventory accuracy",
          "controlled adjustments and permissions",
          "backup and exception management"
        ],
        "lab": "Create a dashboard and reconcile material consumption to finished output."
      },
      {
        "title": "Pilot and capstone",
        "duration": "4 hours",
        "topics": [
          "Acceptance testing and staged rollout",
          "SOP and operator training",
          "safety and change control"
        ],
        "lab": "Run a simulated order from receipt to finished goods and present a variance report; no live machinery operation."
      }
    ],
    "workplaceCase": "A fictional textile accessories factory has two products, three raw materials, production orders and quality exceptions.",
    "deliverables": "Create product/BOM records, receive stock, issue materials, log output and scrap, reconcile inventory and report production variance.",
    "measures": "Stock accuracy; plan attainment; scrap rate; production reporting lag. These are measurement targets, not promised improvements.",
    "benchmarks": [
      {
        "name": "Odoo ERP university course",
        "url": "https://www.odoo.com/education/university-course"
      },
      {
        "name": "Odoo Learn (MRP and Inventory)",
        "url": "https://www.odoo.com/slides"
      }
    ],
    "related": [
      "digital-supply-chain",
      "smart-retail",
      "data-business-intelligence"
    ]
  },
  {
    "id": "HIWA-08",
    "title": "Smart Retail",
    "slug": "smart-retail",
    "track": "industry",
    "focus": "Retail & Wholesale",
    "description": "Connect point of sale, purchasing and stock control in an 18-hour retail lab with simulated transactions and cash reconciliation.",
    "concept": "Manual stock and sales records produce stockouts and unreliable margins. Connect sales, inventory and purchasing in a controlled retail workflow.",
    "duration": "18 hours / 3 days × 6 teaching hours (breaks excluded)",
    "hours": 18,
    "days": 3,
    "level": "Applied",
    "audience": "Store owners, cashiers, retail supervisors, wholesalers and inventory teams",
    "prerequisites": "Basic retail arithmetic and computer use; no live payment account required.",
    "result": "Sales-to-stock workflow",
    "outcomes": [
      "Create 25 fictional items with SKU, cost, selling price and reorder level.",
      "Simulate sales, a refund and a discount; reconcile a mock cash drawer.",
      "Receive stock, investigate a count discrepancy and create a reorder list.",
      "Build a product and store-level report and verify margin calculations.",
      "Map an online order to inventory reservation and test a return without contacting real customers.",
      "Run a complete simulated sales-to-stock cycle and document cash and inventory variances."
    ],
    "tools": "Odoo POS/Inventory or comparable POS sandbox, Excel, optional barcode scanner. Confirm accounts, licensing and device compatibility before enrollment.",
    "trainer": "Retail operations manager with stock-control expertise and POS/ERP implementation specialist. Verify credentials, references, practical portfolio and a teaching demonstration.",
    "moduleFormat": "Each module is 3 contact hours: 1 hour concept/demo and 2 hours guided practice, feedback and checks. Total across six modules: 18 hours.",
    "modules": [
      {
        "title": "Retail process and catalogue",
        "duration": "3 hours",
        "topics": [
          "SKU, categories and units",
          "barcodes and price lists",
          "roles and product data quality"
        ],
        "lab": "Create 25 fictional items with SKU, cost, selling price and reorder level."
      },
      {
        "title": "Point of sale and transactions",
        "duration": "3 hours",
        "topics": [
          "Sales, receipts and payment types",
          "returns, discounts and overrides",
          "shift opening and closing"
        ],
        "lab": "Simulate sales, a refund and a discount; reconcile a mock cash drawer."
      },
      {
        "title": "Purchasing and stock control",
        "duration": "3 hours",
        "topics": [
          "Purchase orders and receipts",
          "transfers, stock counts and adjustments",
          "reorder rules and supplier lead time"
        ],
        "lab": "Receive stock, investigate a count discrepancy and create a reorder list."
      },
      {
        "title": "Retail analytics",
        "duration": "3 hours",
        "topics": [
          "Revenue versus gross margin",
          "stock turnover and fast/slow movers",
          "daily sales and return reports"
        ],
        "lab": "Build a product and store-level report and verify margin calculations."
      },
      {
        "title": "Omnichannel and customer operations",
        "duration": "3 hours",
        "topics": [
          "Catalogue synchronization concepts",
          "click-and-collect and order fulfillment",
          "consent, fraud and role-based access"
        ],
        "lab": "Map an online order to inventory reservation and test a return without contacting real customers."
      },
      {
        "title": "Capstone and implementation",
        "duration": "3 hours",
        "topics": [
          "End-of-day reconciliation",
          "SOP, exception approvals and backup",
          "rollout by store and measurement"
        ],
        "lab": "Run a complete simulated sales-to-stock cycle and document cash and inventory variances."
      }
    ],
    "workplaceCase": "A fictional mini-mart has 25 SKUs, stock receipts, returns, discounts and daily cash transactions.",
    "deliverables": "Set up catalogue, record sales and returns, close the simulated till, replenish items and reconcile stock and cash to controls.",
    "measures": "Stock accuracy; stockout rate; cash variance; gross margin; returns processing time. These are measurement targets, not promised improvements.",
    "benchmarks": [
      {
        "name": "Odoo Learn (POS, Inventory and Purchase)",
        "url": "https://www.odoo.com/slides"
      },
      {
        "name": "Pakistan SME digital skills initiative",
        "url": "https://pid.gov.pk/site/press_detail/33530"
      }
    ],
    "related": [
      "smart-factory",
      "digital-supply-chain",
      "digital-finance"
    ]
  },
  {
    "id": "HIWA-09",
    "title": "Digital Clinic",
    "slug": "digital-clinic",
    "track": "industry",
    "focus": "Healthcare & Dental",
    "description": "Build a clinic administration workflow in an 18-hour lab covering fictional patient records, scheduling, mock billing and privacy.",
    "concept": "Paper appointment and billing records cause delays and privacy risks. Configure a safe administrative workflow using entirely fictional patient data.",
    "duration": "18 hours / 3 days × 6 teaching hours (breaks excluded)",
    "hours": 18,
    "days": 3,
    "level": "Applied",
    "audience": "Clinic owners, practice managers, receptionists and billing staff",
    "prerequisites": "Basic computer use and knowledge of clinic administration; no clinical qualification conferred.",
    "result": "Test clinic scheduling and administrative workflow",
    "outcomes": [
      "Map the patient journey and define administrative handoffs without clinical decision-making.",
      "Register fictional patients and resolve a simulated duplicate using a review process.",
      "Create a day schedule, handle conflicts and draft neutral reminder templates.",
      "Generate sample invoices and reconcile receipts in a separate mock register.",
      "Test receptionist versus manager permissions and respond to a simulated unauthorized access attempt.",
      "Demonstrate registration-to-receipt and a cancellation case using synthetic records only; no diagnosis, prescribing or clinical advice."
    ],
    "tools": "Approved clinic management sandbox or OpenMRS demo for registration; spreadsheet for mock billing. Confirm accounts, licensing and device compatibility before enrollment.",
    "trainer": "Experienced clinic administrator plus health information systems specialist; registered clinician reviews clinical boundaries. Verify credentials, references, practical portfolio and a teaching demonstration.",
    "moduleFormat": "Each module is 3 contact hours: 1 hour concept/demo and 2 hours guided practice, feedback and checks. Total across six modules: 18 hours.",
    "modules": [
      {
        "title": "Digital clinic workflow",
        "duration": "3 hours",
        "topics": [
          "Registration, scheduling and check-in",
          "administrative versus clinical roles",
          "process map and baseline"
        ],
        "lab": "Map the patient journey and define administrative handoffs without clinical decision-making."
      },
      {
        "title": "Patient records and identity",
        "duration": "3 hours",
        "topics": [
          "Unique patient identifiers",
          "duplicate detection and demographic validation",
          "minimum necessary data and consent"
        ],
        "lab": "Register fictional patients and resolve a simulated duplicate using a review process."
      },
      {
        "title": "Appointments and communication",
        "duration": "3 hours",
        "topics": [
          "Provider availability and appointment types",
          "rescheduling, cancellations and waitlist",
          "approved reminders and consent"
        ],
        "lab": "Create a day schedule, handle conflicts and draft neutral reminder templates."
      },
      {
        "title": "Billing and operational reporting",
        "duration": "3 hours",
        "topics": [
          "Service catalogue and mock invoice",
          "receipts, adjustments and reconciliation",
          "wait-time and no-show reports"
        ],
        "lab": "Generate sample invoices and reconcile receipts in a separate mock register."
      },
      {
        "title": "Privacy, security and continuity",
        "duration": "3 hours",
        "topics": [
          "Role-based access and audit logs",
          "approved storage, backups and retention policy",
          "incident reporting and downtime procedure"
        ],
        "lab": "Test receptionist versus manager permissions and respond to a simulated unauthorized access attempt."
      },
      {
        "title": "Capstone and adoption",
        "duration": "3 hours",
        "topics": [
          "Workflow testing and SOP",
          "clinician/manager approval of operational changes",
          "feedback and adoption measurement"
        ],
        "lab": "Demonstrate registration-to-receipt and a cancellation case using synthetic records only; no diagnosis, prescribing or clinical advice."
      }
    ],
    "workplaceCase": "A fictional dental clinic needs to manage appointments, cancellations, receipts and access to patient records.",
    "deliverables": "Register fictional patients, schedule/reschedule visits, produce mock invoices, test role permissions and document a downtime process.",
    "measures": "Appointment no-show rate; registration time; booking errors; billing reconciliation; access incidents. These are measurement targets, not promised improvements.",
    "benchmarks": [
      {
        "name": "OpenMRS Academies",
        "url": "https://openmrs.atlassian.net/wiki/spaces/RES/pages/26258567/OpenMRS%20Academies"
      },
      {
        "name": "OpenMRS courses",
        "url": "https://openmrs.org/courses/"
      }
    ],
    "related": [
      "smart-institution",
      "smart-hospitality",
      "business-automation"
    ]
  },
  {
    "id": "HIWA-10",
    "title": "Digital Property Office",
    "slug": "digital-property-office",
    "track": "industry",
    "focus": "Real Estate",
    "description": "Build a lead-to-viewing workflow in an 18-hour lab on digital property listings, inquiry qualification and consent-aware follow-ups.",
    "concept": "Unstructured listings and inquiries create duplicate records and missed follow-ups. Build a verified listing and lead-to-viewing pipeline.",
    "duration": "18 hours / 3 days × 6 teaching hours (breaks excluded)",
    "hours": 18,
    "days": 3,
    "level": "Applied",
    "audience": "Property agency owners, agents, sales coordinators and marketing staff",
    "prerequisites": "Basic spreadsheet and browser skills; existing sales process knowledge helpful.",
    "result": "Lead-to-viewing pipeline",
    "outcomes": [
      "Map a sample agency workflow and define listing approval steps.",
      "Create 15 fictional listing records and flag unverified fields for review.",
      "Import 25 synthetic inquiries, deduplicate and assign owners.",
      "Draft listing content from verified facts and schedule simulated viewings.",
      "Create a pipeline dashboard and diagnose missed follow-ups.",
      "Demonstrate inquiry-to-viewing and lost/opt-out cases; no real property verification or legal advice."
    ],
    "tools": "HubSpot/Odoo CRM sandbox, forms, spreadsheets and approved design tools. Confirm accounts, licensing and device compatibility before enrollment.",
    "trainer": "Experienced real estate agency operations manager plus CRM/digital marketing specialist. Verify credentials, references, practical portfolio and a teaching demonstration.",
    "moduleFormat": "Each module is 3 contact hours: 1 hour concept/demo and 2 hours guided practice, feedback and checks. Total across six modules: 18 hours.",
    "modules": [
      {
        "title": "Property office workflow",
        "duration": "3 hours",
        "topics": [
          "Listing-to-inquiry-to-viewing map",
          "agent ownership and status rules",
          "data accuracy and verification responsibilities"
        ],
        "lab": "Map a sample agency workflow and define listing approval steps."
      },
      {
        "title": "Digital property records",
        "duration": "3 hours",
        "topics": [
          "Property ID, location and attributes",
          "ownership/authorization evidence status",
          "document access and listing quality checks"
        ],
        "lab": "Create 15 fictional listing records and flag unverified fields for review."
      },
      {
        "title": "Lead capture and qualification",
        "duration": "3 hours",
        "topics": [
          "Inquiry source, needs and budget range",
          "duplicates and contact consent",
          "assignment and follow-up deadlines"
        ],
        "lab": "Import 25 synthetic inquiries, deduplicate and assign owners."
      },
      {
        "title": "Marketing and viewing coordination",
        "duration": "3 hours",
        "topics": [
          "Truthful listing copy and image permissions",
          "calendar scheduling and reminders",
          "opt-outs and human approval"
        ],
        "lab": "Draft listing content from verified facts and schedule simulated viewings."
      },
      {
        "title": "Pipeline and performance",
        "duration": "3 hours",
        "topics": [
          "Stage conversion and response time",
          "source performance and stale deals",
          "no unsupported claims or guarantees"
        ],
        "lab": "Create a pipeline dashboard and diagnose missed follow-ups."
      },
      {
        "title": "Capstone and handover",
        "duration": "3 hours",
        "topics": [
          "Test scenarios and permissions",
          "agent SOP and manager review",
          "retention and secure exports"
        ],
        "lab": "Demonstrate inquiry-to-viewing and lost/opt-out cases; no real property verification or legal advice."
      }
    ],
    "workplaceCase": "A fictional agency manages 15 properties and 25 inquiries with inconsistent listings and follow-up records.",
    "deliverables": "Build verified property records, capture and qualify inquiries, book mock viewings, produce a pipeline report and consent-aware follow-up SOP.",
    "measures": "Lead response time; viewing conversion; listing completeness; stale inquiries. These are measurement targets, not promised improvements.",
    "benchmarks": [
      {
        "name": "HubSpot Academy Sales Hub Software",
        "url": "https://academy.hubspot.com/courses/hubspot-sales-hub-software"
      },
      {
        "name": "Odoo Learn",
        "url": "https://www.odoo.com/slides"
      }
    ],
    "related": [
      "digital-sales-crm",
      "data-business-intelligence",
      "business-automation"
    ]
  },
  {
    "id": "HIWA-11",
    "title": "Smart Institution",
    "slug": "smart-institution",
    "track": "industry",
    "focus": "Education",
    "description": "Create a school administration workflow in an 18-hour lab covering admissions, attendance, fee reconciliation and student privacy.",
    "concept": "Fragmented student records, admissions and fee tracking create delays and inconsistent reports. Build a controlled school administration workflow.",
    "duration": "18 hours / 3 days × 6 teaching hours (breaks excluded)",
    "hours": 18,
    "days": 3,
    "level": "Applied",
    "audience": "School and college administrators, admissions officers, finance and support staff",
    "prerequisites": "Basic office software; familiarity with education administration; no actual student records.",
    "result": "Sample admissions tracker and administrative dashboard",
    "outcomes": [
      "Map an application-to-enrollment workflow with approval responsibilities.",
      "Create 30 fictional applications, flag incomplete forms and enroll approved records.",
      "Assign mock learners to classes and record attendance with a correction log.",
      "Create mock fee records, reconcile receipts and draft a privacy-aware reminder.",
      "Test administrator/teacher roles and generate an anonymized management report.",
      "Demonstrate application-to-enrollment, attendance correction and fee reconciliation; use synthetic student data only."
    ],
    "tools": "Frappe Education or approved student information system sandbox, forms and spreadsheets. Confirm accounts, licensing and device compatibility before enrollment.",
    "trainer": "Experienced school administrator plus education ERP specialist; safeguarding lead reviews data handling. Verify credentials, references, practical portfolio and a teaching demonstration.",
    "moduleFormat": "Each module is 3 contact hours: 1 hour concept/demo and 2 hours guided practice, feedback and checks. Total across six modules: 18 hours.",
    "modules": [
      {
        "title": "Institutional process mapping",
        "duration": "3 hours",
        "topics": [
          "Admissions, enrollment and records lifecycle",
          "academic versus administrative roles",
          "data ownership and baseline"
        ],
        "lab": "Map an application-to-enrollment workflow with approval responsibilities."
      },
      {
        "title": "Admissions and student records",
        "duration": "3 hours",
        "topics": [
          "Application fields and validation",
          "unique learner ID and duplicate checks",
          "guardian contact and restricted records"
        ],
        "lab": "Create 30 fictional applications, flag incomplete forms and enroll approved records."
      },
      {
        "title": "Academic administration",
        "duration": "3 hours",
        "topics": [
          "Class and term setup",
          "attendance and timetable concepts",
          "correction and approval processes"
        ],
        "lab": "Assign mock learners to classes and record attendance with a correction log."
      },
      {
        "title": "Fees and communication",
        "duration": "3 hours",
        "topics": [
          "Fee structures and receipts",
          "outstanding balances and waivers approval",
          "appropriate guardian communication"
        ],
        "lab": "Create mock fee records, reconcile receipts and draft a privacy-aware reminder."
      },
      {
        "title": "Reporting and safeguarding",
        "duration": "3 hours",
        "topics": [
          "Enrollment and attendance dashboards",
          "restricted access and retention",
          "minors' data, consent and incident escalation"
        ],
        "lab": "Test administrator/teacher roles and generate an anonymized management report."
      },
      {
        "title": "Capstone and rollout",
        "duration": "3 hours",
        "topics": [
          "Workflow testing and handover",
          "staff onboarding and offline fallback",
          "review cadence"
        ],
        "lab": "Demonstrate application-to-enrollment, attendance correction and fee reconciliation; use synthetic student data only."
      }
    ],
    "workplaceCase": "A fictional school needs to track 30 applications, enrollment, attendance and fee records.",
    "deliverables": "Capture applications, process admission decisions, enroll dummy learners, log attendance and fees, and create role-appropriate reports.",
    "measures": "Admission processing time; missing records; attendance completeness; fee reconciliation variance. These are measurement targets, not promised improvements.",
    "benchmarks": [
      {
        "name": "Frappe Education documentation",
        "url": "https://docs.frappe.io/education/introduction"
      },
      {
        "name": "Google Workspace Learning Center",
        "url": "https://support.google.com/a/users/answer/9389764"
      }
    ],
    "related": [
      "digital-clinic",
      "digital-people-operations",
      "smart-office"
    ]
  },
  {
    "id": "HIWA-12",
    "title": "Digital Supply Chain",
    "slug": "digital-supply-chain",
    "track": "industry",
    "focus": "Logistics & Distribution",
    "description": "Build a traceable warehouse-to-delivery workflow in a 24-hour lab on stock, picking, dispatch, proof of delivery and exceptions.",
    "concept": "Disconnected warehouse and transport records cause missed deliveries and unreliable stock. Create a traceable order-to-dispatch workflow.",
    "duration": "24 hours / 4 days × 6 teaching hours (breaks excluded)",
    "hours": 24,
    "days": 4,
    "level": "Applied",
    "audience": "Warehouse managers, dispatch staff, procurement officers and distribution supervisors",
    "prerequisites": "Basic inventory and transport concepts; spreadsheet literacy.",
    "result": "Dispatch and delivery dashboard",
    "outcomes": [
      "Map a distributor order-to-delivery process and identify data gaps.",
      "Create fictional stock and locations; receive and count stock with discrepancy log.",
      "Process sample orders and reconcile pick quantities to stock availability.",
      "Generate a mock manifest and log delayed, delivered and returned orders.",
      "Build a dashboard and validate metrics against order and dispatch records.",
      "Process a partial shipment, failed delivery and return; demonstrate stock reconciliation and report exceptions."
    ],
    "tools": "Odoo Inventory or ERPNext sandbox, spreadsheets, optional barcode scanner. Confirm accounts, licensing and device compatibility before enrollment.",
    "trainer": "Warehouse/logistics operations specialist and ERP/WMS implementation trainer. Verify credentials, references, practical portfolio and a teaching demonstration.",
    "moduleFormat": "Each module is 4 contact hours: 2 hours concept/demo and 2 hours guided practice, feedback and checks. Total across six modules: 24 hours.",
    "modules": [
      {
        "title": "Supply chain mapping",
        "duration": "4 hours",
        "topics": [
          "Order, purchase, receipt, storage and dispatch",
          "responsibilities and service levels",
          "information and material flows"
        ],
        "lab": "Map a distributor order-to-delivery process and identify data gaps."
      },
      {
        "title": "Warehouse master data",
        "duration": "4 hours",
        "topics": [
          "SKU and storage locations",
          "units, lot/expiry concepts where relevant",
          "receipts, transfers and counts"
        ],
        "lab": "Create fictional stock and locations; receive and count stock with discrepancy log."
      },
      {
        "title": "Order fulfillment",
        "duration": "4 hours",
        "topics": [
          "Order allocation and availability",
          "picking, packing and dispatch checks",
          "shortages and partial fulfillment"
        ],
        "lab": "Process sample orders and reconcile pick quantities to stock availability."
      },
      {
        "title": "Transport and delivery tracking",
        "duration": "4 hours",
        "topics": [
          "Dispatch manifest and driver assignment",
          "ETA concepts and proof of delivery",
          "returns, damage and escalation"
        ],
        "lab": "Generate a mock manifest and log delayed, delivered and returned orders."
      },
      {
        "title": "Analytics and control",
        "duration": "4 hours",
        "topics": [
          "Fill rate, on-time delivery and inventory accuracy",
          "document retention and permissions",
          "exception tracking and backup"
        ],
        "lab": "Build a dashboard and validate metrics against order and dispatch records."
      },
      {
        "title": "Capstone and rollout",
        "duration": "4 hours",
        "topics": [
          "End-to-end acceptance tests",
          "SOP and operational ownership",
          "staged rollout and performance baseline"
        ],
        "lab": "Process a partial shipment, failed delivery and return; demonstrate stock reconciliation and report exceptions."
      }
    ],
    "workplaceCase": "A fictional distributor handles 40 orders, multiple stock locations, delivery delays and damaged goods.",
    "deliverables": "Receive and allocate stock, pick/pack, create dispatch records, log simulated proof of delivery and exceptions, reconcile inventory and delivery KPIs.",
    "measures": "On-time delivery; fill rate; pick accuracy; inventory variance; exception resolution time. These are measurement targets, not promised improvements.",
    "benchmarks": [
      {
        "name": "Logistics Cluster: Logistics Operational Guide",
        "url": "https://log.logcluster.org/en"
      },
      {
        "name": "Odoo Learn (Inventory)",
        "url": "https://www.odoo.com/slides"
      }
    ],
    "related": [
      "smart-factory",
      "smart-retail",
      "digital-agribusiness"
    ]
  },
  {
    "id": "HIWA-13",
    "title": "Smart Hospitality",
    "slug": "smart-hospitality",
    "track": "industry",
    "focus": "Hospitality & Tourism",
    "description": "Practise reservations, front desk operations, guest service and reporting in an 18-hour lab using a fictional hotel.",
    "concept": "Uncoordinated reservations and service records create booking conflicts and slow guest service. Implement a digital booking-to-feedback workflow.",
    "duration": "18 hours / 3 days × 6 teaching hours (breaks excluded)",
    "hours": 18,
    "days": 3,
    "level": "Applied",
    "audience": "Hotel managers, front-desk teams, reservation staff and hospitality supervisors",
    "prerequisites": "Basic customer service and computer skills; familiarity with bookings helpful.",
    "result": "Booking-to-feedback workflow",
    "outcomes": [
      "Map the booking-to-checkout journey and define responsibilities.",
      "Create fictional reservations and resolve an overlapping booking.",
      "Simulate check-in, room status changes and a guest service request.",
      "Reconcile simulated room and service charges without processing payment.",
      "Calculate occupancy and room revenue metrics; create anonymized service report.",
      "Demonstrate booking, cancellation, check-in and checkout, then review a feedback case."
    ],
    "tools": "Hotel PMS sandbox (partner-approved), spreadsheets, optional POS demo. Confirm accounts, licensing and device compatibility before enrollment.",
    "trainer": "Hotel front-office or operations manager and hospitality PMS specialist. Verify credentials, references, practical portfolio and a teaching demonstration.",
    "moduleFormat": "Each module is 3 contact hours: 1 hour concept/demo and 2 hours guided practice, feedback and checks. Total across six modules: 18 hours.",
    "modules": [
      {
        "title": "Hospitality process foundations",
        "duration": "3 hours",
        "topics": [
          "Guest journey and department handoffs",
          "PMS, POS and channel manager concepts",
          "room types and availability"
        ],
        "lab": "Map the booking-to-checkout journey and define responsibilities."
      },
      {
        "title": "Reservations and availability",
        "duration": "3 hours",
        "topics": [
          "Booking status and room allocation",
          "cancellation and no-show policies",
          "group bookings and conflict prevention"
        ],
        "lab": "Create fictional reservations and resolve an overlapping booking."
      },
      {
        "title": "Front desk and guest services",
        "duration": "3 hours",
        "topics": [
          "Check-in/out workflow",
          "housekeeping status and service tickets",
          "escalation and accessible communication"
        ],
        "lab": "Simulate check-in, room status changes and a guest service request."
      },
      {
        "title": "Charges and inventory",
        "duration": "3 hours",
        "topics": [
          "Mock folio, charges and adjustments",
          "receipt reconciliation",
          "consumables and stock tracking"
        ],
        "lab": "Reconcile simulated room and service charges without processing payment."
      },
      {
        "title": "Reporting and privacy",
        "duration": "3 hours",
        "topics": [
          "Occupancy, ADR and RevPAR definitions",
          "guest feedback and response metrics",
          "access control and payment-data precautions"
        ],
        "lab": "Calculate occupancy and room revenue metrics; create anonymized service report."
      },
      {
        "title": "Capstone and handover",
        "duration": "3 hours",
        "topics": [
          "Acceptance scenarios and downtime fallback",
          "service SOP and manager sign-off",
          "adoption review"
        ],
        "lab": "Demonstrate booking, cancellation, check-in and checkout, then review a feedback case."
      }
    ],
    "workplaceCase": "A fictional 20-room hotel receives booking requests, cancellations, guest service requests and checkout transactions.",
    "deliverables": "Manage room availability, record bookings and check-in/out, reconcile mock charges, handle service requests and report occupancy.",
    "measures": "Booking error rate; check-in time; occupancy; billing discrepancies; service response time. These are measurement targets, not promised improvements.",
    "benchmarks": [
      {
        "name": "Oracle Hospitality Digital Learning access guide",
        "url": "https://docs.oracle.com/en/industries/hospitality/opera-cloud/24.4/ocsuh/c_getting_started_accessing_oracle_hospitality_digital_learning.htm"
      },
      {
        "name": "Oracle Hospitality expertise curriculum topics",
        "url": "https://www.oracle.com/middleeast/partnernetwork/expertise/sell/hospitality/"
      }
    ],
    "related": [
      "smart-retail",
      "digital-clinic",
      "digital-sales-crm"
    ]
  },
  {
    "id": "HIWA-14",
    "title": "Digital Agribusiness",
    "slug": "digital-agribusiness",
    "track": "industry",
    "focus": "Agriculture & Agribusiness",
    "description": "Create a farm cost and sales tracker in an 18-hour lab on digital crop records, inventory, gross margins and seasonal cash planning.",
    "concept": "Informal records make it difficult to understand production costs, stock and sales. Develop a simple farm business record and decision tracker.",
    "duration": "18 hours / 3 days × 6 teaching hours (breaks excluded)",
    "hours": 18,
    "days": 3,
    "level": "Applied",
    "audience": "Farm managers, agricultural suppliers, cooperative staff and agribusiness owners",
    "prerequisites": "Basic numeracy and mobile or spreadsheet skills; bilingual delivery recommended.",
    "result": "Farm cost and sales tracker",
    "outcomes": [
      "Map a fictional crop enterprise and identify essential records.",
      "Build a simple mobile-friendly farm register and validate sample entries.",
      "Log mock purchases, issues and inventory losses with reason codes.",
      "Record harvest and sales for two crops; reconcile stock and revenue.",
      "Calculate crop gross margins and compare two price scenarios without predicting returns.",
      "Demonstrate seasonal record-to-report workflow and explain two business decisions; no pesticide or clinical instruction."
    ],
    "tools": "Excel/Google Sheets or offline spreadsheet, forms, optional farm management demo. Confirm accounts, licensing and device compatibility before enrollment.",
    "trainer": "Agribusiness manager or agricultural extension specialist and digital records trainer. Verify credentials, references, practical portfolio and a teaching demonstration.",
    "moduleFormat": "Each module is 3 contact hours: 1 hour concept/demo and 2 hours guided practice, feedback and checks. Total across six modules: 18 hours.",
    "modules": [
      {
        "title": "Farm business discovery",
        "duration": "3 hours",
        "topics": [
          "Farm enterprise and seasonal cycle",
          "household versus business records",
          "baseline and decision questions"
        ],
        "lab": "Map a fictional crop enterprise and identify essential records."
      },
      {
        "title": "Digital record setup",
        "duration": "3 hours",
        "topics": [
          "Field/crop IDs and units",
          "dates, inputs and labor logs",
          "offline capture and synchronization checks"
        ],
        "lab": "Build a simple mobile-friendly farm register and validate sample entries."
      },
      {
        "title": "Inventory and procurement",
        "duration": "3 hours",
        "topics": [
          "Seed, fertilizer and supply records",
          "purchase and stock movement",
          "spoilage and batch traceability concepts"
        ],
        "lab": "Log mock purchases, issues and inventory losses with reason codes."
      },
      {
        "title": "Production and sales records",
        "duration": "3 hours",
        "topics": [
          "Harvest quantities and units",
          "buyer, price and delivery records",
          "outstanding receivables and safe market data use"
        ],
        "lab": "Record harvest and sales for two crops; reconcile stock and revenue."
      },
      {
        "title": "Cost and cash reporting",
        "duration": "3 hours",
        "topics": [
          "Variable costs and gross margin",
          "cost per unit and break-even concepts",
          "seasonal cash plan and uncertainty"
        ],
        "lab": "Calculate crop gross margins and compare two price scenarios without predicting returns."
      },
      {
        "title": "Capstone and adoption",
        "duration": "3 hours",
        "topics": [
          "Offline fallback and backup",
          "record owner and review schedule",
          "extension adviser referral for agronomic decisions"
        ],
        "lab": "Demonstrate seasonal record-to-report workflow and explain two business decisions; no pesticide or clinical instruction."
      }
    ],
    "workplaceCase": "A fictional farm grows two crops and records seed, labor, irrigation, storage, sales and supplier transactions.",
    "deliverables": "Create field and crop records, log input costs, track harvest and stock, calculate gross margin and build a seasonal cash plan.",
    "measures": "Record completeness; cost per unit; stock loss; gross margin by crop; time to prepare records. These are measurement targets, not promised improvements.",
    "benchmarks": [
      {
        "name": "FAO Farm Business School manual (South Asia)",
        "url": "https://www.fao.org/4/i2136e/i2136e00.htm"
      },
      {
        "name": "Google Sheets training",
        "url": "https://support.google.com/a/users/answer/9282959"
      }
    ],
    "related": [
      "digital-supply-chain",
      "digital-finance",
      "data-business-intelligence"
    ]
  },
  {
    "id": "HIWA-15",
    "title": "Digital Project Office",
    "slug": "digital-project-office",
    "track": "industry",
    "focus": "Construction & Engineering",
    "description": "Build a project reporting pack in a 24-hour lab on drawing revisions, RFIs, schedule updates and cost tracking.",
    "concept": "Uncontrolled drawings and fragmented site reports lead to rework and unclear progress. Establish a controlled digital project reporting process.",
    "duration": "24 hours / 4 days × 6 teaching hours (breaks excluded)",
    "hours": 24,
    "days": 4,
    "level": "Applied",
    "audience": "Project managers, site administrators, engineers and quantity surveying support staff",
    "prerequisites": "Basic project scheduling and spreadsheet skills; ability to read sample project documents helpful.",
    "result": "Project progress reporting pack",
    "outcomes": [
      "Map the information flow between contractor, consultant and client for a fictional project.",
      "Create a drawing register and flag superseded documents for removal from current-use view.",
      "Log three RFIs and two submittals; escalate an overdue response.",
      "Update a sample schedule with a delayed task and explain downstream impact.",
      "Create a change register and cost variance summary using mock figures.",
      "Produce a progress pack with approved drawing references, RFI status, schedule and cost summary; no structural design approval."
    ],
    "tools": "Autodesk Forma Build/Construction Cloud sandbox or equivalent document system, spreadsheet and schedule tool. Confirm accounts, licensing and device compatibility before enrollment.",
    "trainer": "Experienced construction project manager or registered engineer where required and project information systems specialist. Verify credentials, references, practical portfolio and a teaching demonstration.",
    "moduleFormat": "Each module is 4 contact hours: 2 hours concept/demo and 2 hours guided practice, feedback and checks. Total across six modules: 24 hours.",
    "modules": [
      {
        "title": "Digital project foundations",
        "duration": "4 hours",
        "topics": [
          "Project lifecycle and roles",
          "common data environment concepts",
          "information ownership and baseline"
        ],
        "lab": "Map the information flow between contractor, consultant and client for a fictional project."
      },
      {
        "title": "Document and drawing control",
        "duration": "4 hours",
        "topics": [
          "Naming and metadata",
          "revisions, status and approvals",
          "transmittals and restricted access"
        ],
        "lab": "Create a drawing register and flag superseded documents for removal from current-use view."
      },
      {
        "title": "RFIs, submittals and issues",
        "duration": "4 hours",
        "topics": [
          "Issue IDs and ownership",
          "due dates and responses",
          "approvals, escalation and evidence"
        ],
        "lab": "Log three RFIs and two submittals; escalate an overdue response."
      },
      {
        "title": "Scheduling and progress",
        "duration": "4 hours",
        "topics": [
          "Work breakdown structure",
          "milestones, dependencies and progress evidence",
          "planned versus actual comparison"
        ],
        "lab": "Update a sample schedule with a delayed task and explain downstream impact."
      },
      {
        "title": "Cost and reporting controls",
        "duration": "4 hours",
        "topics": [
          "Budget, commitments and actual costs",
          "change requests and variance tracking",
          "site reports, access and backup"
        ],
        "lab": "Create a change register and cost variance summary using mock figures."
      },
      {
        "title": "Capstone and handover",
        "duration": "4 hours",
        "topics": [
          "Weekly report structure and acceptance testing",
          "revision checks and stakeholder sign-off",
          "rollout and review"
        ],
        "lab": "Produce a progress pack with approved drawing references, RFI status, schedule and cost summary; no structural design approval."
      }
    ],
    "workplaceCase": "A fictional commercial renovation has drawing revisions, RFIs, tasks, planned costs and progress updates.",
    "deliverables": "Create a controlled document register, RFI log, schedule update, cost variance report and weekly progress pack with traceable evidence.",
    "measures": "Overdue RFIs; document revision errors; schedule variance; reporting preparation time. These are measurement targets, not promised improvements.",
    "benchmarks": [
      {
        "name": "Autodesk construction project management course",
        "url": "https://www.autodesk.com/learn/ondemand/course/construction-project-management"
      },
      {
        "name": "Autodesk scheduling and cost control course",
        "url": "https://www.autodesk.com/learn/ondemand/course/construction-scheduling-and-cost-control"
      }
    ],
    "related": [
      "smart-factory",
      "data-business-intelligence",
      "business-automation"
    ]
  },
  {
    "id": "HIWA-16",
    "title": "Digital People Operations",
    "slug": "digital-people-operations",
    "track": "industry",
    "focus": "Hr & Recruitment",
    "description": "Build a traceable HR workflow in an 18-hour lab on fair recruitment, staff onboarding, attendance and privacy-aware reporting.",
    "concept": "Manual recruitment and onboarding records lead to delays, inconsistency and privacy risks. Build a fair, traceable HR administration workflow.",
    "duration": "18 hours / 3 days × 6 teaching hours (breaks excluded)",
    "hours": 18,
    "days": 3,
    "level": "Applied",
    "audience": "HR managers, recruiters, payroll coordinators and administrative teams",
    "prerequisites": "Basic HR process knowledge and spreadsheet skills; no actual employee data.",
    "result": "Onboarding workflow and HR reporting pack",
    "outcomes": [
      "Map recruitment-to-onboarding and identify restricted fields and approvals.",
      "Build an applicant register and compare fictional candidates against identical job-related criteria.",
      "Create five mock employee records and assign onboarding tasks with deadlines.",
      "Reconcile a fictional attendance/leave dataset and prepare approved payroll inputs for review.",
      "Build an anonymized HR dashboard and validate calculations with HR lead.",
      "Demonstrate candidate-to-onboarded employee workflow and a leave correction; no automated hiring decision or legal advice."
    ],
    "tools": "Odoo HR or approved HRIS sandbox, forms and spreadsheets. Confirm accounts, licensing and device compatibility before enrollment.",
    "trainer": "Experienced HR practitioner and HRIS implementation specialist; qualified payroll/legal adviser for local compliance questions. Verify credentials, references, practical portfolio and a teaching demonstration.",
    "moduleFormat": "Each module is 3 contact hours: 1 hour concept/demo and 2 hours guided practice, feedback and checks. Total across six modules: 18 hours.",
    "modules": [
      {
        "title": "HR process and data governance",
        "duration": "3 hours",
        "topics": [
          "Employee lifecycle and role ownership",
          "minimum necessary employee data",
          "access, retention and baseline"
        ],
        "lab": "Map recruitment-to-onboarding and identify restricted fields and approvals."
      },
      {
        "title": "Recruitment and fair assessment",
        "duration": "3 hours",
        "topics": [
          "Job criteria and application intake",
          "structured interview scoring",
          "human review, bias and prohibited automated decisions"
        ],
        "lab": "Build an applicant register and compare fictional candidates against identical job-related criteria."
      },
      {
        "title": "Onboarding and employee records",
        "duration": "3 hours",
        "topics": [
          "Offer and document checklist",
          "role-based onboarding tasks",
          "manager and IT handoffs"
        ],
        "lab": "Create five mock employee records and assign onboarding tasks with deadlines."
      },
      {
        "title": "Attendance, leave and payroll inputs",
        "duration": "3 hours",
        "topics": [
          "Attendance exceptions and approvals",
          "leave balances and corrections",
          "payroll input validation without live payments"
        ],
        "lab": "Reconcile a fictional attendance/leave dataset and prepare approved payroll inputs for review."
      },
      {
        "title": "People analytics and privacy",
        "duration": "3 hours",
        "topics": [
          "Headcount, turnover and onboarding metrics",
          "aggregation and small-group privacy",
          "employee access and correction procedures"
        ],
        "lab": "Build an anonymized HR dashboard and validate calculations with HR lead."
      },
      {
        "title": "Capstone and adoption",
        "duration": "3 hours",
        "topics": [
          "Test hiring and onboarding scenarios",
          "role permissions and audit trail",
          "SOP and employee communication"
        ],
        "lab": "Demonstrate candidate-to-onboarded employee workflow and a leave correction; no automated hiring decision or legal advice."
      }
    ],
    "workplaceCase": "A fictional company is filling three roles and onboarding five staff members.",
    "deliverables": "Create a structured hiring pipeline, consistent evaluation criteria, onboarding checklist, leave/attendance tracker and privacy-aware dashboard.",
    "measures": "Time to complete onboarding; overdue tasks; missing records; hiring-stage completion; access exceptions. These are measurement targets, not promised improvements.",
    "benchmarks": [
      {
        "name": "CIPD recruitment resources",
        "url": "https://www.cipd.org/en/topics/recruitment/"
      },
      {
        "name": "CIPD people analytics resources",
        "url": "https://www.cipd.org/en/topics/people-analytics/"
      },
      {
        "name": "Odoo Learn",
        "url": "https://www.odoo.com/slides"
      }
    ],
    "related": [
      "smart-institution",
      "digital-finance",
      "smart-office"
    ]
  }
]
