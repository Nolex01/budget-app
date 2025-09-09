import { useState, useEffect } from "react";
import axios from "axios";

const CategoryManager = ({ onUpdate }) => {
  const [categories, setCategories] = useState([]);
  const [newCat, setNewCat] = useState("");
  const [newType, setNewType] = useState("expense");

  const fetchCategories = async () => {
    const res = await axios.get("https://api.budgetapp.legion.hu/categories");
    setCategories(res.data);
    if (onUpdate) onUpdate(res.data);
  };

  useEffect(() => { fetchCategories(); }, []);

  const addCategory = async () => {
    if (!newCat.trim()) return;
    await axios.post("https://api.budgetapp.legion.hu/categories", { name: newCat, type: newType });
    setNewCat("");
    setNewType("expense");
    fetchCategories();
  };

  const deleteCategory = async (id) => {
    await axios.delete(`https://api.budgetapp.legion.hu/categories/${id}`);
    fetchCategories();
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-semibold mb-4">Categories</h2>
      <div className="flex flex-col sm:flex-row gap-2 mb-4">
  <input
    type="text"
    value={newCat}
    placeholder="New category"
    onChange={e => setNewCat(e.target.value)}
    className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 w-full"
  />
  <select
    value={newType}
    onChange={e => setNewType(e.target.value)}
    className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 w-full sm:w-auto"
  >
    <option value="income">Income</option>
    <option value="expense">Expense</option>
  </select>
  <button
    onClick={addCategory}
    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 w-full sm:w-auto"
  >
    Add
  </button>
</div>

      <ul className="space-y-2">
        {categories.map(c => (
          <li key={c.id} className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
            <span>{c.name} ({c.type})</span>
            <button
              onClick={() => deleteCategory(c.id)}
              className="text-red-500 hover:text-red-700"
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};


export default CategoryManager;
