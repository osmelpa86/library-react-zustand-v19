import {NextFunction, Request, Response} from 'express';
import {z, ZodError} from 'zod';

export const validateBody = (schema: z.ZodTypeAny) =>
    (req: Request, res: Response, next: NextFunction) => {
        try {
            req.body = schema.parse(req.body);
            next();
        } catch (error) {
            const zodError = error as ZodError;
            return res.status(400).json({
                success: false,
                message: "Body inválido",
                errors: zodError.issues,
            });
        }
    };

export const validateParams =
    <T extends z.ZodTypeAny>(schema: T) =>
        (req: Request<z.infer<T>>, res: Response, next: NextFunction) => {
            try {
                req.params = schema.parse(req.params);
                next();
            } catch (error) {
                const zodError = error as ZodError;
                res.status(400).json({
                    success: false,
                    message: "Parámetros inválidos",
                    errors: zodError.issues,
                });
            }
        };