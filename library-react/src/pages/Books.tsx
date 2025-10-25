import { Link } from 'react-router-dom';
import { BookList } from '../components/books/BookList';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useBooks } from "../hooks/useBooks";
import { useState, useEffect } from "react";

export const Books = () => {
    const { books, loading, error, deleteBook, clearError } = useBooks();
    const [searchTerm, setSearchTerm] = useState('');

    // Filtrar libros basado en el término de búsqueda
    const filteredBooks = books.filter(book =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDelete = async (id: string) => {
        try {
            await deleteBook(id);
        } catch (error) {
            console.error('Error deleting book:', error);
        }
    };

    // Limpiar error si el componente se desmonta
    useEffect(() => {
        return () => {
            clearError();
        };
    }, [clearError]);

    if (error) {
        return (
            <div className="text-center py-12">
                <div className="text-red-400 text-6xl mb-4">⚠️</div>
                <h3 className="text-xl font-semibold text-white mb-2">Error al cargar libros</h3>
                <p className="text-gray-400 mb-4">{error}</p>
                <Button onClick={() => window.location.reload()}>
                    Reintentar
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white">Libros</h1>
                    <p className="text-green-300">
                        Gestiona tu colección de libros ({books.length} libros)
                    </p>
                </div>
                <Link to="/books/create">
                    <Button variant="primary">
                        Agregar Libro
                    </Button>
                </Link>
            </div>

            {/* Search Bar */}
            <div className="max-w-md">
                <Input
                    placeholder="Buscar por título, autor o categoría..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <BookList
                books={filteredBooks}
                onDeleteBook={handleDelete}
                loading={loading}
            />
        </div>
    );
};