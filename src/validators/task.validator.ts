import { z } from "zod";

export const createTaskSchema = z.object({
    title:z.string().min(1),
    completed:z.boolean()
});

export const updateTaskScheme = z.object({
    title:z.string().min(1).optional,
    completed:z.boolean().optional()
});