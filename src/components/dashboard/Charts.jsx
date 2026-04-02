import React from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORY_COLORS } from '../../data/mockData';
import {
  ResponsiveContainer, LineChart, Line, Area, AreaChart,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, BarChart, Bar
} from 'recharts';
import './Charts.css';

const fmt = (n) => `₹${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(n)}`;
const fmtShort = (n) => n >= 1000 ? `₹${(n / 1000).toFixed(0)}K` : `₹${n}`;

// Custom tooltip for area/bar charts
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p className="tooltip-label">{label}</p>
        {payload.map(p => (
          <p key={p.name} style={{ color: p.color }}>
            {p.name}: {fmt(p.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// Custom tooltip for donut chart
const PieTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p style={{ color: payload[0].payload.fill, fontWeight: 600 }}>{payload[0].name}</p>
        <p>{fmt(payload[0].value)}</p>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
          {payload[0].payload.percent}% of total
        </p>
      </div>
    );
  }
  return null;
};

// ---- Balance Trend Chart ----
export const BalanceTrendChart = () => {
  const { summary } = useApp();
  const data = summary.monthlyTrend;

  return (
    <div className="card chart-card">
      <div className="chart-card-header">
        <div>
          <h3 className="chart-title">Balance Trend</h3>
          <p className="chart-subtitle">Income vs Expenses — Last 6 Months</p>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="10%" stopColor="#51CF66" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#51CF66" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="10%" stopColor="#FF6B6B" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#FF6B6B" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={fmtShort}
            tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: '0.8rem', paddingTop: 8 }} />
          <Area
            type="monotone"
            dataKey="income"
            name="Income"
            stroke="#51CF66"
            strokeWidth={2.5}
            fill="url(#incomeGrad)"
            dot={{ r: 4, fill: '#51CF66', strokeWidth: 0 }}
            activeDot={{ r: 6 }}
          />
          <Area
            type="monotone"
            dataKey="expenses"
            name="Expenses"
            stroke="#FF6B6B"
            strokeWidth={2.5}
            fill="url(#expenseGrad)"
            dot={{ r: 4, fill: '#FF6B6B', strokeWidth: 0 }}
            activeDot={{ r: 6 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

// ---- Spending Breakdown (Donut) ----
export const SpendingBreakdownChart = () => {
  const { summary } = useApp();
  const raw = summary.categoryBreakdown;
  const total = Object.values(raw).reduce((s, v) => s + v, 0);

  const data = Object.entries(raw)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 7)
    .map(([name, value]) => ({
      name,
      value,
      percent: Math.round((value / total) * 100),
      fill: CATEGORY_COLORS[name] || '#94A3B8',
    }));

  const RADIAN = Math.PI / 180;
  const renderLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    if (percent < 5) return null;
    const r = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + r * Math.cos(-midAngle * RADIAN);
    const y = cy + r * Math.sin(-midAngle * RADIAN);
    return (
      <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
        {`${percent}%`}
      </text>
    );
  };

  return (
    <div className="card chart-card">
      <div className="chart-card-header">
        <div>
          <h3 className="chart-title">Spending Breakdown</h3>
          <p className="chart-subtitle">All-time expense distribution by category</p>
        </div>
      </div>
      <div className="donut-layout">
        <ResponsiveContainer width="55%" height={240}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={105}
              labelLine={false}
              label={renderLabel}
              paddingAngle={3}
              dataKey="value"
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip content={<PieTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="donut-legend">
          {data.map(d => (
            <div key={d.name} className="donut-legend-item">
              <span className="donut-legend-dot" style={{ background: d.fill }} />
              <span className="donut-legend-name">{d.name}</span>
              <span className="donut-legend-value">{fmt(d.value)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ---- Monthly Bar Comparison ----
export const MonthlyComparisonChart = () => {
  const { summary } = useApp();
  const data = summary.monthlyTrend;

  return (
    <div className="card chart-card">
      <div className="chart-card-header">
        <div>
          <h3 className="chart-title">Monthly Comparison</h3>
          <p className="chart-subtitle">Net savings per month</p>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }} barSize={28}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={fmtShort} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="net" name="Net Savings" radius={[6, 6, 0, 0]}>
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.net >= 0 ? '#51CF66' : '#FF6B6B'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
