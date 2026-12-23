import { useEffect, useState } from "react";

const currencyFormatter = new Intl.NumberFormat("en-IN", {
style: "currency",
currency: "INR",
minimumFractionDigits: 2,
maximumFractionDigits: 2,
});

function formatCurrency(amount) {
return currencyFormatter.format(amount);
}

export default function BudgetCard({
budget,
onBudgetChange,
monthlySpending,
}) {
const [budgetInput, setBudgetInput] = useState(String(budget ?? 0));

useEffect(() => {
setBudgetInput(String(budget ?? 0));
}, [budget]);

const safeBudget = Number.isFinite(Number(budget))
? Math.max(0, Number(budget))
: 0;

const safeSpending = Number.isFinite(Number(monthlySpending))
? Math.max(0, Number(monthlySpending))
: 0;

const remainingBudget = safeBudget - safeSpending;

const percentageUsed =
safeBudget > 0
? (safeSpending / safeBudget) * 100
: safeSpending > 0
? 100
: 0;

const progressWidth = Math.min(percentageUsed, 100);

let progressClass = "budget-progress-safe";

if (percentageUsed >= 100) {
progressClass = "budget-progress-danger";
} else if (percentageUsed >= 75) {
progressClass = "budget-progress-warning";
}

function handleSubmit(event) {
event.preventDefault();


const newBudget = Number(budgetInput);

if (!Number.isFinite(newBudget) || newBudget < 0) {
  alert("Enter a valid budget of zero or more.");
  return;
}

onBudgetChange(newBudget);


}

return ( <section className="card custom-card budget-card mb-4"> <div className="card-body p-4"> <h2 className="section-title mb-4">Monthly Budget</h2>


    <form onSubmit={handleSubmit}>
      <label
        htmlFor="monthlyBudget"
        className="form-label fw-semibold"
      >
        Set your budget (₹)
      </label>

      <div className="input-group mb-4">
        <span className="input-group-text">₹</span>

        <input
          id="monthlyBudget"
          type="number"
          className="form-control"
          min="0"
          step="0.01"
          value={budgetInput}
          onChange={(event) => setBudgetInput(event.target.value)}
          required
        />

        <button className="btn btn-primary" type="submit">
          Update Budget
        </button>
      </div>
    </form>

    <div className="budget-stat-row">
      <span>Monthly Spending</span>
      <strong>{formatCurrency(safeSpending)}</strong>
    </div>

    <div className="budget-stat-row">
      <span>Remaining Budget</span>

      <strong
        className={
          remainingBudget < 0
            ? "text-danger"
            : "text-success"
        }
      >
        {formatCurrency(remainingBudget)}
      </strong>
    </div>

    <div
      className="progress budget-progress mt-3"
      role="progressbar"
      aria-label="Monthly budget used"
      aria-valuenow={Math.min(percentageUsed, 100)}
      aria-valuemin="0"
      aria-valuemax="100"
    >
      <div
        className={`progress-bar ${progressClass}`}
        style={{ width: `${progressWidth}%` }}
      />
    </div>

    <div className="d-flex justify-content-between flex-wrap gap-2 mt-2 small text-muted">
      <span>
        {percentageUsed.toFixed(1)}% of budget used
      </span>

      {percentageUsed >= 100 && safeSpending > 0 && (
        <span className="text-danger fw-semibold">
          Budget exceeded
        </span>
      )}
    </div>
  </div>
</section>


);
}
