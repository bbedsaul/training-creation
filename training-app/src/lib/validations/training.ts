import { z } from "zod";

export const createTrainingSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(200, "Title must be less than 200 characters"),
  description: z
    .string()
    .max(2000, "Description must be less than 2000 characters")
    .optional(),
});

export type CreateTrainingInput = z.infer<typeof createTrainingSchema>;

export const updateTrainingSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(200, "Title must be less than 200 characters")
    .optional(),
  description: z
    .string()
    .max(2000, "Description must be less than 2000 characters")
    .optional(),
  status: z
    .enum(["draft", "in_review", "approved", "published", "archived"])
    .optional(),
});

export type UpdateTrainingInput = z.infer<typeof updateTrainingSchema>;
