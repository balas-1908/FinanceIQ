import React from 'react';
import TransactionList from '../components/transactions/TransactionList';
import '../components/transactions/TransactionModal.css';

const TransactionsPage = () => (
  <div className="fade-in">
    <TransactionList />
  </div>
);

export default TransactionsPage;
