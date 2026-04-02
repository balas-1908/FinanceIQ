import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/mockData';
import {
  Edit2, Trash2, Plus, ArrowUp, ArrowDown,
  Download, Search, Filter, X
} from 'lucide-react';
import TransactionModal from './TransactionModal';
import './TransactionList.css';

const fmt = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

const Badge = ({ type, category }) => {
  const cls = type ? `badge badge-${type}` : `badge badge-${category?.toLowerCase()}`;
  return <span className={cls}>{type || category}</span>;
};

const TransactionList = () => {
  const { state, filteredTransactions, setFilter, resetFilters, deleteTransaction } = useApp();
  const { filters, role } = state;
  const isAdmin = role === 'admin';

  const [modalOpen, setModalOpen] = useState(false);
  const [editTxn, setEditTxn] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const handleEdit = (txn) => { setEditTxn(txn); setModalOpen(true); };
  const handleAdd  = () => { setEditTxn(null); setModalOpen(true); };
  const handleDelete = (id) => {
    if (deleteConfirm === id) { deleteTransaction(id); setDeleteConfirm(null); }
    else { setDeleteConfirm(id); setTimeout(() => setDeleteConfirm(null), 3000); }
  };

  const handleSort = (field) => {
    if (filters.sortBy === field) {
      setFilter({ sortDir: filters.sortDir === 'desc' ? 'asc' : 'desc' });
    } else {
      setFilter({ sortBy: field, sortDir: 'desc' });
    }
  };

  const SortIcon = ({ field }) => {
    if (filters.sortBy !== field) return null;
    return filters.sortDir === 'desc' ? <ArrowDown size={12} /> : <ArrowUp size={12} />;
  };

  const exportCSV = () => {
    const header = ['Date', 'Description', 'Category', 'Type', 'Amount'];
    const rows = filteredTransactions.map(t => [
      t.date, t.description, t.category, t.type, t.amount
    ]);
    const csv = [header, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'transactions.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(filteredTransactions, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'transactions.json'; a.click();
    URL.revokeObjectURL(url);
  };

  const hasActiveFilters = filters.search || filters.type !== 'all' || filters.category !== 'all'
    || filters.dateFrom || filters.dateTo;

  return (
    <div className="txn-section fade-in">
      {/* Filter Bar */}
      <div className="filter-bar">
        <div className="search-wrap">
          <Search size={15} className="search-icon" />
          <input
            id="txn-search"
            type="text"
            placeholder="Search transactions..."
            className="form-input search-input"
            value={filters.search}
            onChange={e => setFilter({ search: e.target.value })}
          />
        </div>

        <select
          id="txn-filter-type"
          className="form-select filter-select"
          value={filters.type}
          onChange={e => setFilter({ type: e.target.value })}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          id="txn-filter-category"
          className="form-select filter-select"
          value={filters.category}
          onChange={e => setFilter({ category: e.target.value })}
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        <input
          type="date"
          className="form-input filter-date"
          value={filters.dateFrom}
          onChange={e => setFilter({ dateFrom: e.target.value })}
          title="From date"
          id="txn-date-from"
        />
        <input
          type="date"
          className="form-input filter-date"
          value={filters.dateTo}
          onChange={e => setFilter({ dateTo: e.target.value })}
          title="To date"
          id="txn-date-to"
        />

        {hasActiveFilters && (
          <button className="btn btn-ghost btn-sm" onClick={resetFilters} title="Clear filters" id="clear-filters">
            <X size={14} /> Clear
          </button>
        )}
      </div>

      {/* Actions row */}
      <div className="txn-actions-row">
        <p className="txn-count">
          <strong>{filteredTransactions.length}</strong> transaction{filteredTransactions.length !== 1 ? 's' : ''}
          {hasActiveFilters && ' (filtered)'}
        </p>
        <div className="txn-actions-right">
          <button className="btn btn-ghost btn-sm" onClick={exportCSV} id="export-csv">
            <Download size={14} /> CSV
          </button>
          <button className="btn btn-ghost btn-sm" onClick={exportJSON} id="export-json">
            <Download size={14} /> JSON
          </button>
          {isAdmin && (
            <button className="btn btn-primary btn-sm" onClick={handleAdd} id="add-transaction">
              <Plus size={15} /> Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="card txn-table-wrap">
        {filteredTransactions.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <h3>No transactions found</h3>
            <p>Try adjusting your filters or search term</p>
          </div>
        ) : (
          <table className="txn-table" id="transactions-table">
            <thead>
              <tr>
                <th
                  onClick={() => handleSort('date')}
                  className="sortable"
                  id="sort-date"
                >
                  Date <SortIcon field="date" />
                </th>
                <th>Description</th>
                <th>Category</th>
                <th>Type</th>
                <th
                  onClick={() => handleSort('amount')}
                  className="sortable text-right"
                  id="sort-amount"
                >
                  Amount <SortIcon field="amount" />
                </th>
                {isAdmin && <th className="text-right">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((txn, i) => (
                <tr key={txn.id} className="txn-row animate-in" style={{ animationDelay: `${Math.min(i * 30, 300)}ms` }}>
                  <td className="txn-date">{new Date(txn.date + 'T00:00:00').toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</td>
                  <td className="txn-desc">{txn.description}</td>
                  <td><Badge category={txn.category} /></td>
                  <td><Badge type={txn.type} /></td>
                  <td className={`txn-amount text-right ${txn.type === 'income' ? 'text-income' : 'text-expense'}`}>
                    {txn.type === 'income' ? '+' : '-'}{fmt(txn.amount)}
                  </td>
                  {isAdmin && (
                    <td className="txn-actions text-right">
                      <button
                        className="btn-icon btn btn-ghost btn-sm"
                        onClick={() => handleEdit(txn)}
                        title="Edit"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        className={`btn-icon btn btn-sm ${deleteConfirm === txn.id ? 'btn-danger' : 'btn-ghost'}`}
                        onClick={() => handleDelete(txn.id)}
                        title={deleteConfirm === txn.id ? 'Click again to confirm' : 'Delete'}
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {modalOpen && (
        <TransactionModal
          transaction={editTxn}
          onClose={() => { setModalOpen(false); setEditTxn(null); }}
        />
      )}
    </div>
  );
};

export default TransactionList;
