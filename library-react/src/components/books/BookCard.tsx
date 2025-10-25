import {Link} from 'react-router-dom';
import type {Book} from '../../types/book';
import {Card, CardContent} from '../ui/Card';
import {Button} from '../ui/Button';

interface BookCardProps {
    book: Book;
    onDelete: (id: string) => void;
}

export const BookCard = ({book, onDelete}: BookCardProps) => {
    const handleDelete = () => {
        if (window.confirm('¿Estás seguro de que quieres eliminar este libro?')) {
            onDelete(book.id);
        }
    };

    return (
        <Card
            className="hover:border-green-400/40 transition-all duration-300 hover:shadow-green-500/10 hover:shadow-xl">
            <CardContent className="p-4">
                <h3 className="text-lg font-semibold text-white mb-2 truncate">
                    {book.title}
                </h3>
                <p className="text-green-300 text-sm mb-1">Autor: {book.author}</p>
                <p className="text-gray-400 text-sm mb-1">Año: {book.yearPublication}</p>
                <p className="text-gray-400 text-sm mb-1">Editorial: {book.publisher}</p>
                <p className="text-gray-400 text-sm mb-3">Categoría: {book.category}</p>

                <div className="flex justify-between items-center">
          <span className="text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded">
            {book.location}
          </span>
                    <div className="flex space-x-2">
                        <Link to={`/books/${book.id}`}>
                            <Button variant="secondary" size="sm">
                                Ver
                            </Button>
                        </Link>
                        <Link to={`/books/edit/${book.id}`}>
                            <Button variant="primary" size="sm">
                                Editar
                            </Button>
                        </Link>
                        <Button variant="danger" size="sm" onClick={handleDelete}>
                            Eliminar
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};