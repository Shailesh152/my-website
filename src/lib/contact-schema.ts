import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter at least 2 characters.").max(100, "Name is too long."),
  company: z.string().trim().max(120, "Company name is too long.").default(""),
  email: z.string().trim().email("Enter a valid email address.").max(254, "Email address is too long."),
  phone: z.string().trim().max(30, "Phone number is too long.").default(""),
  service: z.enum([
    "accounting-bookkeeping",
    "gst-taxation",
    "mis-reporting",
    "finance-automation",
    "business-technology",
    "other",
  ]),
  message: z.string().trim().min(20, "Add a little more detail (at least 20 characters).").max(2000, "Message is too long."),
  privacyConsent: z.boolean().refine((value) => value, "Confirm that you have read the demo privacy notice."),
  website: z.string().max(0, "Invalid submission.").default(""),
});

export type ContactFormData = z.infer<typeof contactSchema>;
