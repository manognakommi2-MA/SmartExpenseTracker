function TransactionList({
transactions,
onEditTransaction,
onDeleteTransaction
}) {
if (transactions.length === 0) {
return ( <div className="alert alert-light border">
No transactions found. </div>
);
}

return ( <div className="card shadow-sm"> <div className="card-body"> <h2 className="h5 mb-3">Transactions</h2>


    <div className="table-responsive">
      <table className="table table-striped table-hover align-middle">
        <thead>
          <tr>
            <th>Date</th>
            <th>Title</th>
            <th>Category</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((transaction) => (
            <tr key={transaction.id}>
              <td>{transaction.date}</td>

              <td>{transaction.title}</td>

              <td>{transaction.category}</td>

              <td>
                <span
                  className={`badge ${
                    transaction.type === "income"
                      ? "text-bg-success"
                      : "text-bg-danger"
                  }`}
                >
                  {transaction.type}
                </span>
              </td>

              <td>
                ₹{transaction.amount.toLocaleString("en-IN")}
              </td>

              <td>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-primary me-2"
                  onClick={() => onEditTransaction(transaction)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => onDeleteTransaction(transaction.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
</div>


);
}

export default TransactionList;
