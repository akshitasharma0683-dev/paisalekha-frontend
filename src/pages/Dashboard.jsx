
import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    "http://localhost:8080/dashboard",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                setDashboard(response.data);
            } catch (err) {
                setError("Unable to load dashboard data.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    if (loading) return <p>Loading dashboard...</p>;
    if (error) return <p>{error}</p>;

    const formatCurrency = (amount) =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
        }).format(amount || 0);

    return (
        <div style={{ padding: "30px" }}>
            <h1>PaisaLekha Dashboard</h1>
            <p>Your financial overview</p>

            <div className="dashboard-cards">
                <div className="dashboard-card">
                    <h3>Total Balance</h3>
                    <h2>{formatCurrency(dashboard.balance)}</h2>
                </div>

                <div className="dashboard-card">
                    <h3>Total Income</h3>
                    <h2>{formatCurrency(dashboard.totalIncome)}</h2>
                </div>

                <div className="dashboard-card">
                    <h3>Total Expenses</h3>
                    <h2>{formatCurrency(dashboard.totalExpense)}</h2>
                </div>

                <div className="dashboard-card">
                    <h3>Total Categories</h3>
                    <h2>{dashboard.totalCategories}</h2>
                </div>
            </div>

            <h2>Recent Expenses</h2>

            {dashboard.recentExpenses.length === 0 ? (
                <p>No expenses recorded yet.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Category</th>
                            <th>Amount</th>
                            <th>Payment Method</th>
                            <th>Date</th>
                        </tr>
                    </thead>

                    <tbody>
                        {dashboard.recentExpenses.map((expense) => (
                            <tr key={expense.expenseId}>
                                <td>{expense.categoryName}</td>
                                <td>{formatCurrency(expense.amount)}</td>
                                <td>{expense.paymentMethod}</td>
                                <td>{expense.expenseDate}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default Dashboard;
