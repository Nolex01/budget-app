import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
ChartJS.register(ArcElement, Tooltip, Legend);

const ExpenseChart = ({ transactions }) => {
  const income = transactions
    .filter(t => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = Math.abs(
    transactions
      .filter(t => t.amount < 0)
      .reduce((sum, t) => sum + t.amount, 0)
  );

  const data = {
    labels: ['Income', 'Expenses'],
    datasets: [
      {
        data: [income, expenses],
        backgroundColor: ['#4CAF50', '#F44336'],
        hoverOffset: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
      },
    },
  };

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 w-full h-72 md:h-96 flex flex-col">
      <h2 className="text-xl font-semibold text-center mb-4">Income vs Expenses</h2>
        <div className="flex-1 w-full overflow-hidden">
          <Pie data={data} options={options} />
        </div>
      <div className="mt-4 flex justify-around text-sm md:text-base font-medium">
        <span className="text-green-600">Income: ${income}</span>
        <span className="text-red-600">Expenses: ${expenses}</span>
      </div>
    </div>
  );
};

export default ExpenseChart;
