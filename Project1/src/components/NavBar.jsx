
import { NavLink, useNavigate } from 'react-router-dom';

function NavBar() {
    const navigate = useNavigate();

    const isLoggedIn = !!localStorage.getItem('accessToken');

    function handleLogout() {
        localStorage.removeItem('accessToken');
        navigate('/login');
    }

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark w-100">
            <div className="container-fluid">
                <NavLink className="navbar-brand" to="/">
                    Aurora CS Course Scheduler
                </NavLink>

                <div className="navbar-nav ms-auto">
                    <NavLink
                        className={({ isActive }) =>
                            `nav-link ${isActive ? 'active' : ''}`
                        }
                        to="/"
                        end
                    >
                        Home
                    </NavLink>

                    <NavLink
                        className={({ isActive }) =>
                            `nav-link ${isActive ? 'active' : ''}`
                        }
                        to="/about"
                    >
                        About
                    </NavLink>

                    {isLoggedIn ? (
                        <button
                            className="nav-link"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    ) : (
                        <NavLink className="nav-link" to="/login">
                            Login
                        </NavLink>
                    )}

                    <NavLink className="nav-link" to="/register">
                        Register
                    </NavLink>
                </div>
            </div>
        </nav>
    );
}

export default NavBar;
