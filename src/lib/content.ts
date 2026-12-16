export interface CompetencyItem {
  number: string;
  title: string;
  summary: string;
}

export interface ExpertiseArea {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  businessProblem: string;
  strategicIntervention: string;
  expectedDeliverables: string[];
  organisationalValue: string;
}

export interface AlisaDivision {
  id: string;
  number: string;
  title: string;
  summary: string;
  services: string[];
  outcome: string;
}

export type InsightCategory =
  | "Enterprise Transformation"
  | "Enterprise Development"
  | "Organisational Structures"
  | "Leadership & Decision-Making"
  | "Financial Intelligence"
  | "Workforce Development";

export interface InsightArticle {
  slug: string;
  title: string;
  category: InsightCategory;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const CORE_COMPETENCIES: CompetencyItem[] = [
  {
    number: "01",
    title: "Enterprise Transformation",
    summary:
      "Diagnosing structural bottlenecks across strategy, governance, and operations to guide organisations through controlled restructuring, turnaround, or scale.",
  },
  {
    number: "02",
    title: "Strategic Planning and Advisory",
    summary:
      "Translating executive ambition into clear multi-year strategic plans, capital allocation priorities, market positioning, and measurable execution roadmaps.",
  },
  {
    number: "03",
    title: "Financial Modelling and Enterprise Development",
    summary:
      "Building rigorous financial models, unit-economics analyses, and commercial growth architectures that support investor readiness and disciplined expansion.",
  },
  {
    number: "04",
    title: "Organisational Strategy and Systems Development",
    summary:
      "Designing reporting structures, decision rights, operating procedures, and performance management systems so teams execute reliably without constant founder intervention.",
  },
];

export const EXPERTISE_AREAS: ExpertiseArea[] = [
  {
    id: "enterprise-strategy-transformation",
    number: "01",
    title: "Enterprise Strategy and Transformation",
    shortTitle: "Enterprise Strategy",
    businessProblem:
      "Growing businesses and established institutions frequently reach an inflection point where revenue ambition outpaces strategic clarity. Leadership teams face competing priorities, fragmented market positioning, margin compression, and stalled transformation initiatives that fail to translate into operational change.",
    strategicIntervention:
      "Conduct a structured diagnostic across market positioning, revenue streams, competitive advantage, and governance. Establish clear strategic choices, sequence transformation priorities, and build an actionable execution roadmap with defined ownership and review cadences.",
    expectedDeliverables: [
      "Enterprise diagnostic assessment identifying structural gaps and priority risks",
      "Multi-year strategic plan with clear market, product, and resource choices",
      "Transformation roadmap with phased milestones, owners, and governance KPIs",
      "Executive alignment briefing for founders, boards, and senior leadership",
    ],
    organisationalValue:
      "Decision-makers gain a unified strategic direction, eliminate dispersed effort across low-return initiatives, and execute change programmes with measurable accountability.",
  },
  {
    id: "financial-modelling-business-development",
    number: "02",
    title: "Financial Modelling and Business Development",
    shortTitle: "Financial Modelling",
    businessProblem:
      "Many commercial decisions—expansion, pricing adjustments, capital raising, or new product launches—are made without dynamic financial visibility. Weak cash-flow forecasting, unclear unit economics, and disconnected commercial plans expose enterprises to liquidity strain and misallocated capital.",
    strategicIntervention:
      "Develop integrated financial models linking operational drivers to revenue, cost structure, working capital, and cash flow. Pair financial intelligence with structured business development planning to evaluate commercial feasibility before capital is committed.",
    expectedDeliverables: [
      "Driver-based 3-to-5-year financial model (P&L, balance sheet, and cash flow)",
      "Scenario and sensitivity analysis for pricing, cost, and expansion decisions",
      "Unit economics and margin diagnostic across core lines of business",
      "Commercial growth and business development plan aligned with capital capacity",
    ],
    organisationalValue:
      "Leadership gains decision-grade visibility over profitability, cash runway, and expansion trade-offs, strengthening credibility with boards, lenders, and institutional partners.",
  },
  {
    id: "organisational-strategy-alignment",
    number: "03",
    title: "Organisational Strategy and Alignment",
    shortTitle: "Organisational Alignment",
    businessProblem:
      "As enterprises expand, informal coordination breaks down. Ambiguous reporting lines, overlapping responsibilities, slow approval chains, and misalignment between leadership intent and frontline execution reduce accountability and create organisational friction.",
    strategicIntervention:
      "Redesign the organisational architecture around core value-creation workflows. Clarify role mandates, span of control, decision-making authority, and cross-functional interfaces so structure directly reinforces strategy.",
    expectedDeliverables: [
      "Organisational structure review and target operating org chart",
      "Role charters, accountability matrices (RACI), and decision-rights framework",
      "Executive and departmental alignment framework linking strategy to team mandates",
      "Transition and communication plan for structural restructuring",
    ],
    organisationalValue:
      "Organisations reduce internal friction, accelerate decision-making, eliminate duplicated effort, and establish clear accountability at every management tier.",
  },
  {
    id: "operating-systems-performance-improvement",
    number: "04",
    title: "Operating Systems and Performance Improvement",
    shortTitle: "Operating Systems",
    businessProblem:
      "Without documented processes, operational standards, and reliable performance tracking, businesses depend heavily on individual heroics. Quality varies, handoffs fail, leadership lacks real-time visibility, and operational costs scale faster than output.",
    strategicIntervention:
      "Map and streamline critical business processes, codify standard operating procedures, and institute structured performance management cadences that connect daily operational metrics to enterprise objectives.",
    expectedDeliverables: [
      "Core workflow mapping and bottleneck elimination blueprint",
      "Standardised business operating manual and core process documentation",
      "Departmental KPI scorecards and structured performance review cadence",
      "Operational efficiency action plan targeting cycle time, quality, and cost control",
    ],
    organisationalValue:
      "The business becomes repeatable, measurable, and resilient—capable of scaling operations consistently without sacrificing service quality or executive bandwidth.",
  },
];

export const ALISA_DIVISIONS: AlisaDivision[] = [
  {
    id: "enterprise-strategy",
    number: "Division 01",
    title: "Enterprise Strategy",
    summary:
      "Diagnosing commercial reality, structuring growth priorities, and building financial clarity for sound executive decisions.",
    services: [
      "Business assessment and diagnosis",
      "Strategic planning",
      "Business modelling",
      "Growth and expansion advisory",
      "Financial modelling",
    ],
    outcome:
      "Clear strategic priorities backed by financial rigour and realistic execution plans.",
  },
  {
    id: "organisational-alignment",
    number: "Division 02",
    title: "Organisational Alignment",
    summary:
      "Designing structures, processes, and operating systems that turn strategic intent into consistent day-to-day execution.",
    services: [
      "Organisational structure",
      "Business operating systems",
      "Process improvement",
      "Performance management",
      "Operational efficiency",
    ],
    outcome:
      "Cohesive teams, defined accountability, and repeatable operational performance.",
  },
  {
    id: "capacity-building",
    number: "Division 03",
    title: "Capacity Building",
    summary:
      "Equipping leaders, managers, and teams with the capabilities required to sustain transformation and execute at a higher standard.",
    services: [
      "Workforce development",
      "Professional training",
      "Leadership development",
      "Organisational learning",
      "Institutional capacity development",
    ],
    outcome:
      "Capable people and stronger institutional systems built to sustain long-term growth.",
  },
];

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  "Enterprise Transformation",
  "Enterprise Development",
  "Organisational Structures",
  "Leadership & Decision-Making",
  "Financial Intelligence",
  "Workforce Development",
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: "why-enterprise-transformation-stalls-between-strategy-and-structure",
    title: "Why Enterprise Transformation Stalls Between Strategy and Structure",
    category: "Enterprise Transformation",
    publishedAt: "2026-11-18",
    readTime: "6 min read",
    excerpt:
      "Strategic plans rarely fail because leadership lacks ambition. They stall when the organisation attempts to execute a new strategy through an unchanged operating structure.",
    keyTakeaways: [
      "Transformation requires aligning reporting lines, decision rights, and incentives with the new strategic direction.",
      "Diagnostic clarity must precede restructuring so teams fix root bottlenecks rather than visible symptoms.",
      "Governance cadences convert strategic plans from annual documents into weekly operational discipline.",
    ],
    sections: [
      {
        heading: "The Structural Gap in Growth-Stage and Mid-Market Enterprises",
        paragraphs: [
          "Across sectors, leadership teams frequently invest significant effort in formulating strategic plans only to see execution slow down within two quarters. The issue is seldom a lack of intelligence or effort. More often, a new strategic direction is layered onto an organisational structure built for an earlier stage of the business.",
          "When reporting lines, approval thresholds, and departmental incentives remain anchored to legacy operations, daily work defaults to familiar routines. Transformation initiatives become side projects rather than core operational priorities.",
        ],
      },
      {
        heading: "Diagnose Before Restructuring",
        paragraphs: [
          "Effective enterprise transformation begins with an objective business diagnosis. Before redrawing an organisational chart or introducing new software, leadership must identify where value is created, where decisions bottleneck, and where financial leakage occurs.",
          "A disciplined diagnostic examines four dimensions together: commercial positioning, financial unit economics, structural accountability, and operating workflows. Fixing one dimension in isolation rarely resolves systemic underperformance.",
        ],
      },
      {
        heading: "Embedding Governance into Execution",
        paragraphs: [
          "Strategy becomes credible when every priority has an accountable owner, a defined metric, and a scheduled review cadence. Establishing a straightforward operating rhythm—monthly financial and operational reviews alongside quarterly strategic resets—keeps transformation grounded in measurable business outcomes.",
        ],
      },
    ],
  },
  {
    slug: "driver-based-financial-modelling-for-executive-decisions",
    title: "Driver-Based Financial Modelling for Executive Decisions",
    category: "Financial Intelligence",
    publishedAt: "2026-11-04",
    readTime: "5 min read",
    excerpt:
      "A financial model is not a static compliance spreadsheet. Built around operational drivers, it serves as an executive instrument for testing growth, pricing, and capital allocation choices.",
    keyTakeaways: [
      "Connect revenue and cost assumptions directly to operational drivers such as capacity, conversion, and payment cycles.",
      "Evaluate cash-flow sensitivity alongside accounting profitability before committing expansion capital.",
      "Use rolling variance reviews to sharpen forecasting accuracy across leadership teams.",
    ],
    sections: [
      {
        heading: "Moving Beyond Historical Reporting",
        paragraphs: [
          "Historical financial statements tell management where the enterprise has been, yet major commercial decisions require forward-looking visibility. Without a structured model, leadership teams often assess expansion opportunities through top-line revenue estimates while underestimating working-capital demand and fixed-cost commitments.",
          "Driver-based financial modelling translates operational realities—customer acquisition pace, utilisation rates, supplier payment terms, and staffing ratios—into projected income, balance sheet, and cash-flow outcomes.",
        ],
      },
      {
        heading: "Testing Scenarios Before Committing Capital",
        paragraphs: [
          "Well-constructed models allow decision-makers to stress-test assumptions under base, conservative, and expansion scenarios. Understanding how a 10% shift in collection days or input costs affects cash runway prevents avoidable liquidity pressure during periods of rapid growth.",
        ],
      },
      {
        heading: "Integrating Financial Discipline with Strategy",
        paragraphs: [
          "When commercial teams and finance leaders work from a shared model, strategic planning becomes grounded in unit economics. Every new initiative can be evaluated against capital efficiency, margin contribution, and payback horizon.",
        ],
      },
    ],
  },
  {
    slug: "designing-organisational-structures-that-scale-beyond-the-founder",
    title: "Designing Organisational Structures That Scale Beyond the Founder",
    category: "Organisational Structures",
    publishedAt: "2026-10-21",
    readTime: "6 min read",
    excerpt:
      "Early-stage speed relies on informal proximity to the founder. Sustainable growth requires clear role mandates, delegated decision rights, and functional accountability.",
    keyTakeaways: [
      "Founder bottlenecks arise when decision authority is retained even after headcount expands.",
      "Effective org design defines clear accountability boundaries rather than simply adding management layers.",
      "Documented escalation thresholds allow teams to move quickly while preserving executive oversight.",
    ],
    sections: [
      {
        heading: "Recognising the Inflection Point",
        paragraphs: [
          "In the early phase of an enterprise, centralised decision-making enables speed. As client volume, staffing, and operational complexity increase, that same centralisation turns into an organisational ceiling. Routine operational questions escalate upward, slowing response times and exhausting leadership capacity.",
        ],
      },
      {
        heading: "Clarifying Decision Rights and Accountability",
        paragraphs: [
          "Structuring an organisation for scale requires more than publishing an organogram. Each leadership role must carry explicit accountability for specific outcomes, clear authority over necessary resources, and transparent interfaces with adjacent functions.",
          "When teams know precisely which decisions they own, which require consultation, and which require executive sign-off, coordination improves without excessive bureaucracy.",
        ],
      },
    ],
  },
  {
    slug: "building-operating-systems-for-consistent-execution",
    title: "Building Business Operating Systems for Consistent Execution",
    category: "Enterprise Development",
    publishedAt: "2026-10-08",
    readTime: "5 min read",
    excerpt:
      "High-performing enterprises do not rely solely on exceptional individuals. They build documented operating systems that make reliable execution repeatable.",
    keyTakeaways: [
      "Core workflows should be mapped end-to-end across departments rather than optimised inside silos.",
      "Standard operating procedures protect quality while reducing onboarding time for new staff.",
      "Operational scorecards link daily execution directly to commercial and financial targets.",
    ],
    sections: [
      {
        heading: "Why Informal Processes Break Under Volume",
        paragraphs: [
          "Many growing businesses operate on unwritten institutional memory. While workable with a small team, informal habits create inconsistent customer delivery, rework, and operational risk as staff turnover or expansion occurs.",
        ],
      },
      {
        heading: "Practical Steps to Systemise Operations",
        paragraphs: [
          "Systemisation begins by identifying the highest-impact workflows—client onboarding, service delivery, procurement, billing, and quality assurance. Mapping handoffs exposes delays and duplicated work immediately.",
          "Once streamlined, concise standard operating procedures and clear performance indicators give managers an objective basis for coaching, resource planning, and continuous improvement.",
        ],
      },
    ],
  },
  {
    slug: "reducing-decision-friction-in-executive-leadership",
    title: "Reducing Decision Friction in Executive Leadership",
    category: "Leadership & Decision-Making",
    publishedAt: "2026-09-24",
    readTime: "4 min read",
    excerpt:
      "Executive effectiveness depends less on working longer hours and more on establishing clear decision criteria, reliable information flows, and disciplined governance.",
    keyTakeaways: [
      "Ambiguous criteria and incomplete operational data force repeated debates over the same issues.",
      "Separating strategic decisions from routine operational approvals preserves executive focus.",
      "Structured review meetings improve decision speed and follow-through.",
    ],
    sections: [
      {
        heading: "The Cost of Unstructured Decision-Making",
        paragraphs: [
          "Senior leaders often spend disproportionate time revisiting operational problems that should be resolved at departmental level. The root cause is rarely competence; it is usually the absence of agreed decision criteria and reliable management reporting.",
        ],
      },
      {
        heading: "Establishing Decision Hygiene",
        paragraphs: [
          "When leadership teams define explicit thresholds for capital expenditure, pricing exceptions, and hiring, routine choices happen swiftly at the appropriate level. Executive meetings can then focus on strategic trade-offs, risk management, and long-term capability building.",
        ],
      },
    ],
  },
  {
    slug: "connecting-workforce-development-to-organisational-strategy",
    title: "Connecting Workforce Development to Organisational Strategy",
    category: "Workforce Development",
    publishedAt: "2026-09-10",
    readTime: "5 min read",
    excerpt:
      "Training initiatives create measurable enterprise value only when they address specific capability gaps required by the business strategy and operating model.",
    keyTakeaways: [
      "Generic training rarely changes operational outcomes without structural reinforcement.",
      "Capability building must align with role expectations, management workflows, and performance reviews.",
      "Strategic partnerships between consulting and learning institutions accelerate adoption.",
    ],
    sections: [
      {
        heading: "Why Standalone Training Underperforms",
        paragraphs: [
          "Organisations routinely invest in workshops that generate short-term enthusiasm but little sustained change in operational performance. When employees return to unclear workflows or misaligned incentives, new skills fade quickly.",
        ],
      },
      {
        heading: "Integrating Learning with Systems",
        paragraphs: [
          "Effective capacity building pairs capability diagnosis with structured learning and managerial follow-through. By aligning Alisa Consulting's organisational design work with targeted human-development programmes delivered alongside The Becoming Institute, enterprises ensure people have both the skills and the systems required to perform.",
        ],
      },
    ],
  },
];
