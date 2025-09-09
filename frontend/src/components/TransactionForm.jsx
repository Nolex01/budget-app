import { useState } from "react";
import axios from "axios";

const TransactionForm = ({ onAdd, categories }) => {
  const [form, setForm] = useState({
    date: "",
    description: "",
    category: "",
    amount: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("https://api.budgetapp.legion.hu/transactions", form);
    setForm({ date: "", description: "", category: "", amount: "" });
    onAdd();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md mb-6 grid grid-cols-1 md:grid-cols-5 gap-4">
      <input
        type="date"
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
        required
        className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
      />
      <input
        type="text"
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
      />
      <select
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
        required
        className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
      >
        <option value="">Select Category</option>
        {categories.map((c) => (
          <option key={c.id} value={c.name}>
            {c.name}
          </option>
        ))}
      </select>
      <input
        type="number"
        placeholder="Amount"
        value={form.amount}
        onChange={(e) =>
          setForm({ ...form, amount: parseFloat(e.target.value) })
        }
        required
        className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
      />
      <button type="submit" className="bg-green-500 text-white rounded-lg hover:bg-green-600 p-2 font-semibold">
        Add
      </button>
    </form>
  );
};

export default TransactionForm;
