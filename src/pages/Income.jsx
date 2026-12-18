
import { useEffect, useState } from "react";
import axios from "axios";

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

    if (loading) return <p>Loading income...</p>;

    return (
        <div style={{ padding: "30px" }}>
            <h1>PaisaLekha Income</h1>
            <p>Manage your income records</p>

            {message && <p>{message}</p>}

            <h2>{editingIncomeId ? "Update Income" : "Add Income"}</h2>

            <form onSubmit={handleSubmit}>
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

                <label>Source</label>
                <input
                    type="text"
                    name="source"
                    value={form.source}
                    onChange={handleChange}
                    placeholder="Salary, Freelancing, etc."
                    maxLength="100"
                    required
                />

                <br /><br />

                <label>Income Date</label>
                <input
                    type="date"
                    name="incomeDate"
                    value={form.incomeDate}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <button type="submit">
                    {editingIncomeId ? "Update Income" : "Add Income"}
                </button>

                {editingIncomeId && (
                    <button type="button" onClick={resetForm}>
                        Cancel
                    </button>
                )}
            </form>

            <hr />

            <h2>All Income Records</h2>

            {incomes.length === 0 ? (
                <p>No income records yet.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Source</th>
                            <th>Amount</th>
                            <th>Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {incomes.map((income) => (
                            <tr key={income.incomeId}>
                                <td>{income.source}</td>
                                <td>₹{income.amount}</td>
                                <td>{income.incomeDate}</td>
                                <td>
                                    <button
                                        onClick={() => handleEdit(income)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() =>
                                            handleDelete(income.incomeId)
                                        }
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

export default Income;
