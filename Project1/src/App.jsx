import './App.css';
import { Routes, Route, Link , Navigate} from 'react-router-dom';

import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import NavBar from './components/NavBar.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';


function App() {
    function RequireAuth({ children }) {
        const token = localStorage.getItem('accessToken')
        if (!token) return <Navigate to='/login' replace />
        return children
    }

    return (
        <>
            <NavBar />
            <main className="container my-4">
                <h2 className="mb-3">Computer Science Course Catalog</h2>
                <Routes>
                    <Route path="/" element={<RequireAuth><HomePage /></RequireAuth>
                                    } />
                    <Route path="/login"    element={<LoginPage    />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route
                        path="*"
                        element={
                            <div className="text-center mt-5">
                                <h2>404 — Page Not Found</h2>
                                <Link to="/">Back to Home</Link>
                            </div>
                        }
                    />
                </Routes>
            </main>
        </>
    );
}

export default App;
