import { useEffect, useState } from "react";
import ReportDownload from "./components/ReportDownload.jsx";
import {
calculateIncome,
calculateExpenses,
calculateBalance,
calculateMonthlyExpenses,
calculateCategoryTotals,
} from "./utils/calculations.js";

import SummaryCards from "./components/SummaryCards.jsx";
import BudgetCard from "./components/BudgetCard.jsx";
import TransactionForm from "./components/TransactionForm.jsx";
import TransactionList from "./components/TransactionList.jsx";
import Filters from "./components/Filters.jsx";
import ExpenseChart from "./components/ExpenseChart.jsx";



const STORAGE_KEY = "transactions";
const BUDGET_KEY = "monthlyBudget";

function loadTransactions() {
try {
const saved = localStorage.getItem(STORAGE_KEY);


if (!saved) {
  return [];
}

const parsed = JSON.parse(saved);

if (!Array.isArray(parsed)) {
  return [];
}

// Normalize existing records to the expected structure.
return parsed.map((transaction) => ({
  ...transaction,
  id: transaction.id ?? crypto.randomUUID(),
  title: String(transaction.title ?? ""),
  amount: Number(transaction.amount),
  type: String(transaction.type ?? "").toLowerCase(),
  category: String(transaction.category ?? "Other"),
  date: String(transaction.date ?? ""),
}));


} catch (error) {
console.error("Unable to load transactions:", error);
return [];
}
}

function loadBudget() {
try {
const saved = localStorage.getItem(BUDGET_KEY);


if (saved === null) {
  return 10000;
}

const value = Number(saved);

return Number.isFinite(value) && value >= 0 ? value : 10000;


} catch {
return 10000;
}
}

function App() {
const [transactions, setTransactions] = useState(loadTransactions);
const [budget, setBudget] = useState(loadBudget);

const [editingTransaction, setEditingTransaction] = useState(null);

const [filters, setFilters] = useState({
category: "All",
startDate: "",
endDate: "",
});

// Dashboard calculations.
const totalIncome = calculateIncome(transactions);
const totalExpenses = calculateExpenses(transactions);
const currentBalance = calculateBalance(transactions);
const monthlySpending = calculateMonthlyExpenses(transactions);

// Save transactions whenever they change.
useEffect(() => {
localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}, [transactions]);

// Save budget whenever it changes.
useEffect(() => {
localStorage.setItem(BUDGET_KEY, String(budget));
}, [budget]);

function addTransaction(transaction) {
setTransactions((previous) => [...previous, transaction]);
}

function updateTransaction(updatedTransaction) {
setTransactions((previous) =>
previous.map((transaction) =>
transaction.id === updatedTransaction.id
? updatedTransaction
: transaction
)
);


setEditingTransaction(null);


}

function deleteTransaction(id) {
const confirmed = window.confirm(
"Are you sure you want to delete this transaction?"
);


if (!confirmed) {
  return;
}

setTransactions((previous) =>
  previous.filter((transaction) => transaction.id !== id)
);

if (editingTransaction?.id === id) {
  setEditingTransaction(null);
}


}

function handleBudgetChange(newBudget) {
setBudget(newBudget);
}

function handleFilterChange(name, value) {
setFilters((previous) => ({
...previous,
[name]: value,
}));
}

const filteredTransactions = transactions.filter((transaction) => {
const categoryMatches =
filters.category === "All" ||
transaction.category === filters.category;


const startDateMatches =
  !filters.startDate || transaction.date >= filters.startDate;

const endDateMatches =
  !filters.endDate || transaction.date <= filters.endDate;

return categoryMatches && startDateMatches && endDateMatches;


});

const categoryTotals = calculateCategoryTotals(transactions);

return ( <main className="container-fluid px-3 px-md-4 py-4"> <header className="text-center mb-4"> <span className="badge rounded-pill mb-3">
PERSONAL FINANCE </span>


    <h1>Smart Expense Tracker</h1>

    <p className="text-muted">
      Track your money. Understand your spending.
    </p>
  </header>

  <div className="d-flex flex-wrap gap-2 mb-4">
    <button
      type="button"
      className="btn btn-success"
      onClick={() => {
        document
          .getElementById("transaction-form")
          ?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      + Add Transaction
    </button>
  </div>

  <SummaryCards
    totalIncome={totalIncome}
    totalExpenses={totalExpenses}
    balance={currentBalance}
  />

  <BudgetCard
    budget={budget}
    onBudgetChange={handleBudgetChange}
    monthlySpending={monthlySpending}
  />

  <ReportDownload transactions={transactions}/>

  <ExpenseChart transactions={transactions} />

  <section id="transaction-form">
    <TransactionForm
      onAddTransaction={addTransaction}
      editingTransaction={editingTransaction}
      onUpdateTransaction={updateTransaction}
      onCancelEdit={() => setEditingTransaction(null)}
    />
  </section>

  <Filters
    filters={filters}
    onFilterChange={handleFilterChange}
  />

  <TransactionList
    transactions={filteredTransactions}
    onEditTransaction={setEditingTransaction}
    onDeleteTransaction={deleteTransaction}
  />
</main>


);
}

export default App;
