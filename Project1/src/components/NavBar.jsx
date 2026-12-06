import { NavLink } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

function NavBar() {
    const navigate = useNavigate();

    function handleLogout() {

        localStorage.removeItem('accessToken')
        navigate('/login')

    }
    const isLoggedIn = !!localStorage.getItem('accessToken')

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
                    {isLoggedIn
                        ? <NavLink className={({ isActive }) =>
                            `nav-link ${isActive ? 'active' : ''}`
                        } onClick={handleLogout}>Logout</NavLink>
                        : <NavLink className={({ isActive }) =>
                            `nav-link ${isActive ? 'active' : ''}`
                        } to="/login">Login</NavLink>

                    }
                    <NavLink className={({ isActive }) =>
                        `nav-link ${isActive ? 'active' : ''}`}to="/register">Register</NavLink>
                </div>
            </div>
        </nav>
    );
}

export default NavBar;