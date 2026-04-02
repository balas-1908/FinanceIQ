import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Wallet, TrendingUp, TrendingDown, PiggyBank,
  ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import './SummaryCards.css';

const fmt = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

const SummaryCard = ({ title, value, icon: Icon, color, change, changeLabel, gradient }) => (
  <div className={`summary-card ${color}`} style={{ '--grad': gradient }}>
    <div className="summary-card-header">
      <p className="summary-card-label">{title}</p>
      <div className="summary-card-icon">
        <Icon size={18} />
      </div>
    </div>
    <div className="summary-card-value">{value}</div>
    {change !== undefined && (
      <div className={`summary-card-change ${change >= 0 ? 'positive' : 'negative'}`}>
        {change >= 0 ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
        <span>{Math.abs(change)}% vs last month</span>
      </div>
    )}
    {changeLabel && !change && (
      <div className="summary-card-sublabel">{changeLabel}</div>
    )}
  </div>
);

const SummaryCards = () => {
  const { summary } = useApp();
  const { balance, income, expenses, savings, prevIncome, prevExpenses } = summary;

  const incomeChange = prevIncome ? Math.round(((income - prevIncome) / prevIncome) * 100) : 0;
  const expenseChange = prevExpenses ? Math.round(((expenses - prevExpenses) / prevExpenses) * 100) : 0;

  const cards = [
    {
      title: 'Total Balance',
      value: fmt(balance),
      icon: Wallet,
      color: 'card-purple',
      gradient: 'linear-gradient(135deg, #6C63FF 0%, #9C82D8 100%)',
      changeLabel: 'All-time net balance',
    },
    {
      title: 'Monthly Income',
      value: fmt(income),
      icon: TrendingUp,
      color: 'card-green',
      gradient: 'linear-gradient(135deg, #51CF66 0%, #38B658 100%)',
      change: incomeChange,
    },
    {
      title: 'Monthly Expenses',
      value: fmt(expenses),
      icon: TrendingDown,
      color: 'card-red',
      gradient: 'linear-gradient(135deg, #FF6B6B 0%, #e05555 100%)',
      change: -expenseChange,
    },
    {
      title: 'Savings Rate',
      value: `${savings}%`,
      icon: PiggyBank,
      color: 'card-teal',
      gradient: 'linear-gradient(135deg, #4ECDC4 0%, #3ab5ad 100%)',
      changeLabel: savings >= 20 ? '🎯 Healthy savings rate' : '⚠️ Try to save more',
    },
  ];

  return (
    <div className="summary-cards-grid fade-in">
      {cards.map((card, i) => (
        <SummaryCard key={card.title} {...card} style={{ animationDelay: `${i * 80}ms` }} />
      ))}
    </div>
  );
};

export default SummaryCards;
