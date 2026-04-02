import React from 'react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon, Bell, User, Menu, Shield, Eye } from 'lucide-react';
import './Header.css';

const Header = ({ onMenuClick }) => {
  const { state, setRole } = useApp();
  const { theme, toggle } = useTheme();

  const PAGE_TITLES = {
    dashboard:    { title: 'Dashboard',    subtitle: 'Your financial overview at a glance' },
    transactions: { title: 'Transactions', subtitle: 'Track and manage all your transactions' },
    insights:     { title: 'Insights',     subtitle: 'Understand your spending patterns' },
  };

  const { title, subtitle } = PAGE_TITLES[state.activeTab] || PAGE_TITLES.dashboard;

  return (
    <header className="header">
      <div className="header-left">
        <button className="header-menu-btn" onClick={onMenuClick} id="mobile-menu-btn">
          <Menu size={20} />
        </button>
        <div>
          <h1 className="header-title">{title}</h1>
          <p className="header-subtitle">{subtitle}</p>
        </div>
      </div>

      <div className="header-right">
        {/* Role Switcher */}
        <div className="role-switcher" id="role-switcher">
          <label className="role-label">Role:</label>
          <select
            className="role-select"
            value={state.role}
            onChange={e => setRole(e.target.value)}
            id="role-select"
          >
            <option value="admin">Admin</option>
            <option value="viewer">Viewer</option>
          </select>
          <div className="role-icon">
            {state.role === 'admin' ? <Shield size={14} /> : <Eye size={14} />}
          </div>
        </div>

        {/* Theme toggle */}
        <button
          className="header-icon-btn"
          onClick={toggle}
          title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          id="theme-toggle"
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        {/* User avatar */}
        <div className="header-avatar" title="Balamurugan">
          <User size={16} />
        </div>
      </div>
    </header>
  );
};

export default Header;
