import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard, ArrowLeftRight, Lightbulb,
  TrendingUp, ChevronRight, Shield, Eye, X
} from 'lucide-react';
import './Sidebar.css';

const NAV_ITEMS = [
  { id: 'dashboard',    label: 'Dashboard',    icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'insights',     label: 'Insights',     icon: Lightbulb },
];

const Sidebar = ({ mobileOpen, onClose }) => {
  const { state, setTab } = useApp();
  const { activeTab } = state;

  return (
    <>
      {mobileOpen && <div className="sidebar-backdrop" onClick={onClose} />}
      <aside className={`sidebar ${mobileOpen ? 'sidebar--open' : ''}`}>
        {/* Brand */}
        <div className="sidebar-brand">
          <div className="sidebar-logo">
            <TrendingUp size={20} />
          </div>
          <span className="sidebar-brand-name">FinanceIQ</span>
          <button className="sidebar-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Role badge */}
        <div className="sidebar-role">
          {state.role === 'admin'
            ? <><Shield size={13} /> Admin</>
            : <><Eye size={13} /> Viewer</>
          }
        </div>

        {/* Nav */}
        <nav className="sidebar-nav">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => { setTab(id); onClose(); }}
              className={`sidebar-nav-item ${activeTab === id ? 'active' : ''}`}
              id={`nav-${id}`}
            >
              <Icon size={18} />
              <span>{label}</span>
              {activeTab === id && <ChevronRight size={14} className="sidebar-chevron" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p className="sidebar-footer-text">FinanceIQ v1.0</p>
          <p className="sidebar-footer-text">© 2026 Finance Dashboard</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
