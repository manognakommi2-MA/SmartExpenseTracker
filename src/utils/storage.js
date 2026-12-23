const STORAGE_KEY = "smart-expense-tracker-transactions";

export function loadTransactions() {
try {
const savedData = localStorage.getItem(STORAGE_KEY);


if (!savedData) {
  return [];
}

const transactions = JSON.parse(savedData);

return Array.isArray(transactions) ? transactions : [];


} catch (error) {
console.error("Could not load transactions:", error);
return [];
}
}

export function saveTransactions(transactions) {
try {
localStorage.setItem(
STORAGE_KEY,
JSON.stringify(transactions)
);

return true;


} catch (error) {
console.error("Could not save transactions:", error);
return false;
}
}
