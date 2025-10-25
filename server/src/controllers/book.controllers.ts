import {Request, Response} from 'express';
import {Book} from '../models/book.model'

export const createBook = async (req: Request, res: Response): Promise<Response> => {
    try {
        const book = await Book.create(req.body);
        return res.status(201).json({
            success: true,
            data: book,
        });
    } catch (error: any) {
        if (error?.code === 11000) {
            return res.status(400).json({
                success: false,
                msg: 'El libro ya existe',
            });
        }
        return res.status(500).json({
            success: false,
            msg: 'Error en el servidor',
        });
    }
};

export const getBooks = async (req: Request, res: Response): Promise<Response> => {
    const books = await Book.find().sort({createdAt: -1});
    return res.status(200).json({
        success: true,
        data: books,
    });
};

export const updateBook = async (req: Request, res: Response): Promise<Response> => {
    try {
        const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
            new: true, runValidators: true
        });

        if (!book) return res.status(404).json({
            success: false,
            msg: 'El libro no existe',
        });

        return res.status(200).json({
            success: true,
            data: book,
        });
    } catch (error: any) {
        if (error?.code === 11000) {
            return res.status(400).json({
                success: false,
                msg: 'El libro ya existe',
            });
        }
        return res.status(500).json({
            success: false,
            msg: 'Error en el servidor',
        });
    }
};

export const getBook = async (req: Request, res: Response): Promise<Response> => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) return res.status(404).json({
            success: false,
            msg: 'El libro no existe',
        });

        return res.status(200).json({
            success: true,
            data: book,
        });
    } catch (error: any) {
        if (error?.code === 11000) {
            return res.status(400).json({
                success: false,
                msg: 'El libro ya existe',
            });
        }
        return res.status(500).json({
            success: false,
            msg: 'Error en el servidor',
        });
    }
};

export const deleteBook = async (req: Request, res: Response): Promise<Response> => {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({
        success: false,
        msg: 'El libro no existe',
    });
    return res.status(200).json({
        success: true,
        message: 'Libro eliminado',
    });
}