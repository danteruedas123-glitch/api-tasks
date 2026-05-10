import { z } from 'zod';

export const createTaskSchema = z.object({
  body: z.object({
    title: z.string({
      required_error: 'El título es requerido'
    }).min(1, 'El título no puede estar vacío').max(255, 'El título es muy largo'),

    description: z.string().max(1000, 'La descripción es muy larga').optional(),

    priority: z.enum(['low', 'medium', 'high'], {
      errorMap: () => ({ message: 'La prioridad debe ser low, medium o high' })
    }).optional().default('medium'),
    due_date: z.string().datetime({ message: 'Fecha inválida' }).optional(),
  }),
});

export const updateTaskSchema = z.object({
  body: z.object({
    title: z.string().min(1).max(255).optional(),
    description: z.string().max(1000).optional(),
    priority: z.enum(['low', 'medium', 'high']).optional(),
    completed: z.boolean().optional(),
    due_date: z.string().datetime({ message: 'Fecha inválida' }).optional(),
  })
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>['body'];
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>['body'];