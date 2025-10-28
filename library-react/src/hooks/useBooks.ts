import {useEffect, useMemo} from 'react';
import {useBookStore} from "../store/useBookStore.ts";

export function useBooks() {
    const {
        books,
        loading,
        error,
        hasLoaded,
        loadBooks,
        createBook,
        updateBook,
        deleteBook,
        getBook,
        clearError
    } = useBookStore();

    // Cargar libros solo una vez al montar
    useEffect(() => {
        if (!hasLoaded && !loading) {
            loadBooks().catch(error => {
                console.error('Error in initial book load:', error);
            });
        }
    }, [hasLoaded, loading, loadBooks]);

    // RefreshBooks forzado
    const refreshBooks = async () => {
        useBookStore.setState({ hasLoaded: false });
        await loadBooks();
    };

    return useMemo(() => ({
        books,
        loading,
        error,
        createBook,
        updateBook,
        deleteBook,
        getBook,
        refreshBooks,
        clearError,
    }), [
        books,
        loading,
        error,
        createBook,
        updateBook,
        deleteBook,
        getBook,
        refreshBooks,
        clearError,
    ]);
}