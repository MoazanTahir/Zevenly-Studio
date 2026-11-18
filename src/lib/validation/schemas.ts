import { z } from "zod";

export const contactSubmissionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name cannot exceed 100 characters."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please provide a valid work email address.")
    .max(200, "Email cannot exceed 200 characters."),
  interest: z
    .string()
    .trim()
    .min(2, "Please select or enter a starting point.")
    .max(120, "Starting point cannot exceed 120 characters."),
  project: z
    .string()
    .trim()
    .min(10, "Please describe what's getting in the way (at least 10 characters).")
    .max(3000, "Description cannot exceed 3,000 characters."),
  website: z.string().max(0, "Invalid submission.").optional().default(""),
});

export const adminLoginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Invalid credentials."),
  password: z.string().min(8, "Invalid credentials.").max(128),
});

export const leadUpdateSchema = z.object({
  status: z
    .enum(["NEW", "CONTACTED", "IN_PROGRESS", "COMPLETED", "ARCHIVED"])
    .optional(),
  internalNotes: z.string().trim().max(4000).nullable().optional(),
});

export type ContactSubmissionInput = z.infer<typeof contactSubmissionSchema>;