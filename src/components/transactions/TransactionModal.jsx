import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/mockData';
import { X } from 'lucide-react';

const EMPTY = { date: '', description: '', amount: '', type: 'expense', category: 'Food' };

const TransactionModal = ({ transaction, onClose }) => {
  const { addTransaction, updateTransaction } = useApp();
  const [form, setForm] = useState(transaction ? {
    ...transaction,
    amount: String(transaction.amount),
  } : EMPTY);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.date) errs.date = 'Date is required';
    if (!form.description.trim()) errs.description = 'Description is required';
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0)
      errs.amount = 'Enter a valid positive amount';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    const payload = { ...form, amount: Number(form.amount) };
    if (transaction) updateTransaction(payload);
    else addTransaction(payload);
    onClose();
  };

  const set = (field) => (e) => {
    setForm(f => ({ ...f, [field]: e.target.value }));
    setErrors(er => ({ ...er, [field]: undefined }));
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true">
        <div className="modal-header">
          <h2 className="modal-title">{transaction ? 'Edit Transaction' : 'Add Transaction'}</h2>
          <button className="btn btn-ghost btn-icon" onClick={onClose} id="modal-close">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Date *</label>
                <input
                  type="date"
                  className={`form-input ${errors.date ? 'input-error' : ''}`}
                  value={form.date}
                  onChange={set('date')}
                  id="modal-date"
                  max="2026-12-31"
                />
                {errors.date && <span className="input-error-msg">{errors.date}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Type *</label>
                <select className="form-select" value={form.type} onChange={set('type')} id="modal-type">
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Description *</label>
              <input
                type="text"
                className={`form-input ${errors.description ? 'input-error' : ''}`}
                placeholder="e.g. Monthly Salary, Grocery Store..."
                value={form.description}
                onChange={set('description')}
                id="modal-description"
              />
              {errors.description && <span className="input-error-msg">{errors.description}</span>}
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Amount (₹) *</label>
                <input
                  type="number"
                  className={`form-input ${errors.amount ? 'input-error' : ''}`}
                  placeholder="0"
                  value={form.amount}
                  onChange={set('amount')}
                  min="1"
                  step="1"
                  id="modal-amount"
                />
                {errors.amount && <span className="input-error-msg">{errors.amount}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="form-select" value={form.category} onChange={set('category')} id="modal-category">
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose} id="modal-cancel">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" id="modal-submit">
              {transaction ? 'Update' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransactionModal;
