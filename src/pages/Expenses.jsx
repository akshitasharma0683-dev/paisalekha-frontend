
import { useEffect, useState } from "react";
import axios from "axios";
import "../css/expenses.css";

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
        window.scrollTo({ top: 0, behavior: "smooth" });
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

    const formatCurrency = (amount) =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
        }).format(amount || 0);

    const totalExpense = expenses.reduce(
        (total, expense) => total + Number(expense.amount || 0),
        0
    );

    if (loading) return <p>Loading expenses...</p>;

    return (
        <div className="page-container">
            <div className="page-heading">
                <div>
                    <h1>Expenses</h1>
                    <p>Track and manage your daily spending.</p>
                </div>

                <div className="heading-icon expense-icon">
                    ₹
                </div>
            </div>

            {message && (
                <div className="status-message">
                    {message}
                </div>
            )}

            <div className="summary-grid">
                <div className="summary-card expense-summary">
                    <div className="summary-label">Total Expenses</div>
                    <div className="summary-value">
                        {formatCurrency(totalExpense)}
                    </div>
                    <div className="summary-note">
                        Your recorded spending
                    </div>
                </div>

                <div className="summary-card">
                    <div className="summary-label">Total Transactions</div>
                    <div className="summary-value">
                        {expenses.length}
                    </div>
                    <div className="summary-note">
                        Expenses recorded so far
                    </div>
                </div>
            </div>

            <div className="content-card">
                <div className="card-heading">
                    <div>
                        <h2>
                            {editingExpenseId ? "Update Expense" : "Add Expense"}
                        </h2>
                        <p>
                            {editingExpenseId
                                ? "Edit your expense details below."
                                : "Enter the details of your transaction."}
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="income-form">
                    <div className="form-group">
                        <label>Category</label>

                        <div className="category-select-row">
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
                                className="add-category-btn"
                                onClick={() =>
                                    setShowCategoryForm(!showCategoryForm)
                                }
                            >
                                + Add
                            </button>
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Amount (₹)</label>
                        <input
                            type="number"
                            name="amount"
                            value={form.amount}
                            onChange={handleChange}
                            placeholder="Enter amount"
                            min="0.01"
                            step="0.01"
                            required
                        />
                    </div>

                    <div className="form-group">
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
                    </div>

                    {showCategoryForm && (
                        <div className="category-creator">
                            <h3>Create New Category</h3>

                            <div className="category-creator-fields">
                                <input
                                    type="text"
                                    placeholder="Category name"
                                    value={categoryName}
                                    maxLength="100"
                                    onChange={(event) =>
                                        setCategoryName(event.target.value)
                                    }
                                />

                                <input
                                    type="text"
                                    placeholder="Description (optional)"
                                    value={categoryDescription}
                                    maxLength="500"
                                    onChange={(event) =>
                                        setCategoryDescription(event.target.value)
                                    }
                                />
                            </div>

                            <div className="form-actions">
                                <button
                                    type="button"
                                    className="primary-btn"
                                    onClick={handleAddCategory}
                                >
                                    Save Category
                                </button>

                                <button
                                    type="button"
                                    className="secondary-btn"
                                    onClick={() => setShowCategoryForm(false)}
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    )}

                    <div className="form-group">
                        <label>Description</label>
                        <input
                            type="text"
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            placeholder="What did you spend on?"
                        />
                    </div>

                    <div className="form-group">
                        <label>Date</label>
                        <input
                            type="date"
                            name="expenseDate"
                            value={form.expenseDate}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="primary-btn expense-btn">
                            {editingExpenseId ? "Update Expense" : "Add Expense"}
                        </button>

                        {editingExpenseId && (
                            <button
                                type="button"
                                className="secondary-btn"
                                onClick={resetForm}
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            <div className="content-card">
                <div className="card-heading">
                    <div>
                        <h2>All Expenses</h2>
                        <p>View and manage your recorded transactions.</p>
                    </div>

                    <span className="record-count">
                        {expenses.length} Records
                    </span>
                </div>

                {expenses.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon expense-empty-icon">
                            ₹
                        </div>
                        <h3>No expenses yet</h3>
                        <p>Your recorded expenses will appear here.</p>
                    </div>
                ) : (
                    <div className="table-wrapper">
                        <table className="data-table">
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
                                        <td>
                                            <div className="transaction-name">
                                                <span className="transaction-icon expense-row-icon">
                                                    ₹
                                                </span>
                                                {expense.categoryName}
                                            </div>
                                        </td>

                                        <td className="expense-amount">
                                            {formatCurrency(expense.amount)}
                                        </td>

                                        <td>{expense.paymentMethod}</td>
                                        <td>{expense.expenseDate}</td>

                                        <td>
                                            <div className="table-actions">
                                                <button
                                                    className="edit-btn"
                                                    onClick={() =>
                                                        handleEdit(expense)
                                                    }
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="delete-btn"
                                                    onClick={() =>
                                                        handleDelete(expense.expenseId)
                                                    }
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Expenses;
