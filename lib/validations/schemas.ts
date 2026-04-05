import { z } from "zod";

// ============================================
// Auth Schemas
// ============================================
export const signUpSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
  role: z.enum(["job_seeker", "recruiter"]),
});

export const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

// ============================================
// Job Seeker Schemas
// ============================================
export const jobSeekerProfileSchema = z.object({
  phone: z
    .string()
    .min(7, "Phone number is too short")
    .max(20, "Phone number is too long"),
  skills: z
    .array(z.string().min(1))
    .min(1, "At least one skill is required")
    .default([]),
  experience: z.coerce
    .number()
    .int()
    .min(0, "Experience cannot be negative")
    .max(50),
  designation: z.string().max(100).optional(),
  portfolio_url: z.string().url("Invalid URL").optional().or(z.literal("")),
  linkedin_url: z.string().url("Invalid URL").optional().or(z.literal("")),
});

// Resume form on homepage (simpler - no auth required)
export const resumeSubmissionSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .min(7, "Phone number is too short")
    .max(20, "Phone number is too long"),
  designation: z.string().max(100).optional(),
  honeypot: z.string().max(0, "Bot detected").optional(),
});

// ============================================
// Recruiter Schemas
// ============================================
export const recruiterProfileSchema = z.object({
  company_name: z.string().min(2, "Company name is required").max(200),
  company_website: z.string().url("Invalid URL").optional().or(z.literal("")),
  company_description: z.string().max(2000).optional(),
});

// Requirement form on homepage (simpler - no auth required)
export const requirementSubmissionSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .min(7, "Phone number is too short")
    .max(20, "Phone number is too long"),
  designation: z.string().max(100).optional(),
  details: z.string().min(1, "Please provide details").max(5000),
  honeypot: z.string().max(0, "Bot detected").optional(),
});

// ============================================
// Job Schemas
// ============================================
export const createJobSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(200),
  description: z.string().min(10, "Description is required"),
  location: z.string().min(2, "Location is required").max(200),
  job_type: z.enum(["full-time", "part-time", "contract", "remote"]),
  salary_min: z.coerce.number().int().min(0).optional(),
  salary_max: z.coerce.number().int().min(0).optional(),
  experience_required: z.coerce.number().int().min(0).max(50).optional(),
  skills_required: z.array(z.string().min(1)).default([]),
  candidates: z.string().max(200).optional(),
  employment_contract: z.string().max(200).optional(),
  work_location: z.string().max(200).optional(),
  registration_city: z.string().max(200).optional(),
});

export const updateJobStatusSchema = z.object({
  jobId: z.string().uuid(),
  status: z.enum(["approved", "rejected"]),
});

// ============================================
// Job Application Schema
// ============================================
export const jobApplicationSchema = z.object({
  job_id: z.string().uuid(),
  cover_letter: z.string().max(5000).optional(),
});

// ============================================
// Contact Schema
// ============================================
export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .min(7, "Phone number is too short")
    .max(20, "Phone number is too long"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(5000),
  honeypot: z.string().max(0, "Bot detected").optional(),
});

// ============================================
// File Upload Schema
// ============================================
const ACCEPTED_FILE_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export const fileUploadSchema = z.object({
  file: z
    .instanceof(File)
    .refine((file) => file.size <= MAX_FILE_SIZE, "File size must be under 5MB")
    .refine(
      (file) => ACCEPTED_FILE_TYPES.includes(file.type),
      "Only PDF, DOC, and DOCX files are accepted",
    ),
});

// Type exports
export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
export type JobSeekerProfileInput = z.infer<typeof jobSeekerProfileSchema>;
export type ResumeSubmissionInput = z.infer<typeof resumeSubmissionSchema>;
export type RecruiterProfileInput = z.infer<typeof recruiterProfileSchema>;
export type RequirementSubmissionInput = z.infer<
  typeof requirementSubmissionSchema
>;
export type CreateJobInput = z.infer<typeof createJobSchema>;
export type UpdateJobStatusInput = z.infer<typeof updateJobStatusSchema>;
export type JobApplicationInput = z.infer<typeof jobApplicationSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
