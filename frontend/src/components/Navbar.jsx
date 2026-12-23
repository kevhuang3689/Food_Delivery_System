import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

const Navbar = () => {

    const { user, isAuthenticated, logout } = useAuth();

    const navigate = useNavigate();

    const handleLogout = () => {

        logout();

        navigate("/");

    };

    return (

        <nav className="navbar">

            <Link to="/" className="navbar-logo">
                Food Delivery
            </Link>

            <div className="navbar-links">

                <Link to="/">
                    Home
                </Link>

                <Link to="/restaurants">
                    Restaurants
                </Link>

                {isAuthenticated ? (

                    <>

                        <Link to="/cart">
                            Cart
                        </Link>

                        <span className="navbar-user">
                            Hello, {user?.name}
                        </span>

                        <button
                            onClick={handleLogout}
                            className="navbar-button"
                        >
                            Logout
                        </button>

                    </>

                ) : (

                    <Link to="/login">
                        Login
                    </Link>

                )}

            </div>

        </nav>

    );

};

export default Navbar;