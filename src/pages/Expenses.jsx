
import { useEffect, useState } from "react";
import axios from "axios";

function Expenses() {
    const [expenses, setExpenses] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [editingExpenseId, setEditingExpenseId] = useState(null);

    const [showCategoryForm, setShowCategoryForm] = useState(false);
    const [categoryName, setCategoryName] = useState("");
    const [categoryDescription, setCategoryDescription] = useState("");

    const [form, setForm] = useState({
        categoryId: "",
        amount: "",
        paymentMethod: "",
        description: "",
        expenseDate: new Date().toISOString().split("T")[0],
    });

    const token = localStorage.getItem("token");

    const headers = {
        Authorization: `Bearer ${token}`,
    };

    const fetchData = async () => {
        try {
            const [expenseResponse, categoryResponse] = await Promise.all([
                axios.get("http://localhost:8080/expenses", { headers }),
                axios.get("http://localhost:8080/categories", { headers }),
            ]);

            setExpenses(expenseResponse.data);
            setCategories(categoryResponse.data);
        } catch (error) {
            console.error(error);
            setMessage("Unable to load expenses or categories.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleChange = (event) => {
        setForm({
            ...form,
            [event.target.name]: event.target.value,
        });
    };

    const resetForm = () => {
        setForm({
            categoryId: "",
            amount: "",
            paymentMethod: "",
            description: "",
            expenseDate: new Date().toISOString().split("T")[0],
        });

        setEditingExpenseId(null);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const expenseData = {
            ...form,
            categoryId: Number(form.categoryId),
            amount: Number(form.amount),
        };

        try {
            if (editingExpenseId) {
                await axios.put(
                    `http://localhost:8080/expenses/${editingExpenseId}`,
                    expenseData,
                    { headers }
                );

                setMessage("Expense updated successfully!");
            } else {
                await axios.post(
                    "http://localhost:8080/expenses",
                    expenseData,
                    { headers }
                );

                setMessage("Expense added successfully!");
            }

            resetForm();
            await fetchData();

        } catch (error) {
            console.error(error);
            setMessage(
                error.response?.data?.message || "Failed to save expense."
            );
        }
    };

    const handleEdit = (expense) => {
        setEditingExpenseId(expense.expenseId);

        setForm({
            categoryId: String(expense.categoryId),
            amount: expense.amount,
            paymentMethod: expense.paymentMethod,
            description: expense.description || "",
            expenseDate: expense.expenseDate,
        });

        setMessage("");
    };

    const handleAddCategory = async () => {
        if (!categoryName.trim()) {
            setMessage("Category name is required.");
            return;
        }

        try {
            const response = await axios.post(
                "http://localhost:8080/categories",
                {
                    name: categoryName.trim(),
                    description: categoryDescription.trim(),
                },
                { headers }
            );

            const newCategory = response.data;

            setCategories((previous) => [...previous, newCategory]);

            setForm((previous) => ({
                ...previous,
                categoryId: String(newCategory.categoryId),
            }));

            setCategoryName("");
            setCategoryDescription("");
            setShowCategoryForm(false);

            setMessage("Category added successfully!");

        } catch (error) {
            console.error(error);
            setMessage(
                error.response?.data?.message || "Failed to add category."
            );
        }
    };

    const handleDelete = async (expenseId) => {
        if (!window.confirm("Delete this expense?")) return;

        try {
            await axios.delete(
                `http://localhost:8080/expenses/${expenseId}`,
                { headers }
            );

            setMessage("Expense deleted successfully!");

            if (editingExpenseId === expenseId) {
                resetForm();
            }

            await fetchData();

        } catch (error) {
            console.error(error);
            setMessage("Failed to delete expense.");
        }
    };

    if (loading) return <p>Loading expenses...</p>;

    return (
        <div style={{ padding: "30px" }}>
            <h1>PaisaLekha Expenses</h1>
            <p>Manage your daily expenses</p>

            {message && <p>{message}</p>}

            <h2>{editingExpenseId ? "Update Expense" : "Add Expense"}</h2>

            <form onSubmit={handleSubmit}>
                <label>Category</label>

                <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <select
                        name="categoryId"
                        value={form.categoryId}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select category</option>

                        {categories.map((category) => (
                            <option
                                key={category.categoryId}
                                value={category.categoryId}
                            >
                                {category.name}
                            </option>
                        ))}
                    </select>

                    <button
                        type="button"
                        onClick={() => setShowCategoryForm(!showCategoryForm)}
                    >
                        + Add Category
                    </button>
                </div>

                {showCategoryForm && (
                    <div style={{
                        marginTop: "12px",
                        padding: "15px",
                        border: "1px solid #ddd",
                        borderRadius: "8px",
                        maxWidth: "400px"
                    }}>
                        <h3>New Category</h3>

                        <input
                            type="text"
                            placeholder="Category name"
                            value={categoryName}
                            maxLength="100"
                            onChange={(event) => setCategoryName(event.target.value)}
                        />

                        <br /><br />

                        <input
                            type="text"
                            placeholder="Description (optional)"
                            value={categoryDescription}
                            maxLength="500"
                            onChange={(event) => setCategoryDescription(event.target.value)}
                        />

                        <br /><br />

                        <button type="button" onClick={handleAddCategory}>
                            Save Category
                        </button>

                        <button
                            type="button"
                            onClick={() => setShowCategoryForm(false)}
                        >
                            Cancel
                        </button>
                    </div>
                )}

                <br /><br />

                <label>Amount</label>
                <input
                    type="number"
                    name="amount"
                    value={form.amount}
                    onChange={handleChange}
                    min="0.01"
                    step="0.01"
                    required
                />

                <br /><br />

                <label>Payment Method</label>
                <select
                    name="paymentMethod"
                    value={form.paymentMethod}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select payment method</option>
                    <option value="CASH">Cash</option>
                    <option value="UPI">UPI</option>
                    <option value="CARD">Card</option>
                    <option value="BANK_TRANSFER">Bank Transfer</option>
                </select>

                <br /><br />

                <label>Description</label>
                <input
                    type="text"
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="What did you spend on?"
                />

                <br /><br />

                <label>Date</label>
                <input
                    type="date"
                    name="expenseDate"
                    value={form.expenseDate}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <button type="submit">
                    {editingExpenseId ? "Update Expense" : "Add Expense"}
                </button>

                {editingExpenseId && (
                    <button type="button" onClick={resetForm}>
                        Cancel
                    </button>
                )}
            </form>

            <hr />

            <h2>All Expenses</h2>

            {expenses.length === 0 ? (
                <p>No expenses recorded yet.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Category</th>
                            <th>Amount</th>
                            <th>Payment</th>
                            <th>Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {expenses.map((expense) => (
                            <tr key={expense.expenseId}>
                                <td>{expense.categoryName}</td>
                                <td>₹{expense.amount}</td>
                                <td>{expense.paymentMethod}</td>
                                <td>{expense.expenseDate}</td>
                                <td>
                                    <button onClick={() => handleEdit(expense)}>
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(expense.expenseId)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default Expenses;
