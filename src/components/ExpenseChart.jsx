import {
Chart as ChartJS,
ArcElement,
Tooltip,
Legend,
} from "chart.js";

import { Doughnut } from "react-chartjs-2";

import { calculateCategoryTotals } from "../utils/calculations";

ChartJS.register(ArcElement, Tooltip, Legend);

const COLORS = [
"#6C5CE7",
"#00B894",
"#0984E3",
"#FD79A8",
"#FDCB6E",
"#E17055",
"#00CEC9",
"#A29BFE",
"#E84393",
"#74B9FF",
"#55EFC4",
"#FAB1A0",
];

const currencyFormatter = new Intl.NumberFormat("en-IN", {
style: "currency",
currency: "INR",
maximumFractionDigits: 2,
});

export default function ExpenseChart({ transactions }) {
const categoryTotals = calculateCategoryTotals(transactions);

const categories = Object.keys(categoryTotals);

const amounts = categories.map(
(category) => categoryTotals[category]
);

const totalExpenses = amounts.reduce(
(total, amount) => total + amount,
0
);

const chartData = {
labels: categories,


datasets: [
  {
    label: "Expenses",

    data: amounts,

    backgroundColor: categories.map(
      (_, index) => COLORS[index % COLORS.length]
    ),

    borderColor: "#FFFFFF",
    borderWidth: 4,
    hoverOffset: 12,
    borderRadius: 5,
    spacing: 3,
  },
],


};

const chartOptions = {
responsive: true,
maintainAspectRatio: false,


cutout: "68%",

plugins: {
  legend: {
    position: "bottom",

    labels: {
      usePointStyle: true,
      pointStyle: "circle",
      padding: 20,
      color: "#526078",
      font: {
        size: 12,
        weight: "500",
      },
    },
  },

  tooltip: {
    backgroundColor: "#20243A",
    padding: 14,
    cornerRadius: 10,

    callbacks: {
      label(context) {
        const amount = context.parsed;

        const percentage =
          totalExpenses > 0
            ? ((amount / totalExpenses) * 100).toFixed(1)
            : "0.0";

        return ` ${
          context.label
        }: ${currencyFormatter.format(amount)} (${percentage}%)`;
      },
    },
  },
},


};

return ( <section className="card custom-card expense-chart-card mb-4"> <div className="card-body p-4"> <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3"> <div> <h2 className="section-title mb-1">
Expense Breakdown </h2>


        <p className="text-muted mb-0">
          See where your money goes.
        </p>
      </div>

      <span className="chart-total-badge">
        {currencyFormatter.format(totalExpenses)}
      </span>
    </div>

    {categories.length === 0 || totalExpenses <= 0 ? (
      <div className="chart-empty-state">
        <div className="chart-empty-icon">📊</div>

        <h3>No expenses yet</h3>

        <p>
          Add an expense transaction to see your spending
          breakdown.
        </p>
      </div>
    ) : (
      <div className="expense-chart-wrapper">
        <Doughnut
          data={chartData}
          options={chartOptions}
        />
      </div>
    )}
  </div>
</section>


);
}
