import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Login.css";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response = await api.post("/auth/login", {
                email,
                password
            });

            console.log("Login Response:", response.data);
            console.log("Token:", response.data.token);

            if (!response.data.token) {
                alert("No token received from server.");
                return;
            }

            localStorage.setItem("token", response.data.token);

            console.log("Saved Token:", localStorage.getItem("token"));

            alert("Login Successful!");

            navigate("/dashboard");

        } catch (error) {

            console.error("Login Error:", error);

            console.log("Status:", error.response?.status);
            console.log("Response:", error.response?.data);

            alert("Invalid Email or Password");

        }

    };

    return (

        <div className="login-container">

            <form className="login-form" onSubmit={handleLogin}>

                <h1>Expense Tracker</h1>

                <h2>Login</h2>

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">
                    Login
                </button>

                <p>
                    Don't have an account?{" "}
                    <Link to="/register">
                        Register
                    </Link>
                </p>

            </form>

        </div>

    );

}

export default Login;