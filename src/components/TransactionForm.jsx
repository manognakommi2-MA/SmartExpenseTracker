import { useEffect, useState } from "react";

const today = () => {
const now = new Date();

const year = now.getFullYear();
const month = String(now.getMonth() + 1).padStart(2, "0");
const day = String(now.getDate()).padStart(2, "0");

return `${year}-${month}-${day}`;
};

export default function TransactionForm({
onAddTransaction,
editingTransaction,
onUpdateTransaction,
onCancelEdit,
}) {
const [title, setTitle] = useState("");
const [amount, setAmount] = useState("");
const [type, setType] = useState("expense");
const [category, setCategory] = useState("Food");
const [date, setDate] = useState(today());

useEffect(() => {
if (editingTransaction) {
setTitle(editingTransaction.title ?? "");
setAmount(String(editingTransaction.amount ?? ""));
setType(editingTransaction.type ?? "expense");
setCategory(editingTransaction.category ?? "Other");
setDate(editingTransaction.date ?? today());
} else {
setTitle("");
setAmount("");
setType("expense");
setCategory("Food");
setDate(today());
}
}, [editingTransaction]);

function handleSubmit(event) {
event.preventDefault();


const numericAmount = Number(amount);

if (!title.trim()) {
  alert("Please enter a transaction title.");
  return;
}

if (
  amount.trim() === "" ||
  !Number.isFinite(numericAmount) ||
  numericAmount <= 0
) {
  alert("Please enter an amount greater than zero.");
  return;
}

if (!["income", "expense"].includes(type)) {
  alert("Please select a valid transaction type.");
  return;
}

const transaction = {
  id: editingTransaction?.id ?? crypto.randomUUID(),
  title: title.trim(),
  amount: numericAmount,
  type,
  category,
  date,
};

if (editingTransaction) {
  onUpdateTransaction(transaction);
} else {
  onAddTransaction(transaction);
}

setTitle("");
setAmount("");
setType("expense");
setCategory("Food");
setDate(today());


}

return ( <section className="card custom-card mb-4"> <div className="card-body p-4"> <h2 className="section-title mb-4">
{editingTransaction ? "Edit Transaction" : "Add Transaction"} </h2>


    <form onSubmit={handleSubmit}>
      <div className="row g-3">
        <div className="col-12 col-md-6">
          <label htmlFor="transactionTitle" className="form-label">
            Transaction Title
          </label>

          <input
            id="transactionTitle"
            type="text"
            className="form-control"
            placeholder="e.g. Food, Salary, Shopping"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />
        </div>

        <div className="col-12 col-md-6">
          <label htmlFor="transactionAmount" className="form-label">
            Amount (₹)
          </label>

          <input
            id="transactionAmount"
            type="number"
            className="form-control"
            placeholder="Enter amount"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            required
          />
        </div>

        <div className="col-12 col-md-4">
          <label htmlFor="transactionType" className="form-label">
            Transaction Type
          </label>

          <select
            id="transactionType"
            className="form-select"
            value={type}
            onChange={(event) => setType(event.target.value)}
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        <div className="col-12 col-md-4">
          <label htmlFor="transactionCategory" className="form-label">
            Category
          </label>

          <select
            id="transactionCategory"
            className="form-select"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="Salary">Salary</option>
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Shopping">Shopping</option>
            <option value="Bills">Bills</option>
            <option value="Health">Health</option>
            <option value="Education">Education</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="col-12 col-md-4">
          <label htmlFor="transactionDate" className="form-label">
            Transaction Date
          </label>

          <input
            id="transactionDate"
            type="date"
            className="form-control"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            required
          />
        </div>
      </div>

      <div className="d-flex flex-wrap gap-2 mt-4">
        <button type="submit" className="btn btn-primary">
          {editingTransaction ? "Update Transaction" : "Add Transaction"}
        </button>

        {editingTransaction && (
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={onCancelEdit}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  </div>
</section>


);
}
