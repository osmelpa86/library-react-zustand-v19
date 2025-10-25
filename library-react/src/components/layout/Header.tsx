import { Link, useLocation } from 'react-router-dom';

export const Header= () => {
    const location = useLocation();

    const navItems = [
        { path: '/', label: 'Inicio' },
        { path: '/books', label: 'Libros' },
        { path: '/books/create', label: 'Agregar Libro' },
    ];

    return (
        <header className="bg-gray-900 border-b border-green-500/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                            <span className="text-gray-900 font-bold text-lg">B</span>
                        </div>
                        <span className="text-xl font-bold text-green-400">Biblioteca</span>
                    </Link>

                    <nav className="flex space-x-8">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                                    location.pathname === item.path
                                        ? 'text-green-400 bg-green-500/10 border border-green-500/30'
                                        : 'text-gray-300 hover:text-green-400 hover:bg-green-500/5'
                                }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                </div>
            </div>
        </header>
    );
};