import React, { useState } from 'react';
import type { BookCreate, BookUpdate } from '../../types/book';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Card, CardHeader, CardContent } from '../ui/Card';

// Props base comunes
interface BaseBookFormProps {
    initialData?: Partial<BookCreate>;
    onCancel?: () => void;
    isLoading?: boolean;
}

// Props específicas para crear
interface CreateBookFormProps extends BaseBookFormProps {
    mode: 'create';
    onSubmit: (data: BookCreate) => Promise<void>;
}

// Props específicas para editar
interface EditBookFormProps extends BaseBookFormProps {
    mode: 'edit';
    onSubmit: (data: BookUpdate) => Promise<void>;
}

type BookFormProps = CreateBookFormProps | EditBookFormProps;

export const BookForm = (props: BookFormProps) => {
    const {
        initialData = {},
        onSubmit,
        onCancel,
        isLoading = false,
        mode
    } = props;

    const [formData, setFormData] = useState({
        title: initialData.title || '',
        author: initialData.author || '',
        yearPublication: initialData.yearPublication || '',
        publisher: initialData.publisher || '',
        category: initialData.category || '',
        location: initialData.location || '',
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!formData.title.trim()) newErrors.title = 'El título es requerido';
        if (!formData.author.trim()) newErrors.author = 'El autor es requerido';
        if (!formData.yearPublication.trim()) newErrors.yearPublication = 'El año de publicación es requerido';
        if (!formData.publisher.trim()) newErrors.publisher = 'La editorial es requerida';
        if (!formData.category.trim()) newErrors.category = 'La categoría es requerida';
        if (!formData.location.trim()) newErrors.location = 'La ubicación es requerida';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        try {
            if (mode === 'create') {
                // Para crear, enviamos todos los campos requeridos
                const submitData: BookCreate = {
                    title: formData.title,
                    author: formData.author,
                    yearPublication: formData.yearPublication,
                    publisher: formData.publisher,
                    category: formData.category,
                    location: formData.location,
                };
                await onSubmit(submitData);
            } else {
                // Para editar, podemos enviar campos parciales
                const submitData: BookUpdate = {
                    ...(formData.title && { title: formData.title }),
                    ...(formData.author && { author: formData.author }),
                    ...(formData.yearPublication && { yearPublication: formData.yearPublication }),
                    ...(formData.publisher && { publisher: formData.publisher }),
                    ...(formData.category && { category: formData.category }),
                    ...(formData.location && { location: formData.location }),
                };
                await onSubmit(submitData);
            }
        } catch (error) {
            console.error('Error submitting form:', error);
        }
    };

    const isEdit = mode === 'edit';

    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <h2 className="text-2xl font-bold text-white">
                    {isEdit ? 'Editar Libro' : 'Agregar Nuevo Libro'}
                </h2>
                <p className="text-green-300">
                    {isEdit ? 'Actualiza la información del libro' : 'Completa la información para agregar un nuevo libro'}
                </p>
            </CardHeader>

            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input
                            label="Título *"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            error={errors.title}
                            placeholder="Ingresa el título del libro"
                        />

                        <Input
                            label="Autor *"
                            name="author"
                            value={formData.author}
                            onChange={handleChange}
                            error={errors.author}
                            placeholder="Ingresa el nombre del autor"
                        />

                        <Input
                            label="Año de Publicación *"
                            name="yearPublication"
                            value={formData.yearPublication}
                            onChange={handleChange}
                            error={errors.yearPublication}
                            placeholder="Ej: 2024"
                        />

                        <Input
                            label="Editorial *"
                            name="publisher"
                            value={formData.publisher}
                            onChange={handleChange}
                            error={errors.publisher}
                            placeholder="Ingresa la editorial"
                        />

                        <Input
                            label="Categoría *"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            error={errors.category}
                            placeholder="Ej: Ficción, Ciencia, etc."
                        />

                        <Input
                            label="Ubicación *"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            error={errors.location}
                            placeholder="Ej: Estante A, Sección B"
                        />
                    </div>

                    <div className="flex justify-end space-x-4 pt-6 border-t border-green-500/20">
                        {onCancel && (
                            <Button
                                type="button"
                                variant="secondary"
                                onClick={onCancel}
                                disabled={isLoading}
                            >
                                Cancelar
                            </Button>
                        )}
                        <Button
                            type="submit"
                            variant="primary"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Guardando...' : isEdit ? 'Actualizar Libro' : 'Crear Libro'}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
};