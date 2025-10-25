import type {Book, BookCreate, BookUpdate} from '../types/book';

const API_BASE_URL = 'http://localhost:3000/books';

export const bookApi = {
    // Obtener todos los libros
    getBooks: async (): Promise<Book[]> => {
        const response = await fetch(API_BASE_URL);
        if (!response.ok) throw new Error('Error fetching books');
        const result = await response.json();

        // Extraer el array de libros de la propiedad data
        return Array.isArray(result.data) ? result.data : [];
    },

    // Obtener libro por ID
    getBook: async (id: string): Promise<Book> => {
        const response = await fetch(`${API_BASE_URL}/${id}`);
        if (!response.ok) throw new Error('Error fetching book');
        const result = await response.json();
        return result.data; // Extraer el libro de data
    },

    // Crear libro
    createBook: async (book: BookCreate): Promise<Book> => {
        const response = await fetch(API_BASE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(book),
        });
        if (!response.ok) throw new Error('Error creating book');
        const result = await response.json();
        return result.data; // Extraer el libro creado de data
    },

    // Actualizar libro
    updateBook: async (id: string, book: BookUpdate): Promise<Book> => {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(book),
        });
        if (!response.ok) throw new Error('Error updating book');
        const result = await response.json();
        return result.data; // Extraer el libro actualizado de data
    },

    // Eliminar libro
    deleteBook: async (id: string): Promise<void> => {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) throw new Error('Error deleting book');
    },
};