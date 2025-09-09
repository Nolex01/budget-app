import { useEffect, useState } from 'react';
import axios from 'axios';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import CategoryManager from './components/CategoryManager';
import Summary from './components/Summary';
import ExpenseChart from './components/Chart';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState({ category: '', startDate: '', endDate: '' });
  const [categories, setCategories] = useState([]);

  const fetchTransactions = async () => {
    const params = {};
    if (filter.category) params.category = filter.category;
    if (filter.startDate) params.startDate = filter.startDate;
    if (filter.endDate) params.endDate = filter.endDate;

    const res = await axios.get('https://api.budgetapp.legion.hu/transactions', { params });
    setTransactions(res.data);
  };

  useEffect(() => { fetchTransactions(); }, [filter]);

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Personal Budgeting Tool</h1>
        
        <div className="grid gap-6 mb-6 grid-cols-1 md:grid-cols-2">
          <CategoryManager onUpdate={setCategories} />
          <Summary transactions={transactions} />
        </div>
        <TransactionForm onAdd={fetchTransactions} categories={categories} />
        <div className="grid gap-6 mb-6">
          <div className="w-full overflow-hidden">
            <ExpenseChart transactions={transactions} />
          </div>
          <div className="w-full overflow-x-auto">
            <TransactionList transactions={transactions} setFilter={setFilter} fetchTransactions={fetchTransactions} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
