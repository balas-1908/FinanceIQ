import React from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORY_COLORS } from '../../data/mockData';
import {
  TrendingUp, TrendingDown, Target, Award,
  AlertTriangle, CheckCircle, Lightbulb
} from 'lucide-react';
import { MonthlyComparisonChart } from '../dashboard/Charts';
import './InsightsPanel.css';

const fmt = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

const InsightCard = ({ icon: Icon, color, title, value, description, type }) => (
  <div className={`insight-card card ${type || ''}`}>
    <div className="insight-card-icon" style={{ background: `${color}18`, color }}>
      <Icon size={20} />
    </div>
    <div className="insight-card-content">
      <p className="insight-card-title">{title}</p>
      <p className="insight-card-value">{value}</p>
      <p className="insight-card-desc">{description}</p>
    </div>
  </div>
);

const InsightsPanel = () => {
  const { summary, state } = useApp();
  const { transactions } = state;
  const { categoryBreakdown, monthlyTrend, income, expenses, savings } = summary;

  // Highest spending category
  const [topCat, topAmt] = Object.entries(categoryBreakdown)
    .filter(([k]) => !['Salary', 'Freelance', 'Investment'].includes(k))
    .sort((a, b) => b[1] - a[1])[0] || ['N/A', 0];

  // Average daily spend (current month)
  const today = new Date(2026, 3, 2);
  const currMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
  const currExpenses = transactions.filter(t => t.type === 'expense' && t.date.startsWith(currMonth));
  const totalCurrExp = currExpenses.reduce((s, t) => s + t.amount, 0);
  const daysElapsed = today.getDate();
  const avgDailySpend = Math.round(totalCurrExp / daysElapsed);

  // Month-over-month
  const [curM, prevM] = monthlyTrend.slice(-2);
  const expenseChange = prevM?.expenses ? Math.round(((curM?.expenses - prevM?.expenses) / prevM?.expenses) * 100) : 0;

  // Top description (most frequent merchant)
  const descCount = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    descCount[t.description] = (descCount[t.description] || 0) + 1;
  });
  const topMerchant = Object.entries(descCount).sort((a, b) => b[1] - a[1])[0] || ['N/A', 0];

  // Savings goal (target: 30%)
  const savingsGoalPct = Math.min(Math.round((savings / 30) * 100), 100);

  const insightCards = [
    {
      icon: Award,
      color: CATEGORY_COLORS[topCat] || '#6C63FF',
      title: 'Highest Spending Category',
      value: topCat,
      description: `Total spent: ${fmt(topAmt)}`,
    },
    {
      icon: expenseChange > 0 ? TrendingUp : TrendingDown,
      color: expenseChange > 0 ? '#FF6B6B' : '#51CF66',
      title: 'Expense vs Last Month',
      value: `${expenseChange > 0 ? '+' : ''}${expenseChange}%`,
      description: expenseChange > 0 ? 'Expenses increased this month' : 'Great! Expenses decreased',
    },
    {
      icon: Target,
      color: '#4ECDC4',
      title: 'Avg. Daily Spend',
      value: fmt(avgDailySpend),
      description: `${daysElapsed} days elapsed this month`,
    },
    {
      icon: Lightbulb,
      color: '#FFD43B',
      title: 'Most Frequent Purchase',
      value: topMerchant[0],
      description: `Purchased ${topMerchant[1]} times`,
    },
  ];

  return (
    <div className="insights-section fade-in">
      {/* Insight Cards */}
      <div className="insights-grid">
        {insightCards.map((card, i) => (
          <InsightCard key={i} {...card} />
        ))}
      </div>

      {/* Savings Goal */}
      <div className="card savings-goal-card">
        <div className="savings-goal-header">
          <div>
            <h3 className="chart-title">Savings Goal Progress</h3>
            <p className="chart-subtitle">Target: 30% savings rate</p>
          </div>
          <div className={`savings-badge ${savings >= 30 ? 'success' : savings >= 20 ? 'warning' : 'danger'}`}>
            {savings >= 30 ? <CheckCircle size={16} /> : <AlertTriangle size={16} />}
            {savings}% achieved
          </div>
        </div>
        <div className="savings-progress-bar">
          <div
            className={`savings-progress-fill ${savings >= 30 ? 'fill-success' : savings >= 20 ? 'fill-warning' : 'fill-danger'}`}
            style={{ width: `${savingsGoalPct}%` }}
          />
        </div>
        <div className="savings-progress-labels">
          <span>0%</span>
          <span>15%</span>
          <span>30% (goal)</span>
        </div>

        <div className="savings-stats">
          <div className="savings-stat">
            <p className="savings-stat-label">Monthly Income</p>
            <p className="savings-stat-value text-income">{fmt(income)}</p>
          </div>
          <div className="savings-stat">
            <p className="savings-stat-label">Monthly Expenses</p>
            <p className="savings-stat-value text-expense">{fmt(expenses)}</p>
          </div>
          <div className="savings-stat">
            <p className="savings-stat-label">Net Savings</p>
            <p className={`savings-stat-value ${income - expenses >= 0 ? 'text-income' : 'text-expense'}`}>
              {fmt(income - expenses)}
            </p>
          </div>
          <div className="savings-stat">
            <p className="savings-stat-label">Savings Rate</p>
            <p className="savings-stat-value text-accent">{savings}%</p>
          </div>
        </div>
      </div>

      {/* Category Spending Table */}
      <div className="card category-breakdown-card">
        <div className="chart-card-header">
          <div>
            <h3 className="chart-title">Category Spending Breakdown</h3>
            <p className="chart-subtitle">All-time expense totals by category</p>
          </div>
        </div>
        <div className="category-table">
          {Object.entries(categoryBreakdown)
            .sort((a, b) => b[1] - a[1])
            .map(([cat, amt]) => {
              const total = Object.values(categoryBreakdown).reduce((s, v) => s + v, 0);
              const pct = Math.round((amt / total) * 100);
              return (
                <div key={cat} className="category-row">
                  <div className="category-row-left">
                    <span className="category-dot" style={{ background: CATEGORY_COLORS[cat] || '#94A3B8' }} />
                    <span className="category-name">{cat}</span>
                  </div>
                  <div className="category-row-bar">
                    <div className="category-bar-track">
                      <div
                        className="category-bar-fill"
                        style={{ width: `${pct}%`, background: CATEGORY_COLORS[cat] || '#94A3B8' }}
                      />
                    </div>
                  </div>
                  <span className="category-pct">{pct}%</span>
                  <span className="category-amt">{fmt(amt)}</span>
                </div>
              );
            })
          }
        </div>
      </div>

      {/* Monthly Comparison */}
      <MonthlyComparisonChart />
    </div>
  );
};

export default InsightsPanel;
