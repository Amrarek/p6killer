import { z } from 'zod';

export const ActivitySchema = z.object({
  id: z.string(),
  name: z.string(),
  duration: z.number().min(0),
  startDate: z.date().optional(),
  finishDate: z.date().optional(),
});

export type Activity = z.infer<typeof ActivitySchema>;

export const ProjectSchema = z.object({
  id: z.string(),
  name: z.string(),
  activities: z.array(ActivitySchema),
});

export type Project = z.infer<typeof ProjectSchema>;

export const HealthResponseSchema = z.object({
  status: z.literal('ok'),
});

export type HealthResponse = z.infer<typeof HealthResponseSchema>;