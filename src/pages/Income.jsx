
import { useEffect, useState } from "react";
import axios from "axios";
import "../css/income.css";
function Income() {
    const [incomes, setIncomes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [editingIncomeId, setEditingIncomeId] = useState(null);

    const [form, setForm] = useState({
        amount: "",
        source: "",
        incomeDate: new Date().toISOString().split("T")[0],
    });

    const token = localStorage.getItem("token");

    const headers = {
        Authorization: `Bearer ${token}`,
    };

    const fetchIncomes = async () => {
        try {
            const response = await axios.get(
                "http://localhost:8080/income",
                { headers }
            );
            setIncomes(response.data);
        } catch (error) {
            console.error(error);
            setMessage("Unable to load income records.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchIncomes();
    }, []);

    const handleChange = (event) => {
        setForm({
            ...form,
            [event.target.name]: event.target.value,
        });
    };

    const resetForm = () => {
        setForm({
            amount: "",
            source: "",
            incomeDate: new Date().toISOString().split("T")[0],
        });
        setEditingIncomeId(null);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const incomeData = {
            amount: Number(form.amount),
            source: form.source,
            incomeDate: form.incomeDate,
        };

        try {
            if (editingIncomeId) {
                await axios.put(
                    `http://localhost:8080/income/${editingIncomeId}`,
                    incomeData,
                    { headers }
                );
                setMessage("Income updated successfully!");
            } else {
                await axios.post(
                    "http://localhost:8080/income",
                    incomeData,
                    { headers }
                );
                setMessage("Income added successfully!");
            }

            resetForm();
            await fetchIncomes();

        } catch (error) {
            console.error(error);
            setMessage(
                error.response?.data?.message || "Failed to save income."
            );
        }
    };

    const handleEdit = (income) => {
        setEditingIncomeId(income.incomeId);

        setForm({
            amount: income.amount,
            source: income.source,
            incomeDate: income.incomeDate,
        });

        setMessage("");
    };

    const handleDelete = async (incomeId) => {
        if (!window.confirm("Delete this income record?")) return;

        try {
            await axios.delete(
                `http://localhost:8080/income/${incomeId}`,
                { headers }
            );

            setMessage("Income deleted successfully!");

            if (editingIncomeId === incomeId) {
                resetForm();
            }

            await fetchIncomes();

        } catch (error) {
            console.error(error);
            setMessage("Failed to delete income.");
        }
    };

    const formatCurrency = (amount) =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2,
        }).format(amount || 0);

    const totalIncome = incomes.reduce(
        (total, income) => total + Number(income.amount || 0),
        0
    );

    if (loading) {
        return <div className="page-container"><p>Loading income...</p></div>;
    }

    return (
        <div className="page-container">

            <div className="page-heading">
                <div>
                    <h1>Income</h1>
                    <p>Track and manage all your earnings.</p>
                </div>

                <div className="heading-icon income-icon">↗</div>
            </div>

            <div className="summary-grid">
                <div className="summary-card income-summary">
                    <div className="summary-label">Total Income</div>
                    <div className="summary-value">
                        {formatCurrency(totalIncome)}
                    </div>
                    <div className="summary-note">
                        Across all recorded transactions
                    </div>
                </div>

                <div className="summary-card">
                    <div className="summary-label">Total Transactions</div>
                    <div className="summary-value">{incomes.length}</div>
                    <div className="summary-note">
                        Income records added
                    </div>
                </div>
            </div>

            {message && (
                <div className="status-message">{message}</div>
            )}

            <div className="content-card">
                <div className="card-heading">
                    <div>
                        <h2>
                            {editingIncomeId ? "Edit Income" : "Add New Income"}
                        </h2>
                        <p>Enter the details of your income.</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="income-form">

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
                        <label>Income Source</label>
                        <input
                            type="text"
                            name="source"
                            value={form.source}
                            onChange={handleChange}
                            placeholder="Salary, Freelancing, etc."
                            maxLength="100"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Income Date</label>
                        <input
                            type="date"
                            name="incomeDate"
                            value={form.incomeDate}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="primary-btn">
                            {editingIncomeId ? "Save Changes" : "+ Add Income"}
                        </button>

                        {editingIncomeId && (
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
                        <h2>Income History</h2>
                        <p>Your previously recorded income.</p>
                    </div>
                    <span className="record-count">
                        {incomes.length} records
                    </span>
                </div>

                {incomes.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">₹</div>
                        <h3>No income records yet</h3>
                        <p>Add your first income entry to get started.</p>
                    </div>
                ) : (
                    <div className="table-wrapper">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Income Source</th>
                                    <th>Amount</th>
                                    <th>Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {incomes.map((income) => (
                                    <tr key={income.incomeId}>
                                        <td>
                                            <div className="transaction-name">
                                                <span className="transaction-icon income-icon">
                                                    ↗
                                                </span>
                                                <span>{income.source}</span>
                                            </div>
                                        </td>

                                        <td className="income-amount">
                                            +{formatCurrency(income.amount)}
                                        </td>

                                        <td>{income.incomeDate}</td>

                                        <td>
                                            <div className="table-actions">
                                                <button
                                                    className="edit-btn"
                                                    onClick={() => handleEdit(income)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="delete-btn"
                                                    onClick={() => handleDelete(income.incomeId)}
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

export default Income;
