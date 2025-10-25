import {Link} from 'react-router-dom';
import type {Book} from '../../types/book';
import {Card, CardHeader, CardContent} from '../ui/Card';
import {Button} from '../ui/Button';

interface BookDetailsProps {
    book: Book;
    onDelete: (id: string) => void;
}

export const BookDetails = ({book, onDelete}: BookDetailsProps) => {
    const handleDelete = () => {
        if (window.confirm('¿Estás seguro de que quieres eliminar este libro?')) {
            onDelete(book.id);
        }
    };

    const detailItems = [
        {label: 'Título', value: book.title},
        {label: 'Autor', value: book.author},
        {label: 'Año de Publicación', value: book.yearPublication},
        {label: 'Editorial', value: book.publisher},
        {label: 'Categoría', value: book.category},
        {label: 'Ubicación', value: book.location},
    ];

    return (
        <Card className="max-w-4xl mx-auto">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">{book.title}</h1>
                        <p className="text-green-300 text-lg">por {book.author}</p>
                    </div>
                    <div className="flex space-x-3">
                        <Link to={`/books/edit/${book.id}`}>
                            <Button variant="primary">
                                Editar
                            </Button>
                        </Link>
                        <Button variant="danger" onClick={handleDelete}>
                            Eliminar
                        </Button>
                        <Link to="/books">
                            <Button variant="secondary">
                                Volver
                            </Button>
                        </Link>
                    </div>
                </div>
            </CardHeader>

            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {detailItems.map((item, index) => (
                        <div key={index} className="bg-gray-700/30 rounded-lg p-4">
                            <dt className="text-sm font-medium text-green-400 mb-1">{item.label}</dt>
                            <dd className="text-white text-lg">{item.value}</dd>
                        </div>
                    ))}
                </div>

                {book.createdAt && (
                    <div className="mt-8 pt-6 border-t border-green-500/20">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-400">
                            <div>
                                <span className="font-medium">Creado:</span>{' '}
                                {new Date(book.createdAt).toLocaleDateString('es-ES', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                })}
                            </div>
                            {book.updatedAt && (
                                <div>
                                    <span className="font-medium">Actualizado:</span>{' '}
                                    {new Date(book.updatedAt).toLocaleDateString('es-ES', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};