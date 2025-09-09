const Summary = ({ transactions }) => {
  const income = transactions.filter(t => t.amount > 0).reduce((sum, t) => sum + t.amount, 0);
  const expenses = transactions.filter(t => t.amount < 0).reduce((sum, t) => sum + t.amount, 0);
  const balance = income + expenses;

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-semibold mb-4">Summary</h2>
      <div className="space-y-2">
        <p className="text-green-600 font-medium">Total Income: ${income.toFixed(2)}</p>
        <p className="text-red-600 font-medium">Total Expenses: ${Math.abs(expenses).toFixed(2)}</p>
        <p className="font-semibold">Balance: ${balance.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default Summary;
