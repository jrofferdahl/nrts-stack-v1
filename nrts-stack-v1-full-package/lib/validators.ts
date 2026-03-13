import { z } from 'zod';

export const supportRequestSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(120),
  company: z.string().trim().max(160).optional().default(''),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  phone: z.string().trim().max(50).optional().default(''),
  station: z.string().trim().max(120).optional().default(''),
  market: z.string().trim().max(120).optional().default(''),
  subject: z.string().trim().min(3, 'Please enter a subject.').max(160),
  message: z.string().trim().min(10, 'Please describe the issue.').max(5000),
  priority: z.enum(['LOW', 'NORMAL', 'HIGH', 'URGENT']).default('NORMAL'),
  source: z.string().trim().max(50).default('website')
});

export type SupportRequestInput = z.infer<typeof supportRequestSchema>;
