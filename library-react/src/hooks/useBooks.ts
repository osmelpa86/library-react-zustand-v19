// import { useState, useEffect } from 'react';
// import type { Book, BookCreate, BookUpdate } from '../types/book';
// import { bookApi } from '../services/api';
//
// export function useBooks() {
//     const [books, setBooks] = useState<Book[]>([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState<string | null>(null);
//
//     // Cargar libros al inicializar
//     useEffect(() => {
//         loadBooks();
//     }, []);
//
//     const loadBooks = async () => {
//         try {
//             setLoading(true);
//             setError(null);
//             const booksData = await bookApi.getBooks();
//             // Asegurar que siempre es un array
//             setBooks(Array.isArray(booksData) ? booksData : []);
//         } catch (err) {
//             console.error('Error loading books:', err);
//             setError('Error al cargar los libros');
//             setBooks([]); // Siempre mantener como array
//         } finally {
//             setLoading(false);
//         }
//     };
//
//     const createBook = async (bookData: BookCreate): Promise<Book> => {
//         try {
//             const newBook = await bookApi.createBook(bookData);
//             setBooks(prev => [...prev, newBook]);
//             return newBook;
//         } catch (error) {
//             console.error('Error creating book:', error);
//             throw error;
//         }
//     };
//
//     const updateBook = async (id: string, bookData: BookUpdate): Promise<Book> => {
//         try {
//             const updatedBook = await bookApi.updateBook(id, bookData);
//             setBooks(prev => prev.map(book => book.id === id ? updatedBook : book));
//             return updatedBook;
//         } catch (error) {
//             console.error('Error updating book:', error);
//             throw error;
//         }
//     };
//
//     const deleteBook = async (id: string): Promise<void> => {
//         try {
//             await bookApi.deleteBook(id);
//             setBooks(prev => prev.filter(book => book.id !== id));
//         } catch (error) {
//             console.error('Error deleting book:', error);
//             throw error;
//         }
//     };
//
//     const getBook = (id: string): Book | undefined => {
//         return books.find(book => book.id === id);
//     };
//
//     return {
//         books, // Siempre será un array
//         loading,
//         error,
//         createBook,
//         updateBook,
//         deleteBook,
//         getBook,
//         refreshBooks: loadBooks,
//     };
// }

import {useEffect} from 'react';
import {useBookStore} from "../store/useBookStore.ts";

export function useBooks() {
    const {
        books,
        loading,
        error,
        loadBooks,
        createBook,
        updateBook,
        deleteBook,
        getBook,
        clearError
    } = useBookStore();

    // Cargar libros al montar el componente
    useEffect(() => {
        loadBooks();
    }, [loadBooks]);

    return {
        books,
        loading,
        error,
        createBook,
        updateBook,
        deleteBook,
        getBook,
        refreshBooks: loadBooks,
        clearError,
    };
}