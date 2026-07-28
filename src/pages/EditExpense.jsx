import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddExpense.css";

function EditExpense() {

    const navigate = useNavigate();

    const [expense, setExpense] = useState({
        title: "Groceries",
        amount: 1500,
        category: "Food",
        date: "2026-07-26",
        description: "Weekly shopping"
    });

    const handleChange = (e) => {
        setExpense({
            ...expense,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdate = (e) => {

        e.preventDefault();

        alert("Expense Updated Successfully!");

        navigate("/expenses");
    };

    return (

        <div className="add-container">

            <form className="add-form" onSubmit={handleUpdate}>

                <h2>Edit Expense</h2>

                <input
                    type="text"
                    name="title"
                    value={expense.title}
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="amount"
                    value={expense.amount}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="category"
                    value={expense.category}
                    onChange={handleChange}
                />

                <input
                    type="date"
                    name="date"
                    value={expense.date}
                    onChange={handleChange}
                />

                <textarea
                    name="description"
                    value={expense.description}
                    onChange={handleChange}
                />

                <button type="submit">
                    Update Expense
                </button>

            </form>

        </div>

    );
}

export default EditExpense;