import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./ExpenseList.css";

function ExpenseList() {

    const navigate = useNavigate();

    const [expenses, setExpenses] = useState([]);

    useEffect(() => {
        fetchExpenses();
    }, []);

    const fetchExpenses = async () => {
        try {
            const response = await api.get("/expenses");
            setExpenses(response.data);
        } catch (error) {
            console.error("Error fetching expenses:", error);
            alert("Failed to load expenses.");
        }
    };

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this expense?"
        );

        if (!confirmDelete) return;

        try {

            await api.delete(`/expenses/${id}`);

            alert("Expense deleted successfully!");

            fetchExpenses();

        } catch (error) {

            console.error("Delete Error:", error);

            alert("Failed to delete expense.");

        }
    };

    return (

        <div className="expense-container">

            <h1>Expense List</h1>

            <table>

                <thead>

                    <tr>
                        <th>Title</th>
                        <th>Amount</th>
                        <th>Category</th>
                        <th>Date</th>
                        <th>Description</th>
                        <th>Action</th>
                    </tr>

                </thead>

                <tbody>

                    {expenses.length > 0 ? (

                        expenses.map((expense) => (

                            <tr key={expense.id}>

                                <td>{expense.title}</td>
                                <td>₹{expense.amount}</td>
                                <td>{expense.category}</td>
                                <td>{expense.date}</td>
                                <td>{expense.description}</td>

                                <td>

                                    <button
                                        className="edit-btn"
                                        onClick={() =>
                                            navigate(`/edit-expense/${expense.id}`)
                                        }
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() => handleDelete(expense.id)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))

                    ) : (

                        <tr>

                            <td colSpan="6" style={{ textAlign: "center" }}>
                                No expenses found.
                            </td>

                        </tr>

                    )}

                </tbody>

            </table>

            <button
                className="back-btn"
                onClick={() => navigate("/dashboard")}
            >
                Back
            </button>

        </div>

    );
}

export default ExpenseList;