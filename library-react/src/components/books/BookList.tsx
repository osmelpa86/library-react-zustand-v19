import type {Book} from '../../types/book';
import {BookCard} from './BookCard';

interface BookListProps {
    books: Book[];
    onDeleteBook: (id: string) => void;
    loading?: boolean;
}

export const BookList = ({books, onDeleteBook, loading}: BookListProps) => {
    if (loading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="bg-gray-800 rounded-xl border border-green-500/20 p-4 animate-pulse">
                        <div className="h-4 bg-gray-700 rounded mb-2"></div>
                        <div className="h-3 bg-gray-700 rounded mb-1"></div>
                        <div className="h-3 bg-gray-700 rounded mb-1"></div>
                        <div className="h-3 bg-gray-700 rounded mb-3"></div>
                        <div className="flex justify-between">
                            <div className="h-6 w-16 bg-gray-700 rounded"></div>
                            <div className="flex space-x-2">
                                <div className="h-8 w-12 bg-gray-700 rounded"></div>
                                <div className="h-8 w-12 bg-gray-700 rounded"></div>
                                <div className="h-8 w-12 bg-gray-700 rounded"></div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    if (books.length === 0) {
        return (
            <div className="text-center py-12">
                <div className="text-green-400 text-6xl mb-4">📚</div>
                <h3 className="text-xl font-semibold text-white mb-2">No hay libros</h3>
                <p className="text-gray-400">Comienza agregando algunos libros a tu biblioteca.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {books.map((book) => (
                <BookCard key={book.id} book={book} onDelete={onDeleteBook}/>
            ))}
        </div>
    );
};