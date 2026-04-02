import React from 'react';
import SummaryCards from '../components/dashboard/SummaryCards';
import { BalanceTrendChart, SpendingBreakdownChart } from '../components/dashboard/Charts';
import './DashboardPage.css';

const DashboardPage = () => (
  <div className="dashboard-page fade-in">
    <SummaryCards />
    <div className="charts-row">
      <BalanceTrendChart />
      <SpendingBreakdownChart />
    </div>
  </div>
);

export default DashboardPage;
