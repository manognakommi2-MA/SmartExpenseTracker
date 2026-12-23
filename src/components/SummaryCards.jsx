const currencyFormatter = new Intl.NumberFormat("en-IN", {
style: "currency",
currency: "INR",
minimumFractionDigits: 2,
maximumFractionDigits: 2,
});

function formatCurrency(amount) {
return currencyFormatter.format(amount);
}

export default function SummaryCards({
totalIncome,
totalExpenses,
balance,
}) {
return ( <section className="row g-4 mb-4"> <div className="col-12 col-md-4"> <div className="card custom-card summary-card summary-income h-100"> <div className="card-body p-4"> <h2 className="summary-label">Total Income</h2>


        <p className="summary-amount text-success mb-0">
          {formatCurrency(totalIncome)}
        </p>
      </div>
    </div>
  </div>

  <div className="col-12 col-md-4">
    <div className="card custom-card summary-card summary-expenses h-100">
      <div className="card-body p-4">
        <h2 className="summary-label">Total Expenses</h2>

        <p className="summary-amount text-danger mb-0">
          {formatCurrency(totalExpenses)}
        </p>
      </div>
    </div>
  </div>

  <div className="col-12 col-md-4">
    <div className="card custom-card summary-card summary-balance h-100">
      <div className="card-body p-4">
        <h2 className="summary-label">Current Balance</h2>

        <p
          className={`summary-amount mb-0 ${
            balance < 0 ? "text-danger" : "text-primary"
          }`}
        >
          {formatCurrency(balance)}
        </p>
      </div>
    </div>
  </div>
</section>


);
}
