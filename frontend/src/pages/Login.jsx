import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import { loginUser } from "../services/auth";
import { useAuth } from "../context/AuthContext";

function Login() {

    const navigate = useNavigate();
    const location = useLocation();

    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const from = location.state?.from || "/";

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setLoading(true);

        try {

            const user = await loginUser(email, password);

            login(user);

            navigate(from, { replace: true });

        } catch (err) {

            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to log in."
            );

        } finally {

            setLoading(false);

        }
    };

    return (

        <div className="login-container">

            <div className="login-card">

                <h2>Welcome Back</h2>

                <p>Log in to your Food Delivery account.</p>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">

                        <label htmlFor="email">
                            Email Address
                        </label>

                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                            placeholder="Enter your email"
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label htmlFor="password">
                            Password
                        </label>

                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                            placeholder="Enter your password"
                            required
                        />

                    </div>

                    {error && (
                        <p className="login-error">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="login-button"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

            </div>

        </div>

    );
}

export default Login;