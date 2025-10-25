import {useEffect, useState} from 'react';
import {useParams, useNavigate} from 'react-router-dom';
import {BookDetails} from '../components/books/BookDetails';
import {useBooks} from "../hooks/useBooks";
import type {Book} from '../types/book';

export const BookDetail = () => {
    const {id} = useParams<{ id: string }>();
    const navigate = useNavigate();
    const {getBook, deleteBook} = useBooks();
    const [book, setBook] = useState<Book | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            const foundBook = getBook(id);
            if (foundBook) {
                setBook(foundBook);
            } else {
                navigate('/books');
            }
            setLoading(false);
        }
    }, [id, getBook, navigate]);

    const handleDelete = async (bookId: string) => {
        try {
            await deleteBook(bookId);
            navigate('/books');
        } catch (error) {
            console.error('Error deleting book:', error);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center py-12">
                <div className="text-white">Cargando...</div>
            </div>
        );
    }

    if (!book) {
        return (
            <div className="flex justify-center items-center py-12">
                <div className="text-center">
                    <div className="text-red-400 text-6xl mb-4">❌</div>
                    <h3 className="text-xl font-semibold text-white mb-2">Libro no encontrado</h3>
                    <p className="text-gray-400">El libro que buscas no existe o ha sido eliminado.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <BookDetails book={book} onDelete={handleDelete}/>
        </div>
    );
};