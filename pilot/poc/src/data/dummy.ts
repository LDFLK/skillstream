// ============================================================
// LMIS POC – Dummy Data (Sri Lanka Labour Market Intelligence)
// ============================================================

// --- KPI Summary ---
export const kpiSummary = {
  totalVacancies: 12_847,
  activeEmployers: 1_432,
  sectorsTracked: 24,
  skillsIdentified: 386,
  domesticVacancies: 8_214,
  overseasVacancies: 4_633,
  avgConfidence: 91.3,
  dataSourcesActive: 18,
  vacancyGrowthPct: 12.4,
  employerGrowthPct: 8.7,
  newVacanciesToday: 347,
  duplicatesRemovedToday: 89,
};

// --- Monthly Vacancy Trends (last 12 months) ---
export const monthlyTrends = [
  { month: "Mar 2025", total: 8_420, domestic: 5_610, overseas: 2_810 },
  { month: "Apr 2025", total: 8_890, domestic: 5_920, overseas: 2_970 },
  { month: "May 2025", total: 9_150, domestic: 6_100, overseas: 3_050 },
  { month: "Jun 2025", total: 9_540, domestic: 6_350, overseas: 3_190 },
  { month: "Jul 2025", total: 9_320, domestic: 6_210, overseas: 3_110 },
  { month: "Aug 2025", total: 9_870, domestic: 6_580, overseas: 3_290 },
  { month: "Sep 2025", total: 10_210, domestic: 6_810, overseas: 3_400 },
  { month: "Oct 2025", total: 10_680, domestic: 7_120, overseas: 3_560 },
  { month: "Nov 2025", total: 11_340, domestic: 7_560, overseas: 3_780 },
  { month: "Dec 2025", total: 11_020, domestic: 7_340, overseas: 3_680 },
  { month: "Jan 2026", total: 12_150, domestic: 8_100, overseas: 4_050 },
  { month: "Feb 2026", total: 12_847, domestic: 8_214, overseas: 4_633 },
];

// --- Sector Distribution ---
export const sectorData = [
  { sector: "IT & Software", vacancies: 2_840, growth: 18.5, avgSalary: 285_000, color: "#3b82f6" },
  { sector: "Tourism & Hospitality", vacancies: 1_920, growth: 14.2, avgSalary: 120_000, color: "#10b981" },
  { sector: "Manufacturing", vacancies: 1_650, growth: 6.8, avgSalary: 95_000, color: "#f59e0b" },
  { sector: "Healthcare", vacancies: 1_430, growth: 11.3, avgSalary: 180_000, color: "#ef4444" },
  { sector: "Education & Training", vacancies: 1_120, growth: 8.1, avgSalary: 110_000, color: "#8b5cf6" },
  { sector: "Construction", vacancies: 980, growth: 5.4, avgSalary: 85_000, color: "#f97316" },
  { sector: "Finance & Banking", vacancies: 870, growth: 9.6, avgSalary: 220_000, color: "#06b6d4" },
  { sector: "Agriculture", vacancies: 620, growth: -2.1, avgSalary: 65_000, color: "#84cc16" },
  { sector: "Logistics & Transport", vacancies: 540, growth: 7.2, avgSalary: 90_000, color: "#ec4899" },
  { sector: "Retail & Commerce", vacancies: 480, growth: 3.5, avgSalary: 78_000, color: "#6366f1" },
  { sector: "Apparel & Textiles", vacancies: 397, growth: -1.8, avgSalary: 72_000, color: "#14b8a6" },
];

// --- Regional Distribution (Sri Lanka Provinces) ---
export const regionalData = [
  { region: "Western Province", vacancies: 4_820, growth: 14.2, topSector: "IT & Software", share: 37.5 },
  { region: "Central Province", vacancies: 1_340, growth: 8.5, topSector: "Tourism & Hospitality", share: 10.4 },
  { region: "Southern Province", vacancies: 1_180, growth: 10.1, topSector: "Tourism & Hospitality", share: 9.2 },
  { region: "North Western Province", vacancies: 980, growth: 6.3, topSector: "Manufacturing", share: 7.6 },
  { region: "Northern Province", vacancies: 720, growth: 15.8, topSector: "Construction", share: 5.6 },
  { region: "Eastern Province", vacancies: 650, growth: 12.4, topSector: "Tourism & Hospitality", share: 5.1 },
  { region: "Sabaragamuwa Province", vacancies: 540, growth: 4.2, topSector: "Agriculture", share: 4.2 },
  { region: "Uva Province", vacancies: 420, growth: 3.8, topSector: "Agriculture", share: 3.3 },
  { region: "North Central Province", vacancies: 380, growth: 5.1, topSector: "Agriculture", share: 3.0 },
];

// --- Overseas Destinations ---
export const overseasData = [
  { country: "UAE", vacancies: 1_420, growth: 11.2, topSector: "Construction", flag: "🇦🇪" },
  { country: "Saudi Arabia", vacancies: 1_180, growth: 8.7, topSector: "Healthcare", flag: "🇸🇦" },
  { country: "Qatar", vacancies: 680, growth: 6.3, topSector: "Hospitality", flag: "🇶🇦" },
  { country: "Kuwait", vacancies: 420, growth: 4.1, topSector: "Domestic Work", flag: "🇰🇼" },
  { country: "South Korea", vacancies: 380, growth: 22.5, topSector: "Manufacturing", flag: "🇰🇷" },
  { country: "Japan", vacancies: 280, growth: 35.2, topSector: "IT & Software", flag: "🇯🇵" },
  { country: "Italy", vacancies: 150, growth: 12.8, topSector: "Agriculture", flag: "🇮🇹" },
  { country: "Malaysia", vacancies: 123, growth: -3.4, topSector: "Manufacturing", flag: "🇲🇾" },
];

// --- Top Skills in Demand ---
export const skillsData = [
  { skill: "Python", demand: 1_240, growth: 24.5, category: "Programming" },
  { skill: "JavaScript/TypeScript", demand: 1_180, growth: 18.2, category: "Programming" },
  { skill: "React / Next.js", demand: 920, growth: 28.1, category: "Frontend" },
  { skill: "Data Analysis", demand: 870, growth: 32.4, category: "Analytics" },
  { skill: "Project Management", demand: 810, growth: 12.1, category: "Management" },
  { skill: "Digital Marketing", demand: 780, growth: 21.6, category: "Marketing" },
  { skill: "Cloud Computing (AWS/Azure)", demand: 720, growth: 35.8, category: "Infrastructure" },
  { skill: "Machine Learning / AI", demand: 680, growth: 42.3, category: "AI/ML" },
  { skill: "Nursing & Patient Care", demand: 640, growth: 15.4, category: "Healthcare" },
  { skill: "Financial Accounting", demand: 590, growth: 6.8, category: "Finance" },
  { skill: "AutoCAD / BIM", demand: 480, growth: 11.2, category: "Engineering" },
  { skill: "DevOps / CI-CD", demand: 460, growth: 38.7, category: "Infrastructure" },
  { skill: "Hospitality Management", demand: 440, growth: 16.9, category: "Hospitality" },
  { skill: "Cybersecurity", demand: 420, growth: 45.1, category: "Security" },
  { skill: "Teaching / Training", demand: 380, growth: 8.3, category: "Education" },
  { skill: "SQL / Databases", demand: 370, growth: 14.6, category: "Data" },
  { skill: "Welding & Fabrication", demand: 350, growth: 5.2, category: "Skilled Trade" },
  { skill: "UI/UX Design", demand: 340, growth: 26.4, category: "Design" },
  { skill: "Mobile Development", demand: 310, growth: 19.8, category: "Programming" },
  { skill: "Electrical Systems", demand: 290, growth: 7.4, category: "Skilled Trade" },
];

// --- Skill Categories (aggregated) ---
export const skillCategories = [
  { category: "Programming", totalDemand: 3_650, skills: 8, avgGrowth: 22.1 },
  { category: "Analytics & Data", totalDemand: 1_830, skills: 5, avgGrowth: 28.4 },
  { category: "Infrastructure & Cloud", totalDemand: 1_180, skills: 3, avgGrowth: 37.3 },
  { category: "Management", totalDemand: 810, skills: 2, avgGrowth: 12.1 },
  { category: "Marketing & Sales", totalDemand: 780, skills: 3, avgGrowth: 18.2 },
  { category: "Healthcare", totalDemand: 740, skills: 4, avgGrowth: 14.2 },
  { category: "Engineering", totalDemand: 680, skills: 4, avgGrowth: 9.8 },
  { category: "Skilled Trades", totalDemand: 640, skills: 5, avgGrowth: 6.3 },
  { category: "Design & Creative", totalDemand: 520, skills: 3, avgGrowth: 22.8 },
  { category: "Security", totalDemand: 420, skills: 2, avgGrowth: 45.1 },
];

// --- Contract Type Distribution ---
export const contractTypes = [
  { type: "Full-Time", count: 7_820, share: 60.9 },
  { type: "Contract", count: 2_640, share: 20.5 },
  { type: "Part-Time", count: 1_280, share: 10.0 },
  { type: "Freelance", count: 720, share: 5.6 },
  { type: "Internship", count: 387, share: 3.0 },
];

// --- Seniority Distribution ---
export const seniorityData = [
  { level: "Entry Level", count: 3_850, share: 30.0 },
  { level: "Junior (1-3 yrs)", count: 3_210, share: 25.0 },
  { level: "Mid-Level (3-5 yrs)", count: 2_960, share: 23.0 },
  { level: "Senior (5-10 yrs)", count: 1_800, share: 14.0 },
  { level: "Lead / Manager", count: 780, share: 6.1 },
  { level: "Executive / Director", count: 247, share: 1.9 },
];

// --- Salary Band Distribution (LKR monthly) ---
export const salaryBands = [
  { band: "< 50K", count: 1_820, share: 14.2 },
  { band: "50K - 100K", count: 3_410, share: 26.5 },
  { band: "100K - 200K", count: 3_240, share: 25.2 },
  { band: "200K - 350K", count: 2_180, share: 17.0 },
  { band: "350K - 500K", count: 1_120, share: 8.7 },
  { band: "> 500K", count: 580, share: 4.5 },
  { band: "Not Stated", count: 497, share: 3.9 },
];

// --- Vacancy Listings (sample) ---
export interface Vacancy {
  id: string;
  title: string;
  company: string;
  sector: string;
  region: string;
  country: string;
  skills: string[];
  contractType: string;
  seniority: string;
  salaryRange: string;
  postedDate: string;
  source: string;
  status: "active" | "expired" | "filled";
  confidence: number;
}

export const vacancies: Vacancy[] = [
  {
    id: "V-2026-0001",
    title: "Senior Full-Stack Developer",
    company: "Virtusa (Pvt) Ltd",
    sector: "IT & Software",
    region: "Western Province",
    country: "Sri Lanka",
    skills: ["React", "Node.js", "TypeScript", "PostgreSQL"],
    contractType: "Full-Time",
    seniority: "Senior (5-10 yrs)",
    salaryRange: "LKR 450,000 - 600,000",
    postedDate: "2026-02-28",
    source: "topjobs.lk",
    status: "active",
    confidence: 96,
  },
  {
    id: "V-2026-0002",
    title: "Data Analyst",
    company: "Dialog Axiata PLC",
    sector: "IT & Software",
    region: "Western Province",
    country: "Sri Lanka",
    skills: ["Python", "SQL", "Power BI", "Data Analysis"],
    contractType: "Full-Time",
    seniority: "Mid-Level (3-5 yrs)",
    salaryRange: "LKR 250,000 - 350,000",
    postedDate: "2026-03-01",
    source: "linkedin.com",
    status: "active",
    confidence: 94,
  },
  {
    id: "V-2026-0003",
    title: "Registered Nurse",
    company: "Asiri Hospital Holdings",
    sector: "Healthcare",
    region: "Western Province",
    country: "Sri Lanka",
    skills: ["Nursing", "Patient Care", "Emergency Medicine"],
    contractType: "Full-Time",
    seniority: "Mid-Level (3-5 yrs)",
    salaryRange: "LKR 120,000 - 180,000",
    postedDate: "2026-03-02",
    source: "xpress.jobs",
    status: "active",
    confidence: 92,
  },
  {
    id: "V-2026-0004",
    title: "Hotel Operations Manager",
    company: "Cinnamon Hotels & Resorts",
    sector: "Tourism & Hospitality",
    region: "Southern Province",
    country: "Sri Lanka",
    skills: ["Hospitality Management", "Team Leadership", "Revenue Management"],
    contractType: "Full-Time",
    seniority: "Senior (5-10 yrs)",
    salaryRange: "LKR 280,000 - 400,000",
    postedDate: "2026-02-27",
    source: "topjobs.lk",
    status: "active",
    confidence: 97,
  },
  {
    id: "V-2026-0005",
    title: "Civil Engineer",
    company: "Access Engineering PLC",
    sector: "Construction",
    region: "Northern Province",
    country: "Sri Lanka",
    skills: ["AutoCAD", "Structural Design", "Project Management"],
    contractType: "Contract",
    seniority: "Mid-Level (3-5 yrs)",
    salaryRange: "LKR 180,000 - 250,000",
    postedDate: "2026-03-01",
    source: "employer portal",
    status: "active",
    confidence: 95,
  },
  {
    id: "V-2026-0006",
    title: "Machine Learning Engineer",
    company: "WSO2 Lanka (Pvt) Ltd",
    sector: "IT & Software",
    region: "Western Province",
    country: "Sri Lanka",
    skills: ["Python", "TensorFlow", "Machine Learning", "NLP"],
    contractType: "Full-Time",
    seniority: "Senior (5-10 yrs)",
    salaryRange: "LKR 500,000 - 750,000",
    postedDate: "2026-02-25",
    source: "linkedin.com",
    status: "active",
    confidence: 93,
  },
  {
    id: "V-2026-0007",
    title: "Construction Foreman",
    company: "Al Habtoor Group",
    sector: "Construction",
    region: "Dubai",
    country: "UAE",
    skills: ["Welding", "Blueprint Reading", "Safety Management"],
    contractType: "Contract",
    seniority: "Mid-Level (3-5 yrs)",
    salaryRange: "AED 4,500 - 6,000/mo",
    postedDate: "2026-02-26",
    source: "slbfe.lk",
    status: "active",
    confidence: 88,
  },
  {
    id: "V-2026-0008",
    title: "Staff Nurse",
    company: "King Fahd Hospital",
    sector: "Healthcare",
    region: "Riyadh",
    country: "Saudi Arabia",
    skills: ["Nursing", "ICU Care", "Arabic (basic)"],
    contractType: "Full-Time",
    seniority: "Mid-Level (3-5 yrs)",
    salaryRange: "SAR 7,000 - 9,500/mo",
    postedDate: "2026-03-01",
    source: "slbfe.lk",
    status: "active",
    confidence: 91,
  },
  {
    id: "V-2026-0009",
    title: "Digital Marketing Executive",
    company: "MAS Holdings",
    sector: "Apparel & Textiles",
    region: "Western Province",
    country: "Sri Lanka",
    skills: ["Digital Marketing", "SEO", "Social Media", "Google Analytics"],
    contractType: "Full-Time",
    seniority: "Junior (1-3 yrs)",
    salaryRange: "LKR 100,000 - 150,000",
    postedDate: "2026-03-02",
    source: "topjobs.lk",
    status: "active",
    confidence: 96,
  },
  {
    id: "V-2026-0010",
    title: "Agricultural Technician",
    company: "CIC Agri Business",
    sector: "Agriculture",
    region: "North Central Province",
    country: "Sri Lanka",
    skills: ["Crop Science", "Irrigation", "Pest Management"],
    contractType: "Full-Time",
    seniority: "Entry Level",
    salaryRange: "LKR 55,000 - 75,000",
    postedDate: "2026-02-28",
    source: "newspaper",
    status: "active",
    confidence: 85,
  },
  {
    id: "V-2026-0011",
    title: "DevOps Engineer",
    company: "Sysco LABS Sri Lanka",
    sector: "IT & Software",
    region: "Western Province",
    country: "Sri Lanka",
    skills: ["Docker", "Kubernetes", "AWS", "CI/CD", "Terraform"],
    contractType: "Full-Time",
    seniority: "Senior (5-10 yrs)",
    salaryRange: "LKR 550,000 - 800,000",
    postedDate: "2026-03-03",
    source: "linkedin.com",
    status: "active",
    confidence: 95,
  },
  {
    id: "V-2026-0012",
    title: "Factory Worker – Electronics Assembly",
    company: "Samsung Electronics Co.",
    sector: "Manufacturing",
    region: "Gyeonggi-do",
    country: "South Korea",
    skills: ["Electronics Assembly", "Quality Inspection"],
    contractType: "Contract",
    seniority: "Entry Level",
    salaryRange: "KRW 2,200,000/mo",
    postedDate: "2026-02-20",
    source: "slbfe.lk",
    status: "active",
    confidence: 87,
  },
  {
    id: "V-2026-0013",
    title: "Accounting Manager",
    company: "John Keells Holdings",
    sector: "Finance & Banking",
    region: "Western Province",
    country: "Sri Lanka",
    skills: ["Financial Accounting", "IFRS", "SAP", "Team Management"],
    contractType: "Full-Time",
    seniority: "Lead / Manager",
    salaryRange: "LKR 350,000 - 500,000",
    postedDate: "2026-03-01",
    source: "topjobs.lk",
    status: "active",
    confidence: 98,
  },
  {
    id: "V-2026-0014",
    title: "Sous Chef",
    company: "Shangri-La Colombo",
    sector: "Tourism & Hospitality",
    region: "Western Province",
    country: "Sri Lanka",
    skills: ["Culinary Arts", "Kitchen Management", "Food Safety"],
    contractType: "Full-Time",
    seniority: "Mid-Level (3-5 yrs)",
    salaryRange: "LKR 150,000 - 220,000",
    postedDate: "2026-02-24",
    source: "employer portal",
    status: "active",
    confidence: 94,
  },
  {
    id: "V-2026-0015",
    title: "QA Automation Engineer",
    company: "IFS R&D International",
    sector: "IT & Software",
    region: "Western Province",
    country: "Sri Lanka",
    skills: ["Selenium", "Java", "Test Automation", "Agile"],
    contractType: "Full-Time",
    seniority: "Mid-Level (3-5 yrs)",
    salaryRange: "LKR 300,000 - 420,000",
    postedDate: "2026-03-02",
    source: "linkedin.com",
    status: "active",
    confidence: 95,
  },
];

// --- Agent Run History ---
export interface AgentRun {
  id: string;
  timestamp: string;
  source: string;
  recordsCollected: number;
  duplicatesFound: number;
  piiRedacted: number;
  lowConfidence: number;
  errors: number;
  status: "success" | "partial" | "failed";
  duration: string;
}

export const agentRuns: AgentRun[] = [
  { id: "AR-0148", timestamp: "2026-03-04 06:00", source: "topjobs.lk", recordsCollected: 142, duplicatesFound: 18, piiRedacted: 3, lowConfidence: 7, errors: 0, status: "success", duration: "2m 34s" },
  { id: "AR-0147", timestamp: "2026-03-04 06:00", source: "linkedin.com", recordsCollected: 89, duplicatesFound: 12, piiRedacted: 1, lowConfidence: 4, errors: 0, status: "success", duration: "3m 12s" },
  { id: "AR-0146", timestamp: "2026-03-04 06:00", source: "xpress.jobs", recordsCollected: 67, duplicatesFound: 9, piiRedacted: 2, lowConfidence: 5, errors: 0, status: "success", duration: "1m 48s" },
  { id: "AR-0145", timestamp: "2026-03-04 06:00", source: "slbfe.lk", recordsCollected: 34, duplicatesFound: 4, piiRedacted: 0, lowConfidence: 2, errors: 0, status: "success", duration: "1m 15s" },
  { id: "AR-0144", timestamp: "2026-03-04 06:00", source: "newspaper scans", recordsCollected: 15, duplicatesFound: 3, piiRedacted: 5, lowConfidence: 8, errors: 1, status: "partial", duration: "4m 02s" },
  { id: "AR-0143", timestamp: "2026-03-03 18:00", source: "topjobs.lk", recordsCollected: 128, duplicatesFound: 15, piiRedacted: 2, lowConfidence: 6, errors: 0, status: "success", duration: "2m 22s" },
  { id: "AR-0142", timestamp: "2026-03-03 18:00", source: "linkedin.com", recordsCollected: 76, duplicatesFound: 8, piiRedacted: 0, lowConfidence: 3, errors: 0, status: "success", duration: "2m 58s" },
  { id: "AR-0141", timestamp: "2026-03-03 18:00", source: "employer portal", recordsCollected: 23, duplicatesFound: 1, piiRedacted: 0, lowConfidence: 0, errors: 0, status: "success", duration: "0m 42s" },
  { id: "AR-0140", timestamp: "2026-03-03 12:00", source: "topjobs.lk", recordsCollected: 0, duplicatesFound: 0, piiRedacted: 0, lowConfidence: 0, errors: 3, status: "failed", duration: "0m 08s" },
  { id: "AR-0139", timestamp: "2026-03-03 06:00", source: "topjobs.lk", recordsCollected: 135, duplicatesFound: 21, piiRedacted: 4, lowConfidence: 9, errors: 0, status: "success", duration: "2m 45s" },
];

// --- Data Sources ---
export const dataSources = [
  { name: "topjobs.lk", type: "Job Portal", status: "active" as const, lastCrawl: "2026-03-04 06:00", records: 4_280, reliability: 97 },
  { name: "linkedin.com", type: "Job Portal", status: "active" as const, lastCrawl: "2026-03-04 06:00", records: 2_840, reliability: 94 },
  { name: "xpress.jobs", type: "Job Portal", status: "active" as const, lastCrawl: "2026-03-04 06:00", records: 1_620, reliability: 92 },
  { name: "slbfe.lk", type: "Government", status: "active" as const, lastCrawl: "2026-03-04 06:00", records: 1_890, reliability: 96 },
  { name: "employer portal", type: "Direct Feed", status: "active" as const, lastCrawl: "2026-03-04 06:00", records: 980, reliability: 99 },
  { name: "newspaper scans", type: "Print Media", status: "active" as const, lastCrawl: "2026-03-04 06:00", records: 420, reliability: 82 },
  { name: "ikman.lk", type: "Classifieds", status: "active" as const, lastCrawl: "2026-03-03 18:00", records: 380, reliability: 78 },
  { name: "roar.media/jobs", type: "Job Portal", status: "inactive" as const, lastCrawl: "2026-02-28 06:00", records: 210, reliability: 85 },
];

// --- Forecasting Data ---
export const forecastData = [
  { month: "Mar 2026", actual: 12_847, forecast: null, lower: null, upper: null },
  { month: "Apr 2026", actual: null, forecast: 13_420, lower: 12_800, upper: 14_040 },
  { month: "May 2026", actual: null, forecast: 13_890, lower: 13_100, upper: 14_680 },
  { month: "Jun 2026", actual: null, forecast: 14_350, lower: 13_350, upper: 15_350 },
  { month: "Jul 2026", actual: null, forecast: 14_120, lower: 12_980, upper: 15_260 },
  { month: "Aug 2026", actual: null, forecast: 14_780, lower: 13_400, upper: 16_160 },
  { month: "Sep 2026", actual: null, forecast: 15_200, lower: 13_680, upper: 16_720 },
];

export const sectorForecasts = [
  { sector: "IT & Software", current: 2_840, forecast3m: 3_280, forecast6m: 3_650, trend: "rising" as const },
  { sector: "Tourism & Hospitality", current: 1_920, forecast3m: 2_310, forecast6m: 2_680, trend: "rising" as const },
  { sector: "Healthcare", current: 1_430, forecast3m: 1_580, forecast6m: 1_720, trend: "rising" as const },
  { sector: "Manufacturing", current: 1_650, forecast3m: 1_710, forecast6m: 1_780, trend: "stable" as const },
  { sector: "Construction", current: 980, forecast3m: 1_050, forecast6m: 1_120, trend: "rising" as const },
  { sector: "Agriculture", current: 620, forecast3m: 590, forecast6m: 560, trend: "declining" as const },
  { sector: "Apparel & Textiles", current: 397, forecast3m: 380, forecast6m: 350, trend: "declining" as const },
];

// --- Anomaly Alerts ---
export const anomalyAlerts = [
  { id: 1, date: "2026-03-03", type: "surge" as const, severity: "high" as const, message: "IT & Software vacancies up 32% in Western Province (week-over-week)", sector: "IT & Software", acknowledged: false },
  { id: 2, date: "2026-03-02", type: "surge" as const, severity: "medium" as const, message: "Tourism roles in Southern Province up 18% — seasonal pattern detected", sector: "Tourism & Hospitality", acknowledged: true },
  { id: 3, date: "2026-03-01", type: "decline" as const, severity: "medium" as const, message: "Apparel sector vacancies declining for 3rd consecutive month (-8.2%)", sector: "Apparel & Textiles", acknowledged: false },
  { id: 4, date: "2026-02-28", type: "new_signal" as const, severity: "low" as const, message: "New skill cluster emerging: 'Prompt Engineering' — 45 mentions in last 7 days", sector: "IT & Software", acknowledged: true },
  { id: 5, date: "2026-02-27", type: "surge" as const, severity: "high" as const, message: "Japan overseas demand up 35% — new EPS visa quota announced", sector: "Manufacturing", acknowledged: true },
];

// --- Audit Log (sample) ---
export const auditLog = [
  { id: 1, timestamp: "2026-03-04 08:12", user: "admin@tvec.gov.lk", action: "LOGIN", detail: "Admin login from 192.168.1.45", ip: "192.168.1.45" },
  { id: 2, timestamp: "2026-03-04 08:15", user: "admin@tvec.gov.lk", action: "EXPORT", detail: "Exported vacancy report (CSV) — Western Province, Feb 2026", ip: "192.168.1.45" },
  { id: 3, timestamp: "2026-03-04 07:30", user: "analyst@tvec.gov.lk", action: "VIEW", detail: "Accessed Skills Demand dashboard", ip: "192.168.1.52" },
  { id: 4, timestamp: "2026-03-04 06:00", user: "system", action: "AGENT_RUN", detail: "Scheduled agent run completed — 347 records collected across 5 sources", ip: "10.0.0.1" },
  { id: 5, timestamp: "2026-03-03 22:10", user: "employer@mas.lk", action: "CREATE", detail: "New vacancy posted: Digital Marketing Executive (V-2026-0009)", ip: "203.115.26.12" },
  { id: 6, timestamp: "2026-03-03 18:00", user: "system", action: "AGENT_RUN", detail: "Scheduled agent run completed — 227 records collected across 3 sources", ip: "10.0.0.1" },
  { id: 7, timestamp: "2026-03-03 16:45", user: "admin@tvec.gov.lk", action: "CONFIG", detail: "Updated data retention policy: 24 months → 36 months", ip: "192.168.1.45" },
  { id: 8, timestamp: "2026-03-03 14:20", user: "analyst@tvec.gov.lk", action: "EXPORT", detail: "Exported sector trend report (PDF) — All sectors, Q4 2025", ip: "192.168.1.52" },
];

// --- Users (admin view) ---
export const users = [
  { id: 1, name: "Senthuran K.", email: "senthuran@tvec.gov.lk", role: "Super Admin", status: "active" as const, lastLogin: "2026-03-04 08:12" },
  { id: 2, name: "Kumari W.", email: "kumari@tvec.gov.lk", role: "Admin", status: "active" as const, lastLogin: "2026-03-04 07:45" },
  { id: 3, name: "Rajan P.", email: "analyst@tvec.gov.lk", role: "Analyst", status: "active" as const, lastLogin: "2026-03-04 07:30" },
  { id: 4, name: "Nimal S.", email: "nimal@tvec.gov.lk", role: "Analyst", status: "active" as const, lastLogin: "2026-03-03 09:15" },
  { id: 5, name: "Fathima R.", email: "employer@mas.lk", role: "Employer", status: "active" as const, lastLogin: "2026-03-03 22:10" },
  { id: 6, name: "Dinesh J.", email: "partner@dol.gov.lk", role: "Partner (Read-Only)", status: "active" as const, lastLogin: "2026-03-02 11:20" },
  { id: 7, name: "Chamara L.", email: "chamara@tvec.gov.lk", role: "Admin", status: "inactive" as const, lastLogin: "2026-02-15 10:30" },
];

// --- Emerging roles ---
export const emergingRoles = [
  { title: "Prompt Engineer", mentions: 45, weeklyGrowth: 120, sector: "IT & Software" },
  { title: "AI Ethics Specialist", mentions: 18, weeklyGrowth: 85, sector: "IT & Software" },
  { title: "Sustainability Analyst", mentions: 32, weeklyGrowth: 45, sector: "Finance & Banking" },
  { title: "Drone Operator", mentions: 24, weeklyGrowth: 62, sector: "Agriculture" },
  { title: "EV Technician", mentions: 15, weeklyGrowth: 78, sector: "Manufacturing" },
  { title: "Telemedicine Coordinator", mentions: 21, weeklyGrowth: 38, sector: "Healthcare" },
];
