import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { Books } from './pages/Books';
import { CreateBook } from './pages/CreateBook';
import { EditBook } from './pages/EditBook';
import { BookDetail } from './pages/BookDetail';

function App() {
    return (
        <Router>
            <Layout>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/books" element={<Books />} />
                    <Route path="/books/create" element={<CreateBook />} />
                    <Route path="/books/edit/:id" element={<EditBook />} />
                    <Route path="/books/:id" element={<BookDetail />} />
                </Routes>
            </Layout>
        </Router>
    );
}

export default App;