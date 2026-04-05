export type UserRole = "job_seeker" | "recruiter" | "admin";

export type JobType = "full-time" | "part-time" | "contract" | "remote";

export type JobStatus = "pending" | "approved" | "rejected";

export type ApplicationStatus = "applied" | "shortlisted" | "rejected";

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
  avatar_url: string | null;
  is_blacklisted: boolean;
  created_at: string;
}

export interface JobSeeker {
  id: string;
  user_id: string;
  phone: string;
  skills: string[];
  experience: number;
  resume_url: string | null;
  portfolio_url: string | null;
  linkedin_url: string | null;
  designation: string | null;
  created_at: string;
}

export interface Recruiter {
  id: string;
  user_id: string;
  company_name: string;
  company_website: string | null;
  company_description: string | null;
  company_logo_url: string | null;
  is_blacklisted: boolean;
  created_at: string;
}

export interface Job {
  id: string;
  recruiter_id: string;
  title: string;
  slug: string;
  description: string; // Rich text JSON from Tiptap
  location: string;
  job_type: JobType;
  salary_min: number | null;
  salary_max: number | null;
  experience_required: number | null;
  skills_required: string[];
  candidates: string | null;
  employment_contract: string | null;
  work_location: string | null;
  registration_city: string | null;
  status: JobStatus;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface JobApplication {
  id: string;
  job_id: string;
  user_id: string;
  resume_url: string;
  cover_letter: string | null;
  status: ApplicationStatus;
  viewed_at: string | null;
  rejection_message: string | null;
  created_at: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  created_at: string;
}

export interface ResumeSubmission {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  designation: string | null;
  resume_url: string | null;
  status: JobStatus;
  created_at: string;
}

export interface RequirementSubmission {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  designation: string | null;
  details: string | null;
  status: JobStatus;
  created_at: string;
}

// Extended types with relations
export interface JobWithRecruiter extends Job {
  recruiter: Recruiter & { profile: Profile };
}

export interface ApplicationWithJob extends JobApplication {
  job: Job;
}

export interface ApplicationWithUser extends JobApplication {
  profile: Profile;
  job_seeker: JobSeeker;
}
