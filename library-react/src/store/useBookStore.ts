import { create } from 'zustand';
import type {Book, BookCreate, BookUpdate} from '../types/book';
import { bookApi } from '../services/api';

interface BookState {
    books: Book[];
    loading: boolean;
    error: string | null;
    hasLoaded: boolean; // Nueva bandera para controlar carga inicial

    // Actions
    loadBooks: () => Promise<void>;
    createBook: (bookData: BookCreate) => Promise<Book>;
    updateBook: (id: string, bookData: BookUpdate) => Promise<Book>;
    deleteBook: (id: string) => Promise<void>;
    getBook: (id: string) => Book | undefined;
    clearError: () => void;
}

export const useBookStore = create<BookState>((set, get) => ({
    books: [],
    loading: false,
    error: null,
    hasLoaded: false, // Inicialmente no cargado

    loadBooks: async () => {
        const state = get();

        // Evitar recargas innecesarias si ya está cargando o ya cargó
        if (state.loading || state.hasLoaded) {
            return;
        }

        set({ loading: true, error: null });
        try {
            const booksData = await bookApi.getBooks();
            set({
                books: booksData,
                loading: false,
                hasLoaded: true // Marcar como cargado
            });
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Error al cargar libros';
            set({
                error: message,
                loading: false,
                books: [],
                hasLoaded: false
            });
        }
    },

    createBook: async (bookData: BookCreate) => {
        try {
            const newBook = await bookApi.createBook(bookData);
            set((state) => ({ books: [...state.books, newBook] }));
            return newBook;
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Error al crear libro';
            set({ error: message });
            throw error;
        }
    },

    updateBook: async (id: string, bookData: BookUpdate) => {
        try {
            const updatedBook = await bookApi.updateBook(id, bookData);
            set((state) => ({
                books: state.books.map(book => book.id === id ? updatedBook : book)
            }));
            return updatedBook;
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Error al actualizar libro';
            set({ error: message });
            throw error;
        }
    },

    deleteBook: async (id: string) => {
        try {
            await bookApi.deleteBook(id);
            set((state) => ({
                books: state.books.filter(book => book.id !== id)
            }));
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Error al eliminar libro';
            set({ error: message });
            throw error;
        }
    },

    getBook: (id: string) => {
        const { books } = get();
        return books.find(book => book.id === id);
    },

    clearError: () => set({ error: null }),
}));