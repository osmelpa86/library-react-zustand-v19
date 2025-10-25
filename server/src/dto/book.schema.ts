import {z} from 'zod';

export const ObjectIsSchema = z.string().regex(/^[0-9a-fA-F]{24}$/, 'Id no valido');

export const BookCreateSchema = z.object({
    title: z.string().trim().min(1, 'El título es obligatorio'),
    author: z.string().trim().min(1, 'El autor es obligatorio'),
    yearPublication: z.string().trim().optional().default(''),
    publisher: z.string().trim().optional().default(''),
    category: z.string().trim().optional().default(''),
    location: z.string().trim().optional().default(''),
}).strict();

export const BookUpdateSchema = BookCreateSchema.partial().refine(
    data => Object.keys(data).length > 0,
    {message: 'Al menos un campo debe ser proporcionado para la actualización'}
);

export const BookIdParamsSchema = z.object({
    id: ObjectIsSchema
});