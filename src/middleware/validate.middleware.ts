import { Request, Response, NextFunction } from 'express';
import { Schema, ZodError } from 'zod';
import { AppError } from '../utils/AppError';

export const validate = (schema: Schema) => (req: Request, res: Response, next: NextFunction) => {
    try {
        schema.parse({
            body: req.body,
            query: req.query,
            params: req.params,
        });
        next();
    } catch (error) {
        if (error instanceof ZodError) {
            const messages = (error as ZodError).errors.map((e: any) => `${e.path.join('.')}: ${e.message}`).join(', ');
            return next(new AppError(`Validation Error: ${messages}`, 400));
        }
        next(error);
    }
};
