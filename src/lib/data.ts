export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  province: string;
  salary_range: string;
  closing_date: string;
  reference_number: string;
  description: string;
  responsibilities: string;
  requirements: string;
  employment_type: string;
  status: string;
  created_date: string;
}

export interface SavedJob {
  id: string;
  job_id: string;
  job_title: string;
  department: string;
  closing_date: string;
  created_date: string;
}

export interface Application {
  id: string;
  job_id: string;
  job_title: string;
  full_name: string;
  id_number: string;
  email: string;
  phone: string;
  address: string;
  gender: string;
  race: string;
  disability: string;
  current_employer: string;
  current_position: string;
  years_experience: number;
  highest_qualification: string;
  institution: string;
  year_completed: string;
  additional_qualifications: string;
  declaration_accepted: boolean;
  tracking_code: string;
  status: string;
  created_date: string;
}

const STORAGE_KEYS = {
  jobs: "portal_jobs",
  savedJobs: "portal_saved_jobs",
  applications: "portal_applications",
  seedVersion: "portal_seed_version",
} as const;

const SEED_VERSION = "1";

const SEED_JOBS: Job[] = [
  {
    id: "1",
    title: "Safety Officer (Occupational Health & Safety)",
    department: "Labour",
    location: "Pretoria",
    province: "Gauteng",
    salary_range: "R350,000 - R450,000 p.a.",
    closing_date: new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0],
    reference_number: "DEL-2026/001",
    description: "The Department of Employment and Labour seeks a qualified Safety Officer to enforce compliance with the Occupational Health and Safety Act across workplaces in Gauteng.",
    responsibilities: "Conduct workplace inspections to ensure OHS compliance\nIssue compliance orders and notices\nInvestigate workplace accidents and incidents\nProvide technical guidance to employers and employees\nPrepare detailed inspection reports\nParticipate in awareness campaigns",
    requirements: "National Diploma in Safety Management or equivalent\nValid OHS Act registration with SAIOSH\nMinimum 3 years experience in OHS enforcement\nValid driver's license\nComputer literacy\nGood communication and report writing skills",
    employment_type: "Permanent",
    status: "Active",
    created_date: new Date(Date.now() - 5 * 86400000).toISOString(),
  },
  {
    id: "2",
    title: "Labour Inspector (Employment Standards)",
    department: "Labour",
    location: "Cape Town",
    province: "Western Cape",
    salary_range: "R320,000 - R420,000 p.a.",
    closing_date: new Date(Date.now() + 25 * 86400000).toISOString().split("T")[0],
    reference_number: "DEL-2026/002",
    description: "Conduct inspections to ensure compliance with the Basic Conditions of Employment Act, National Minimum Wage Act, and Employment Equity Act.",
    responsibilities: "Inspect workplaces for compliance with labour legislation\nInvestigate complaints of non-compliance\nFacilitate dispute resolution between parties\nMaintain accurate records of inspections\nProvide education on labour rights and obligations",
    requirements: "Degree/Diploma in Labour Law or related field\nKnowledge of South African labour legislation\n2+ years experience in labour inspection or related role\nValid driver's license\nAbility to work independently",
    employment_type: "Permanent",
    status: "Active",
    created_date: new Date(Date.now() - 3 * 86400000).toISOString(),
  },
  {
    id: "3",
    title: "Public Employment Services Coordinator",
    department: "Labour",
    location: "Durban",
    province: "KwaZulu-Natal",
    salary_range: "R400,000 - R520,000 p.a.",
    closing_date: new Date(Date.now() + 45 * 86400000).toISOString().split("T")[0],
    reference_number: "DEL-2026/003",
    description: "Coordinate public employment services including registration of work seekers, registration of vacancies, and facilitation of employment matching.",
    responsibilities: "Manage the local labour centre's employment services\nRegister work seekers and employers\nFacilitate job matching and placement\nOrganise career counselling sessions\nCompile monthly statistical reports\nLiaise with stakeholders",
    requirements: "Bachelor's degree in Social Sciences or related\n5+ years experience in employment services\nUnderstanding of labour market dynamics\nStrong organisational and leadership skills\nProficiency in at least two official languages",
    employment_type: "Permanent",
    status: "Active",
    created_date: new Date(Date.now() - 7 * 86400000).toISOString(),
  },
  {
    id: "4",
    title: "Admin Clerk (Registry Services)",
    department: "Labour",
    location: "Bloemfontein",
    province: "Free State",
    salary_range: "R180,000 - R250,000 p.a.",
    closing_date: new Date(Date.now() + 15 * 86400000).toISOString().split("T")[0],
    reference_number: "DEL-2026/004",
    description: "Provide registry and administrative support services to the Free State regional office.",
    responsibilities: "Manage incoming and outgoing correspondence\nMaintain filing and record-keeping systems\nHandle telephonic and walk-in enquiries\nCapture data accurately on departmental systems\nAssist with general office administration",
    requirements: "Grade 12 certificate\nComputer literacy (MS Office)\n1-2 years administrative experience\nGood communication skills\nAbility to work under pressure",
    employment_type: "Permanent",
    status: "Active",
    created_date: new Date(Date.now() - 2 * 86400000).toISOString(),
  },
  {
    id: "5",
    title: "Chief Director: Inspection and Enforcement",
    department: "Labour",
    location: "Pretoria",
    province: "Gauteng",
    salary_range: "R1,200,000 - R1,500,000 p.a.",
    closing_date: new Date(Date.now() + 60 * 86400000).toISOString().split("T")[0],
    reference_number: "DEL-2026/005",
    description: "Provide strategic leadership to the inspection and enforcement services nationally. This is a SMS-level position.",
    responsibilities: "Develop and implement inspection strategies\nOversee national compliance enforcement programmes\nManage senior staff and regional coordination\nReport to Parliament on enforcement activities\nEngage with social partners on policy matters",
    requirements: "Postgraduate degree in Law or related field\n10+ years senior management experience\nExtensive knowledge of labour legislation\nProven strategic leadership abilities\nSMS pre-entry certificate required",
    employment_type: "Permanent",
    status: "Active",
    created_date: new Date(Date.now() - 10 * 86400000).toISOString(),
  },
  {
    id: "6",
    title: "Internship: Human Resources Management",
    department: "Labour",
    location: "Pretoria",
    province: "Gauteng",
    salary_range: "Stipend of R7,000 per month",
    closing_date: new Date(Date.now() + 20 * 86400000).toISOString().split("T")[0],
    reference_number: "DEL-2026/006",
    description: "The Department offers a 24-month internship programme for unemployed graduates to gain practical work experience in HR.",
    responsibilities: "Assist with recruitment and selection processes\nMaintain personnel records\nSupport payroll administration\nAssist with employee wellness programmes\nParticipate in HR projects",
    requirements: "Degree/Diploma in HR Management or related\nMust be an unemployed graduate aged 18-35\nNo prior work experience required\nBasic computer skills\nWillingness to learn",
    employment_type: "Internship",
    status: "Active",
    created_date: new Date(Date.now() - 1 * 86400000).toISOString(),
  },
];

const isBrowser = (): boolean => typeof window !== "undefined";

function readStore<T>(key: string): T[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function writeStore<T>(key: string, items: T[]): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // ignore quota / serialization errors
  }
}

function ensureSeeded(): void {
  if (!isBrowser()) return;
  const version = window.localStorage.getItem(STORAGE_KEYS.seedVersion);
  if (version === SEED_VERSION) return;
  writeStore(STORAGE_KEYS.jobs, SEED_JOBS);
  writeStore(STORAGE_KEYS.savedJobs, []);
  writeStore(STORAGE_KEYS.applications, []);
  window.localStorage.setItem(STORAGE_KEYS.seedVersion, SEED_VERSION);
}

function getJobs(): Job[] {
  ensureSeeded();
  return readStore<Job>(STORAGE_KEYS.jobs);
}

function setJobs(items: Job[]): void {
  writeStore(STORAGE_KEYS.jobs, items);
}

function getSavedJobs(): SavedJob[] {
  ensureSeeded();
  return readStore<SavedJob>(STORAGE_KEYS.savedJobs);
}

function setSavedJobs(items: SavedJob[]): void {
  writeStore(STORAGE_KEYS.savedJobs, items);
}

function getApplications(): Application[] {
  ensureSeeded();
  return readStore<Application>(STORAGE_KEYS.applications);
}

function setApplications(items: Application[]): void {
  writeStore(STORAGE_KEYS.applications, items);
}

function genId(prefix = "id"): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function sortBy<T>(items: T[], sort: string): T[] {
  const copy = [...items];
  if (sort.startsWith("-")) {
    const field = sort.slice(1) as keyof T;
    copy.sort((a, b) => (b[field] > a[field] ? 1 : b[field] < a[field] ? -1 : 0));
  } else {
    const field = sort as keyof T;
    copy.sort((a, b) => (a[field] > b[field] ? 1 : a[field] < b[field] ? -1 : 0));
  }
  return copy;
}

function delay(ms = 200): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

export const db = {
  Job: {
    async list(sort = "-created_date", _limit = 100): Promise<Job[]> {
      await delay();
      const sorted = sortBy(getJobs(), sort);
      return sorted.slice(0, _limit);
    },
    async get(id: string | number): Promise<Job | undefined> {
      await delay();
      return getJobs().find((j) => j.id === String(id));
    },
    async create(data: Partial<Job>): Promise<Job> {
      await delay();
      const newJob: Job = {
        id: genId("job"),
        title: data.title || "",
        department: data.department || "Labour",
        location: data.location || "",
        province: data.province || "",
        salary_range: data.salary_range || "",
        closing_date: data.closing_date || "",
        reference_number: data.reference_number || "",
        description: data.description || "",
        responsibilities: data.responsibilities || "",
        requirements: data.requirements || "",
        employment_type: data.employment_type || "Permanent",
        status: data.status || "Active",
        created_date: new Date().toISOString(),
      };
      const items = getJobs();
      items.unshift(newJob);
      setJobs(items);
      return newJob;
    },
    async update(id: string | number, data: Partial<Job>): Promise<Job | undefined> {
      await delay();
      const items = getJobs();
      const idx = items.findIndex((j) => j.id === String(id));
      if (idx === -1) return undefined;
      items[idx] = { ...items[idx], ...data };
      setJobs(items);
      return items[idx];
    },
    async delete(id: string | number): Promise<void> {
      await delay();
      const items = getJobs();
      const idx = items.findIndex((j) => j.id === String(id));
      if (idx !== -1) {
        items.splice(idx, 1);
        setJobs(items);
      }
    },
  },

  SavedJob: {
    async list(sort = "-created_date", _limit = 50): Promise<SavedJob[]> {
      await delay();
      const sorted = sortBy(getSavedJobs(), sort);
      return sorted.slice(0, _limit);
    },
    async create(data: Partial<SavedJob>): Promise<SavedJob> {
      await delay();
      const newItem: SavedJob = {
        id: genId("saved"),
        job_id: data.job_id || "",
        job_title: data.job_title || "",
        department: data.department || "",
        closing_date: data.closing_date || "",
        created_date: new Date().toISOString(),
      };
      const items = getSavedJobs();
      items.unshift(newItem);
      setSavedJobs(items);
      return newItem;
    },
    async delete(id: string | number): Promise<void> {
      await delay();
      const items = getSavedJobs();
      const idx = items.findIndex((s) => s.id === String(id));
      if (idx !== -1) {
        items.splice(idx, 1);
        setSavedJobs(items);
      }
    },
  },

  Application: {
    async list(sort = "-created_date", _limit = 100): Promise<Application[]> {
      await delay();
      const sorted = sortBy(getApplications(), sort);
      return sorted.slice(0, _limit);
    },
    async create(data: Partial<Application>): Promise<Application> {
      await delay();
      const newApp: Application = {
        id: genId("app"),
        job_id: data.job_id || "",
        job_title: data.job_title || "",
        full_name: data.full_name || "",
        id_number: data.id_number || "",
        email: data.email || "",
        phone: data.phone || "",
        address: data.address || "",
        gender: data.gender || "",
        race: data.race || "",
        disability: data.disability || "No",
        current_employer: data.current_employer || "",
        current_position: data.current_position || "",
        years_experience: data.years_experience || 0,
        highest_qualification: data.highest_qualification || "",
        institution: data.institution || "",
        year_completed: data.year_completed || "",
        additional_qualifications: data.additional_qualifications || "",
        declaration_accepted: data.declaration_accepted || false,
        tracking_code: data.tracking_code || "",
        status: data.status || "Received",
        created_date: new Date().toISOString(),
      };
      const items = getApplications();
      items.unshift(newApp);
      setApplications(items);
      return newApp;
    },
    async filter(query: Partial<Record<string, string>>): Promise<Application[]> {
      await delay();
      return getApplications().filter((app) => {
        return Object.entries(query).every(([key, value]) => {
          return (app as unknown as Record<string, unknown>)[key] === value;
        });
      });
    },
  },
};
