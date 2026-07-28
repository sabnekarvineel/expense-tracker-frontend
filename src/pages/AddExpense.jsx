import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./AddExpense.css";

function AddExpense() {

    const navigate = useNavigate();

    const [expense, setExpense] = useState({
        title: "",
        amount: "",
        category: "",
        date: "",
        description: ""
    });

    const handleChange = (e) => {
        setExpense({
            ...expense,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await api.post("/expenses", expense);

            alert("Expense Added Successfully!");

            navigate("/expenses");

        } catch (error) {

            console.error(error);

            alert("Failed to add expense.");

        }

    };

    return (

        <div className="add-container">

            <form className="add-form" onSubmit={handleSubmit}>

                <h2>Add Expense</h2>

                <input
                    type="text"
                    name="title"
                    placeholder="Expense Title"
                    value={expense.title}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="amount"
                    placeholder="Amount"
                    value={expense.amount}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="category"
                    placeholder="Category"
                    value={expense.category}
                    onChange={handleChange}
                    required
                />

                <input
                    type="date"
                    name="date"
                    value={expense.date}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="description"
                    placeholder="Description"
                    value={expense.description}
                    onChange={handleChange}
                />

                <button type="submit">
                    Save Expense
                </button>

            </form>

        </div>

    );

}

export default AddExpense;