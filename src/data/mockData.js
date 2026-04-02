// Mock Transaction Data — 6 months of realistic financial data
import { subDays, subMonths, format } from 'date-fns';

const today = new Date(2026, 3, 2); // April 2, 2026

const makeDate = (daysAgo) => format(subDays(today, daysAgo), 'yyyy-MM-dd');

export const CATEGORIES = [
  'Housing', 'Food', 'Transport', 'Entertainment',
  'Health', 'Shopping', 'Utilities', 'Salary', 'Freelance', 'Investment', 'Other'
];

export const CATEGORY_COLORS = {
  Housing:       '#6C63FF',
  Food:          '#FFD43B',
  Transport:     '#4ECDC4',
  Entertainment: '#FF6B6B',
  Health:        '#51CF66',
  Shopping:      '#FF9659',
  Utilities:     '#9C82D8',
  Salary:        '#51CF66',
  Freelance:     '#4ECDC4',
  Investment:    '#6C63FF',
  Other:         '#94A3B8',
};

export const mockTransactions = [
  // --- April 2026 ---
  { id: 't001', date: makeDate(1),  description: 'Monthly Salary',         amount: 75000, type: 'income',  category: 'Salary' },
  { id: 't002', date: makeDate(1),  description: 'Apartment Rent',         amount: 18000, type: 'expense', category: 'Housing' },
  { id: 't003', date: makeDate(2),  description: 'Grocery Store',          amount: 2800,  type: 'expense', category: 'Food' },
  { id: 't004', date: makeDate(2),  description: 'Uber Ride',              amount: 350,   type: 'expense', category: 'Transport' },
  { id: 't005', date: makeDate(3),  description: 'Netflix Subscription',   amount: 499,   type: 'expense', category: 'Entertainment' },
  { id: 't006', date: makeDate(3),  description: 'Freelance Web Project',  amount: 22000, type: 'income',  category: 'Freelance' },
  { id: 't007', date: makeDate(4),  description: 'Doctor Consultation',    amount: 1500,  type: 'expense', category: 'Health' },
  { id: 't008', date: makeDate(5),  description: 'Online Shopping',        amount: 3200,  type: 'expense', category: 'Shopping' },
  { id: 't009', date: makeDate(5),  description: 'Electricity Bill',       amount: 1200,  type: 'expense', category: 'Utilities' },
  { id: 't010', date: makeDate(6),  description: 'Restaurant Dinner',      amount: 1800,  type: 'expense', category: 'Food' },
  { id: 't011', date: makeDate(6),  description: 'Mutual Fund SIP',        amount: 5000,  type: 'expense', category: 'Investment' },
  { id: 't012', date: makeDate(7),  description: 'Petrol',                 amount: 2200,  type: 'expense', category: 'Transport' },
  { id: 't013', date: makeDate(8),  description: 'Gym Membership',         amount: 2500,  type: 'expense', category: 'Health' },
  { id: 't014', date: makeDate(9),  description: 'Amazon Purchase',        amount: 4500,  type: 'expense', category: 'Shopping' },
  { id: 't015', date: makeDate(10), description: 'Internet Bill',          amount: 999,   type: 'expense', category: 'Utilities' },

  // --- March 2026 ---
  { id: 't016', date: makeDate(32), description: 'Monthly Salary',         amount: 75000, type: 'income',  category: 'Salary' },
  { id: 't017', date: makeDate(32), description: 'Apartment Rent',         amount: 18000, type: 'expense', category: 'Housing' },
  { id: 't018', date: makeDate(33), description: 'Swiggy Orders',          amount: 3200,  type: 'expense', category: 'Food' },
  { id: 't019', date: makeDate(34), description: 'Metro Card Recharge',    amount: 500,   type: 'expense', category: 'Transport' },
  { id: 't020', date: makeDate(35), description: 'Spotify Premium',        amount: 119,   type: 'expense', category: 'Entertainment' },
  { id: 't021', date: makeDate(36), description: 'Freelance Design',       amount: 15000, type: 'income',  category: 'Freelance' },
  { id: 't022', date: makeDate(37), description: 'Medicine',               amount: 850,   type: 'expense', category: 'Health' },
  { id: 't023', date: makeDate(38), description: 'Clothes Shopping',       amount: 5600,  type: 'expense', category: 'Shopping' },
  { id: 't024', date: makeDate(39), description: 'Water & Gas Bill',       amount: 1100,  type: 'expense', category: 'Utilities' },
  { id: 't025', date: makeDate(40), description: 'Birthday Dinner',        amount: 2800,  type: 'expense', category: 'Food' },
  { id: 't026', date: makeDate(41), description: 'Mutual Fund SIP',        amount: 5000,  type: 'expense', category: 'Investment' },
  { id: 't027', date: makeDate(42), description: 'Cab to Airport',         amount: 1200,  type: 'expense', category: 'Transport' },
  { id: 't028', date: makeDate(43), description: 'Gym Membership',         amount: 2500,  type: 'expense', category: 'Health' },
  { id: 't029', date: makeDate(44), description: 'Flipkart Sale',          amount: 6700,  type: 'expense', category: 'Shopping' },
  { id: 't030', date: makeDate(45), description: 'Mobile Recharge',        amount: 599,   type: 'expense', category: 'Utilities' },

  // --- February 2026 ---
  { id: 't031', date: makeDate(62), description: 'Monthly Salary',         amount: 75000, type: 'income',  category: 'Salary' },
  { id: 't032', date: makeDate(62), description: 'Apartment Rent',         amount: 18000, type: 'expense', category: 'Housing' },
  { id: 't033', date: makeDate(63), description: 'Grocery Store',          amount: 3100,  type: 'expense', category: 'Food' },
  { id: 't034', date: makeDate(64), description: 'Petrol',                 amount: 2100,  type: 'expense', category: 'Transport' },
  { id: 't035', date: makeDate(65), description: 'Movie Tickets',          amount: 900,   type: 'expense', category: 'Entertainment' },
  { id: 't036', date: makeDate(66), description: 'Dividend Income',        amount: 8000,  type: 'income',  category: 'Investment' },
  { id: 't037', date: makeDate(67), description: 'Pharmacy',               amount: 1200,  type: 'expense', category: 'Health' },
  { id: 't038', date: makeDate(68), description: 'Online Shopping',        amount: 4200,  type: 'expense', category: 'Shopping' },
  { id: 't039', date: makeDate(69), description: 'Electricity Bill',       amount: 1350,  type: 'expense', category: 'Utilities' },
  { id: 't040', date: makeDate(70), description: 'Restaurant Brunch',      amount: 1600,  type: 'expense', category: 'Food' },
  { id: 't041', date: makeDate(71), description: 'Mutual Fund SIP',        amount: 5000,  type: 'expense', category: 'Investment' },
  { id: 't042', date: makeDate(72), description: 'Uber Eats',              amount: 700,   type: 'expense', category: 'Food' },
  { id: 't043', date: makeDate(73), description: 'Tech Conference Ticket', amount: 3500,  type: 'expense', category: 'Entertainment' },

  // --- January 2026 ---
  { id: 't044', date: makeDate(92), description: 'Monthly Salary',         amount: 72000, type: 'income',  category: 'Salary' },
  { id: 't045', date: makeDate(92), description: 'Apartment Rent',         amount: 18000, type: 'expense', category: 'Housing' },
  { id: 't046', date: makeDate(93), description: 'Grocery Store',          amount: 2600,  type: 'expense', category: 'Food' },
  { id: 't047', date: makeDate(94), description: 'New Year Travel',        amount: 12000, type: 'expense', category: 'Transport' },
  { id: 't048', date: makeDate(95), description: 'OTT Subscription',       amount: 799,   type: 'expense', category: 'Entertainment' },
  { id: 't049', date: makeDate(96), description: 'Freelance Short Task',   amount: 8500,  type: 'income',  category: 'Freelance' },
  { id: 't050', date: makeDate(97), description: 'Health Checkup',         amount: 2500,  type: 'expense', category: 'Health' },
  { id: 't051', date: makeDate(98), description: 'Clothes Shopping',       amount: 7800,  type: 'expense', category: 'Shopping' },
  { id: 't052', date: makeDate(99), description: 'Internet & Mobile',      amount: 1598,  type: 'expense', category: 'Utilities' },
  { id: 't053', date: makeDate(100), description: 'Mutual Fund SIP',       amount: 5000,  type: 'expense', category: 'Investment' },

  // --- December 2025 ---
  { id: 't054', date: makeDate(122), description: 'Monthly Salary',        amount: 72000, type: 'income',  category: 'Salary' },
  { id: 't055', date: makeDate(122), description: 'Apartment Rent',        amount: 18000, type: 'expense', category: 'Housing' },
  { id: 't056', date: makeDate(123), description: 'Christmas Gifts',       amount: 8500,  type: 'expense', category: 'Shopping' },
  { id: 't057', date: makeDate(124), description: 'Grocery Store',         amount: 4200,  type: 'expense', category: 'Food' },
  { id: 't058', date: makeDate(125), description: 'Year-end Bonus',        amount: 20000, type: 'income',  category: 'Salary' },
  { id: 't059', date: makeDate(126), description: 'Flight Tickets',        amount: 15000, type: 'expense', category: 'Transport' },
  { id: 't060', date: makeDate(127), description: 'Holiday Dinner',        amount: 3500,  type: 'expense', category: 'Food' },
  { id: 't061', date: makeDate(128), description: 'Electricity Bill',      amount: 1800,  type: 'expense', category: 'Utilities' },
  { id: 't062', date: makeDate(129), description: 'Mutual Fund SIP',       amount: 5000,  type: 'expense', category: 'Investment' },
  { id: 't063', date: makeDate(130), description: 'Dividend Income',       amount: 5500,  type: 'income',  category: 'Investment' },

  // --- November 2025 ---
  { id: 't064', date: makeDate(152), description: 'Monthly Salary',        amount: 72000, type: 'income',  category: 'Salary' },
  { id: 't065', date: makeDate(152), description: 'Apartment Rent',        amount: 18000, type: 'expense', category: 'Housing' },
  { id: 't066', date: makeDate(153), description: 'Grocery Store',         amount: 2900,  type: 'expense', category: 'Food' },
  { id: 't067', date: makeDate(154), description: 'Petrol',                amount: 2000,  type: 'expense', category: 'Transport' },
  { id: 't068', date: makeDate(155), description: 'Freelance Project',     amount: 18000, type: 'income',  category: 'Freelance' },
  { id: 't069', date: makeDate(156), description: 'Hospital Visit',        amount: 3200,  type: 'expense', category: 'Health' },
  { id: 't070', date: makeDate(157), description: 'Online Shopping',       amount: 3800,  type: 'expense', category: 'Shopping' },
  { id: 't071', date: makeDate(158), description: 'Utilities',             amount: 1400,  type: 'expense', category: 'Utilities' },
  { id: 't072', date: makeDate(159), description: 'Restaurant',            amount: 2200,  type: 'expense', category: 'Food' },
  { id: 't073', date: makeDate(160), description: 'Mutual Fund SIP',       amount: 5000,  type: 'expense', category: 'Investment' },
];

export const generateId = () => `t${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
