import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookForm } from '../components/books/BookForm';
import type { BookCreate } from '../types/book';
import { useBooks } from "../hooks/useBooks";

export const CreateBook = () => {
    const navigate = useNavigate();
    const { createBook } = useBooks();
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (bookData: BookCreate) => {
        setIsLoading(true);
        try {
            await createBook(bookData);
            navigate('/books');
        } catch (error) {
            console.error('Error creating book:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancel = () => {
        navigate('/books');
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-white">Agregar Nuevo Libro</h1>
                <p className="text-green-300">Completa la información para agregar un nuevo libro a tu biblioteca</p>
            </div>

            <BookForm
                mode="create"
                onSubmit={handleSubmit}
                onCancel={handleCancel}
                isLoading={isLoading}
            />
        </div>
    );
};