import { describe, it, expect } from "vitest";
import { contactSubmissionSchema, adminLoginSchema } from "@/lib/validation/schemas";

describe("Contact Form Validation", () => {
  it("accepts a valid submission", () => {
    const res = contactSubmissionSchema.safeParse({
      name: "Alex Morgan",
      email: "alex@company.com",
      interest: "Build something new",
      project: "We need an automated client onboarding portal.",
      website: "",
    });
    expect(res.success).toBe(true);
  });

  it("rejects honeypot bot submissions", () => {
    const res = contactSubmissionSchema.safeParse({
      name: "Bot",
      email: "bot@spam.example",
      interest: "Build something new",
      project: "Automated spam payload test message.",
      website: "https://spam.example",
    });
    expect(res.success).toBe(false);
  });

  it("rejects short project descriptions", () => {
    const res = contactSubmissionSchema.safeParse({
      name: "Alex",
      email: "alex@company.com",
      interest: "Finish what is stuck",
      project: "Too short",
    });
    expect(res.success).toBe(false);
  });
});

describe("Admin Login Validation", () => {
  it("rejects malformed email", () => {
    const res = adminLoginSchema.safeParse({
      email: "not-an-email",
      password: "StrongPassword123!",
    });
    expect(res.success).toBe(false);
  });
});