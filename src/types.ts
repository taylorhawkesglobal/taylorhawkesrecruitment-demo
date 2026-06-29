export type SectorType = 'Finance' | 'CPA' | 'Legal';

export interface Job {
  id: string;
  title: string;
  location: string;
  salary: string;
  sector: SectorType;
  type: string; // e.g., "Permanent / Full-Time" or "Retained Partner"
  description: string;
  requirements: string[];
  postedDate: string;
  referenceCode: string;
}

export interface ApplicationForm {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  currentCompany: string;
  executiveSummary: string;
}
