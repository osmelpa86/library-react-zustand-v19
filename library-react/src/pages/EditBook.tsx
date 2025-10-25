import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BookForm } from '../components/books/BookForm';
import type { BookUpdate, Book } from '../types/book';
import { useBooks } from "../hooks/useBooks";

export const EditBook: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { getBook, updateBook } = useBooks();
    const [book, setBook] = useState<Book | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (id) {
            const foundBook = getBook(id);
            if (foundBook) {
                setBook(foundBook);
            } else {
                setError('Libro no encontrado');
                navigate('/books');
            }
        }
    }, [id, getBook, navigate]);

    const handleSubmit = async (bookData: BookUpdate) => {
        if (!id) return;

        setIsLoading(true);
        setError(null);
        try {
            await updateBook(id, bookData);
            navigate(`/books/${id}`);
        } catch (error) {
            console.error('Error updating book:', error);
            setError('Error al actualizar el libro');
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancel = () => {
        navigate(`/books/${id}`);
    };

    if (error) {
        return (
            <div className="flex justify-center items-center py-12">
                <div className="text-center">
                    <div className="text-red-400 text-6xl mb-4">⚠️</div>
                    <h3 className="text-xl font-semibold text-white mb-2">Error</h3>
                    <p className="text-gray-400 mb-4">{error}</p>
                    <button
                        onClick={() => navigate('/books')}
                        className="bg-green-500 hover:bg-green-600 text-gray-900 px-4 py-2 rounded-lg font-semibold transition-colors"
                    >
                        Volver a la lista
                    </button>
                </div>
            </div>
        );
    }

    if (!book) {
        return (
            <div className="flex justify-center items-center py-12">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-400 mx-auto mb-4"></div>
                    <div className="text-white">Cargando libro...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-white">Editar Libro</h1>
                <p className="text-green-300">Actualiza la información del libro</p>
            </div>

            <BookForm
                mode="edit"
                initialData={book}
                onSubmit={handleSubmit}
                onCancel={handleCancel}
                isLoading={isLoading}
            />
        </div>
    );
};