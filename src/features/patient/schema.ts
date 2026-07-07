import { z } from "zod";

export const createPatientSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  contactNumber: z.string().min(7).max(20).optional().or(z.literal("")),
  address: z.string().min(3).max(200).optional().or(z.literal("")),
  gender: z.enum(["MALE", "FEMALE", "OTHER"]).optional(),
});

export type CreatePatientFormValues = z.infer<typeof createPatientSchema>;
