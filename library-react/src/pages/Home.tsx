import {Link} from 'react-router-dom';
import {Button} from '../components/ui/Button';
import {Card, CardContent} from '../components/ui/Card';

export const Home = () => {
    return (
        <div className="space-y-12">
            {/* Hero Section */}
            <section className="text-center py-12">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-5xl font-bold text-white mb-6">
                        Sistema de Gestión de
                        <span className="text-green-400"> Biblioteca</span>
                    </h1>
                    <p className="text-xl text-gray-300 mb-8">
                        Gestiona tu colección de libros de manera eficiente y profesional
                    </p>
                    <div className="flex justify-center space-x-4">
                        <Link to="/books">
                            <Button variant="primary" size="lg">
                                Ver Libros
                            </Button>
                        </Link>
                        <Link to="/books/create">
                            <Button variant="secondary" size="lg">
                                Agregar Libro
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card>
                    <CardContent className="text-center p-6">
                        <div className="text-4xl mb-4">📚</div>
                        <h3 className="text-xl font-semibold text-white mb-2">Gestión Completa</h3>
                        <p className="text-gray-400">
                            Administra todos los aspectos de tu biblioteca en un solo lugar
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="text-center p-6">
                        <div className="text-4xl mb-4">⚡</div>
                        <h3 className="text-xl font-semibold text-white mb-2">Rápido y Eficiente</h3>
                        <p className="text-gray-400">
                            Interfaz optimizada para una experiencia de usuario fluida
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="text-center p-6">
                        <div className="text-4xl mb-4">🔍</div>
                        <h3 className="text-xl font-semibold text-white mb-2">Búsqueda Avanzada</h3>
                        <p className="text-gray-400">
                            Encuentra rápidamente los libros que necesitas
                        </p>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
};