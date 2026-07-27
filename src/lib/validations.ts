import { z } from "zod";

// ─── Public Form Schemas ────────────────────────────────────

export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  category: z.string().min(1, "Please select a category"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export const consultationFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  serviceType: z.string().min(1, "Please select a service type"),
  preferredDate: z.string().optional(),
  message: z.string().min(10, "Please describe your needs"),
});

export const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

export const careerApplicationSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  position: z.string().min(1, "Please select a position"),
  coverLetter: z.string().optional(),
  experience: z.string().optional(),
  education: z.string().optional(),
  portfolioUrl: z.string().url("Please enter a valid URL").optional().or(z.literal("")),
});

export const emergencyReportSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(5, "Please enter a valid phone number"),
  organization: z.string().min(2, "Organization name is required"),
  category: z.string().optional(),
  description: z.string().min(10, "Please describe the incident"),
});

export const quoteRequestSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  service: z.string().min(1, "Please select a service"),
  message: z.string().optional(),
});

// ─── Auth Schemas ───────────────────────────────────────────

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
  company: z.string().optional(),
  phone: z.string().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

// ─── Admin / CMS Schemas ───────────────────────────────────

export const blogPostSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  slug: z.string().min(3, "Slug must be at least 3 characters").regex(/^[a-z0-9-]+$/, "Slug must be lowercase with hyphens only"),
  excerpt: z.string().min(20, "Excerpt must be at least 20 characters"),
  content: z.string().min(100, "Content must be at least 100 characters"),
  category: z.string().min(1, "Please select a category"),
  tags: z.array(z.string()).default([]),
  coverImage: z.string().url().optional().or(z.literal("")),
  published: z.boolean().default(false),
  featured: z.boolean().default(false),
  readTime: z.string().optional(),
});

export const consultationUpdateSchema = z.object({
  status: z.enum(["NEW", "REVIEWING", "RESPONDED", "CLOSED"]),
  notes: z.string().optional(),
  scheduledAt: z.string().optional(),
});

export const applicationUpdateSchema = z.object({
  status: z.enum(["RECEIVED", "SCREENING", "INTERVIEW", "OFFERED", "REJECTED", "CLOSED"]).optional(),
  recruitmentStage: z.enum(["APPLIED", "SCREENING", "INTERVIEW", "OFFERED", "HIRED", "REJECTED"]).optional(),
  interviewNotes: z.string().optional(),
  notes: z.string().optional(),
});

// ─── Support Ticket Schemas ─────────────────────────────────

export const supportTicketSchema = z.object({
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  category: z.string().min(1, "Please select a category"),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"]).default("MEDIUM"),
});

export const ticketReplySchema = z.object({
  content: z.string().min(5, "Reply must be at least 5 characters"),
});

// ─── Employee Portal Schemas ────────────────────────────────

export const timesheetSchema = z.object({
  date: z.string().min(1, "Date is required"),
  hours: z.coerce.number().min(0.25, "Hours must be at least 0.25").max(24, "Hours cannot exceed 24"),
  projectId: z.string().optional().or(z.literal("")),
  notes: z.string().optional(),
});

export const leaveRequestSchema = z.object({
  type: z.enum(["ANNUAL", "SICK", "UNPAID", "MATERNITY", "PATERNITY", "OTHER"]),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  reason: z.string().optional(),
}).refine((data) => new Date(data.endDate) >= new Date(data.startDate), {
  message: "End date must be on or after start date",
  path: ["endDate"],
});

export const attendanceClockSchema = z.object({
  action: z.enum(["CLOCK_IN", "CLOCK_OUT"]),
});

// ─── CRM Schemas ────────────────────────────────────────────

export const companySchema = z.object({
  name: z.string().min(2, "Company name must be at least 2 characters"),
  industry: z.string().optional(),
  website: z.string().url("Please enter a valid URL").optional().or(z.literal("")),
  phone: z.string().optional(),
  address: z.string().optional(),
  notes: z.string().optional(),
});

export const leadSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address").optional().or(z.literal("")),
  phone: z.string().optional(),
  companyId: z.string().optional().or(z.literal("")),
  source: z.enum(["WEBSITE", "REFERRAL", "EVENT", "COLD_OUTREACH", "OTHER"]).optional(),
  status: z.enum(["NEW", "CONTACTED", "QUALIFIED", "DISQUALIFIED", "CONVERTED"]).default("NEW"),
  notes: z.string().optional(),
});

export const opportunitySchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters"),
  companyId: z.string().optional().or(z.literal("")),
  stage: z.enum(["PROSPECTING", "QUALIFICATION", "PROPOSAL", "NEGOTIATION", "WON", "LOST"]).default("PROSPECTING"),
  value: z.coerce.number().min(0).optional(),
  currency: z.string().default("USD"),
  expectedCloseDate: z.string().optional().or(z.literal("")),
  notes: z.string().optional(),
});

export const crmTaskSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters"),
  description: z.string().optional(),
  dueDate: z.string().optional().or(z.literal("")),
  status: z.enum(["PENDING", "IN_PROGRESS", "DONE"]).default("PENDING"),
  relatedType: z.enum(["Lead", "Opportunity", "Company"]).optional().or(z.literal("")),
  relatedId: z.string().optional().or(z.literal("")),
});

// ─── Department Schema ─────────────────────────────────

export const departmentSchema = z.object({
  name: z.string().min(2, "Department name must be at least 2 characters"),
  description: z.string().optional(),
  managerId: z.string().optional().or(z.literal("")),
  budget: z.coerce.number().min(0).optional(),
});

// ─── Asset Schema ───────────────────────────────────────

export const assetSchema = z.object({
  name: z.string().min(2, "Asset name must be at least 2 characters"),
  category: z.enum(["LAPTOP", "SERVER", "ROUTER", "SWITCH", "PHONE", "VEHICLE", "LICENSE", "SOFTWARE", "PRINTER", "OTHER"]),
  serialNumber: z.string().optional().or(z.literal("")),
  purchaseDate: z.string().optional().or(z.literal("")),
  warrantyUntil: z.string().optional().or(z.literal("")),
  status: z.enum(["AVAILABLE", "ASSIGNED", "MAINTENANCE", "RETIRED"]).default("AVAILABLE"),
  notes: z.string().optional(),
});

export const assetAssignSchema = z.object({
  userId: z.string().min(1, "Employee is required"),
  notes: z.string().optional(),
});

// ─── Employee Management Schemas ───────────────────────

export const employeeProfileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").optional(),
  jobTitle: z.string().optional(),
  employeeId: z.string().optional().or(z.literal("")),
  departmentId: z.string().optional().or(z.literal("")),
  supervisorId: z.string().optional().or(z.literal("")),
  employmentType: z.enum(["FULL_TIME", "PART_TIME", "CONTRACT", "INTERN"]).optional(),
  contractStart: z.string().optional().or(z.literal("")),
  contractEnd: z.string().optional().or(z.literal("")),
  salaryGrade: z.string().optional(),
  bankName: z.string().optional(),
  bankAccountNo: z.string().optional(),
  emergencyContactName: z.string().optional(),
  emergencyContactPhone: z.string().optional(),
  emergencyContactRelation: z.string().optional(),
  skills: z.array(z.string()).optional(),
  languages: z.array(z.string()).optional(),
  hireDate: z.string().optional().or(z.literal("")),
  photoUrl: z.string().optional().or(z.literal("")),
});

export const promotionSchema = z.object({
  fromTitle: z.string().optional(),
  toTitle: z.string().min(1, "New title is required"),
  fromGrade: z.string().optional(),
  toGrade: z.string().optional(),
  effectiveDate: z.string().min(1, "Effective date is required"),
  notes: z.string().optional(),
});

export const disciplinarySchema = z.object({
  type: z.enum(["VERBAL_WARNING", "WRITTEN_WARNING", "SUSPENSION", "TERMINATION", "OTHER"]),
  description: z.string().min(2, "Description is required"),
  actionTaken: z.string().optional(),
  issuedDate: z.string().optional().or(z.literal("")),
});

export const employeeNoteSchema = z.object({
  content: z.string().min(1, "Note content is required"),
});

export const transferDepartmentSchema = z.object({
  departmentId: z.string().min(1, "Department is required"),
});

// ─── Project Management Schemas ────────────────────────

export const projectSchema = z.object({
  name: z.string().min(2, "Project name must be at least 2 characters"),
  description: z.string().optional(),
  status: z.enum(["PLANNING", "IN_PROGRESS", "ON_HOLD", "COMPLETED", "CANCELLED"]).default("PLANNING"),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]).default("MEDIUM"),
  clientId: z.string().min(1, "Client is required"),
  assignedToId: z.string().optional().or(z.literal("")),
  departmentId: z.string().optional().or(z.literal("")),
  startDate: z.string().optional().or(z.literal("")),
  dueDate: z.string().optional().or(z.literal("")),
  budget: z.coerce.number().min(0).optional(),
  progress: z.coerce.number().min(0).max(100).optional(),
});

export const milestoneSchema = z.object({
  title: z.string().min(2, "Milestone title must be at least 2 characters"),
  dueDate: z.string().optional().or(z.literal("")),
});

export const riskItemSchema = z.object({
  description: z.string().min(2, "Description is required"),
  impact: z.enum(["LOW", "MEDIUM", "HIGH"]).default("MEDIUM"),
  likelihood: z.enum(["LOW", "MEDIUM", "HIGH"]).default("MEDIUM"),
  mitigation: z.string().optional(),
});

// ─── Types ──────────────────────────────────────────────────

export type ContactFormData = z.infer<typeof contactFormSchema>;
export type ConsultationFormData = z.infer<typeof consultationFormSchema>;
export type NewsletterFormData = z.infer<typeof newsletterSchema>;
export type CareerApplicationData = z.infer<typeof careerApplicationSchema>;
export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type BlogPostFormData = z.infer<typeof blogPostSchema>;
export type SupportTicketFormData = z.infer<typeof supportTicketSchema>;
export type TicketReplyFormData = z.infer<typeof ticketReplySchema>;
export type TimesheetFormData = z.infer<typeof timesheetSchema>;
export type LeaveRequestFormData = z.infer<typeof leaveRequestSchema>;
export type CompanyFormData = z.infer<typeof companySchema>;
export type LeadFormData = z.infer<typeof leadSchema>;
export type OpportunityFormData = z.infer<typeof opportunitySchema>;
export type CrmTaskFormData = z.infer<typeof crmTaskSchema>;
export type DepartmentFormData = z.infer<typeof departmentSchema>;
export type AssetFormData = z.infer<typeof assetSchema>;
export type AssetAssignFormData = z.infer<typeof assetAssignSchema>;
export type EmployeeProfileFormData = z.infer<typeof employeeProfileSchema>;
export type PromotionFormData = z.infer<typeof promotionSchema>;
export type DisciplinaryFormData = z.infer<typeof disciplinarySchema>;
export type EmployeeNoteFormData = z.infer<typeof employeeNoteSchema>;
export type TransferDepartmentFormData = z.infer<typeof transferDepartmentSchema>;
export type ProjectFormData = z.infer<typeof projectSchema>;
export type MilestoneFormData = z.infer<typeof milestoneSchema>;
export type RiskItemFormData = z.infer<typeof riskItemSchema>;
