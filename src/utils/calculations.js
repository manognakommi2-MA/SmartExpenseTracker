export function calculateIncome(transactions) {
return transactions
.filter((transaction) => transaction.type === "income")
.reduce((total, transaction) => {
return total + Number(transaction.amount);
}, 0);
}

export function calculateExpenses(transactions) {
return transactions
.filter((transaction) => transaction.type === "expense")
.reduce((total, transaction) => {
return total + Number(transaction.amount);
}, 0);
}

export function calculateBalance(transactions) {
return calculateIncome(transactions) - calculateExpenses(transactions);
}

export function calculateMonthlyExpenses(transactions) {
const now = new Date();

const currentYear = now.getFullYear();
const currentMonth = now.getMonth() + 1;

return transactions
.filter((transaction) => {
if (transaction.type !== "expense") {
return false;
}


  if (!transaction.date) {
    return false;
  }

  const parts = transaction.date.split("-");

  if (parts.length !== 3) {
    return false;
  }

  const year = Number(parts[0]);
  const month = Number(parts[1]);

  return year === currentYear && month === currentMonth;
})
.reduce((total, transaction) => {
  return total + Number(transaction.amount);
}, 0);


}

export function calculateCategoryTotals(transactions) {
return transactions
.filter((transaction) => transaction.type === "expense")
.reduce((totals, transaction) => {
const category = transaction.category || "Other";
const amount = Number(transaction.amount);


  totals[category] = (totals[category] || 0) + amount;

  return totals;
}, {});


}
