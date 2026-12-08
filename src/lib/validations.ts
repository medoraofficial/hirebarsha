import { z } from 'zod';
export const contactSchema=z.object({name:z.string().trim().min(2,'Please enter at least two characters.').max(80),email:z.string().email('Please enter a valid email address.'),message:z.string().trim().min(10,'Please write at least ten characters.').max(3000)});
export type ContactValues=z.infer<typeof contactSchema>;
