function Dashboard() {
  return (
    <div className="dashboard">

      <header className="dashboard-header">
        <div>
          <h1>PaisaLekha</h1>
          <p>Your financial overview</p>
        </div>

        <button className="logout-button">
          Logout
        </button>
      </header>

      <main>

        <section className="welcome-section">
          <p>Good evening 👋</p>
          <h2>Here's your money overview.</h2>
        </section>

        <section className="summary-grid">

          <div className="summary-card">
            <p>Balance</p>
            <h3>₹30,000</h3>
          </div>

          <div className="summary-card">
            <p>Income</p>
            <h3>₹50,000</h3>
          </div>

          <div className="summary-card">
            <p>Expenses</p>
            <h3>₹20,000</h3>
          </div>

        </section>

        <section className="transactions-section">
          <div className="section-header">
            <h2>Recent Transactions</h2>
            <button>View all</button>
          </div>

          <div className="transaction">
            <div>
              <strong>Pizza</strong>
              <p>Food</p>
            </div>

            <span className="expense">- ₹200</span>
          </div>

          <div className="transaction">
            <div>
              <strong>Salary</strong>
              <p>Income</p>
            </div>

            <span className="income">+ ₹30,000</span>
          </div>

          <div className="transaction">
            <div>
              <strong>Transport</strong>
              <p>Travel</p>
            </div>

            <span className="expense">- ₹150</span>
          </div>

        </section>

      </main>

    </div>
  );
}

export default Dashboard;