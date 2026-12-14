import { z } from "zod";

export const profileFields = [
  "name",
  "nickname",
  "note",
  "language",
  "updates",
  "password",
] as const;

export type ProfileField = (typeof profileFields)[number];

export const profileSchema = z.object({
  name: z.string().min(2).max(80),
  nickname: z.string().min(2),
  note: z.string(),
  language: z.enum(["bn", "en"]),
  updates: z.boolean(),
  password: z
    .string()
    .refine((value) => value.length === 0 || value.length >= 8, {
      message: "Password must be at least 8 characters.",
    }),
});

export type ProfileInput = z.infer<typeof profileSchema>;
