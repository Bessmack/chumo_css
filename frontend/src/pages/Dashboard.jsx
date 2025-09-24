import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SummaryCard from '../components/SummaryCard';
import './Dashboard.css';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState({});
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
    fetchRecentTransactions();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await axios.get('/api/dashboard');
      setDashboardData(response.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      if (error.response?.status === 401) {
        // Token expired or invalid
        localStorage.removeItem('token');
        window.location.reload();
      }
    }
  };

  const fetchRecentTransactions = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/transactions');
      const transactions = response.data.slice(0, 5); // Get last 5 transactions
      setRecentTransactions(transactions);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching transactions:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="dashboard-loading">Loading...</div>;
  }

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      
      <div className="summary-grid">
        <SummaryCard 
          title="Total Balance" 
          amount={dashboardData.totalBalance || 0} 
          trend={dashboardData.totalBalance >= 0 ? 'up' : 'down'}
        />
        <SummaryCard 
          title="Cash Flow" 
          amount={dashboardData.cashFlow || 0} 
          trend={dashboardData.cashFlow >= 0 ? 'up' : 'down'}
        />
        <SummaryCard 
          title="Expenses" 
          amount={dashboardData.expenses || 0}
          subtitle="This month"
        />
        <SummaryCard 
          title="Budget" 
          amount={`${dashboardData.budget || 0}%`}
          subtitle="Usage"
        />
      </div>

      <div className="dashboard-content">
        <div className="chart-section">
          <h2>Financial Overview</h2>
          <div className="chart-placeholder">
            <p>📈 Charts will be implemented here</p>
            <div className="chart-stats">
              <div className="stat">
                <span className="stat-label">Income</span>
                <span className="stat-value text-success">
                  ${((dashboardData.totalBalance || 0) + (dashboardData.expenses || 0)).toLocaleString()}
                </span>
              </div>
              <div className="stat">
                <span className="stat-label">Expenses</span>
                <span className="stat-value text-danger">
                  ${(dashboardData.expenses || 0).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="recent-transactions">
          <h2>Recent Transactions</h2>
          <div className="transactions-list">
            {recentTransactions.map(transaction => (
              <div key={transaction.id} className="recent-transaction-item">
                <span className="transaction-title">{transaction.title}</span>
                <span className={`transaction-amount ${transaction.amount > 0 ? 'text-success' : 'text-danger'}`}>
                  {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toLocaleString()}
                </span>
              </div>
            ))}
            {recentTransactions.length === 0 && (
              <p className="no-transactions">No transactions yet</p>
            )}
          </div>
        </div>
      </div>

      <div className="inspirational-quote">
        <blockquote>
          "A little slumber, a little sleep and poverty will hit you like a thief in the night."
          <footer>— Financial Wisdom</footer>
        </blockquote>
      </div>
    </div>
  );
};

export default Dashboard;