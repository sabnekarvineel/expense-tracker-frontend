import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Dashboard.css";

function Dashboard() {

    const navigate = useNavigate();

    const [totalExpense, setTotalExpense] = useState(0);

    useEffect(() => {
        fetchSummary();
    }, []);

    const fetchSummary = async () => {

        try {

            const response = await api.get("/expenses/total");

            setTotalExpense(response.data.totalExpense);

        } catch (error) {

            console.error("Error fetching total expense:", error);

            alert("Failed to load dashboard.");

        }

    };

    const logout = () => {

        localStorage.removeItem("token");

        navigate("/");

    };

    return (

        <div className="dashboard-container">

            <div className="dashboard-card">

                <h1>
                    Expense
                    <br />
                    Tracker
                </h1>

                <h2>Welcome 👋</h2>

                <div className="summary-card">

                    <h3>Total Expense</h3>

                    <p>₹ {totalExpense}</p>

                </div>

                <button onClick={() => navigate("/add-expense")}>
                    Add Expense
                </button>

                <button onClick={() => navigate("/expenses")}>
                    View Expenses
                </button>

                <button
                    className="logout-btn"
                    onClick={logout}
                >
                    Logout
                </button>

            </div>

        </div>

    );

}

export default Dashboard;