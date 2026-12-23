import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import { Document, Packer, Paragraph, Table, TableRow, TableCell, WidthType, HeadingLevel } from "docx";
import { saveAs } from "file-saver";

const currencyFormatter = new Intl.NumberFormat("en-IN", {
style: "currency",
currency: "INR",
minimumFractionDigits: 2,
maximumFractionDigits: 2,
});

function formatCurrency(amount) {
return currencyFormatter.format(Number(amount) || 0);
}

function safeText(value) {
return String(value ?? "");
}

function getValidTransactions(transactions) {
if (!Array.isArray(transactions)) {
return [];
}

return transactions.filter((transaction) => {
const amount = Number(transaction.amount);


return (
  transaction.title &&
  Number.isFinite(amount) &&
  amount >= 0 &&
  ["income", "expense"].includes(
    String(transaction.type ?? "").toLowerCase()
  )
);


});
}

function prepareRows(transactions) {
return transactions.map((transaction, index) => ({
"S.No": index + 1,
"Title": safeText(transaction.title),
"Type": String(transaction.type).toUpperCase(),
"Category": safeText(transaction.category || "Other"),
"Amount (INR)": Number(transaction.amount),
"Date": safeText(transaction.date),
}));
}

function downloadTextFile(content, filename, mimeType) {
const blob = new Blob(["\uFEFF", content], {
type: `${mimeType};charset=utf-8`,
});

saveAs(blob, filename);
}

/**

* Export CSV.
  */
  function exportCSV(rows) {
  const worksheet = XLSX.utils.json_to_sheet(rows);

const csv = XLSX.utils.sheet_to_csv(worksheet);

downloadTextFile(csv, "smart-expense-report.csv", "text/csv");
}

/**

* Export Excel.
  */
  function exportExcel(rows) {
  const worksheet = XLSX.utils.json_to_sheet(rows);

worksheet["!cols"] = [
{ wch: 8 },
{ wch: 25 },
{ wch: 15 },
{ wch: 20 },
{ wch: 18 },
{ wch: 15 },
];

const workbook = XLSX.utils.book_new();

XLSX.utils.book_append_sheet(workbook, worksheet, "Transactions");

XLSX.writeFile(workbook, "smart-expense-report.xlsx");
}

/**

* Export PDF.
  */
  function exportPDF(rows, transactions) {
  const doc = new jsPDF();

const income = transactions
.filter((transaction) => transaction.type.toLowerCase() === "income")
.reduce((total, transaction) => total + Number(transaction.amount), 0);

const expenses = transactions
.filter((transaction) => transaction.type.toLowerCase() === "expense")
.reduce((total, transaction) => total + Number(transaction.amount), 0);

doc.setFontSize(18);
doc.text("Smart Expense Tracker Report", 14, 20);

doc.setFontSize(11);
doc.text(`Generated: ${new Date().toLocaleDateString("en-IN")}`, 14, 30);
doc.text(`Total Income: ${formatCurrency(income)}`, 14, 40);
doc.text(`Total Expenses: ${formatCurrency(expenses)}`, 14, 48);
doc.text(`Current Balance: ${formatCurrency(income - expenses)}`, 14, 56);

autoTable(doc, {
startY: 66,
head: [Object.keys(rows[0])],
body: rows.map((row) => Object.values(row)),
styles: {
fontSize: 8,
cellPadding: 3,
},
headStyles: {
fillColor: [91, 76, 225],
},
});

doc.save("smart-expense-report.pdf");
}

/**

* Export Word DOCX.
  */
  async function exportWord(rows, transactions) {
  const income = transactions
  .filter((transaction) => transaction.type.toLowerCase() === "income")
  .reduce((total, transaction) => total + Number(transaction.amount), 0);

const expenses = transactions
.filter((transaction) => transaction.type.toLowerCase() === "expense")
.reduce((total, transaction) => total + Number(transaction.amount), 0);

const tableRows = [
new TableRow({
children: Object.keys(rows[0]).map(
(heading) =>
new TableCell({
children: [new Paragraph(heading)],
})
),
}),


...rows.map(
  (row) =>
    new TableRow({
      children: Object.values(row).map(
        (value) =>
          new TableCell({
            children: [new Paragraph(String(value))],
          })
      ),
    })
),


];

const doc = new Document({
sections: [
{
children: [
new Paragraph({
text: "Smart Expense Tracker Report",
heading: HeadingLevel.HEADING_1,
}),


      new Paragraph(
        `Generated: ${new Date().toLocaleDateString("en-IN")}`
      ),

      new Paragraph(`Total Income: ${formatCurrency(income)}`),

      new Paragraph(`Total Expenses: ${formatCurrency(expenses)}`),

      new Paragraph(
        `Current Balance: ${formatCurrency(income - expenses)}`
      ),

      new Paragraph(""),

      new Table({
        width: {
          size: 100,
          type: WidthType.PERCENTAGE,
        },
        rows: tableRows,
      }),
    ],
  },
],


});

const blob = await Packer.toBlob(doc);

saveAs(blob, "smart-expense-report.docx");
}

/**

* Export JSON.
  */
  function exportJSON(rows) {
  downloadTextFile(
  JSON.stringify(rows, null, 2),
  "smart-expense-report.json",
  "application/json"
  );
  }

/**

* Export plain text.
  */
  function exportTXT(rows, transactions) {
  const income = transactions
  .filter((transaction) => transaction.type.toLowerCase() === "income")
  .reduce((total, transaction) => total + Number(transaction.amount), 0);

const expenses = transactions
.filter((transaction) => transaction.type.toLowerCase() === "expense")
.reduce((total, transaction) => total + Number(transaction.amount), 0);

const lines = [
"SMART EXPENSE TRACKER REPORT",
`Generated: ${new Date().toLocaleDateString("en-IN")}`,
"",
`Total Income: ${formatCurrency(income)}`,
`Total Expenses: ${formatCurrency(expenses)}`,
`Current Balance: ${formatCurrency(income - expenses)}`,
"",
"TRANSACTIONS",
"------------",
...rows.map((row) =>
Object.entries(row)
.map(([key, value]) => `${key}: ${value}`)
.join(" | ")
),
];

downloadTextFile(
lines.join("\n"),
"smart-expense-report.txt",
"text/plain"
);
}

/**

* Main export function called by the Download Report button.
  */
  export async function exportReport(transactions, format) {
  const validTransactions = getValidTransactions(transactions);

if (validTransactions.length === 0) {
return {
success: false,
message: "No valid transactions available. Add transactions before downloading a report.",
};
}

const rows = prepareRows(validTransactions);

try {
switch (format) {
case "csv":
exportCSV(rows);
break;


  case "xlsx":
    exportExcel(rows);
    break;

  case "pdf":
    exportPDF(rows, validTransactions);
    break;

  case "docx":
    await exportWord(rows, validTransactions);
    break;

  case "json":
    exportJSON(rows);
    break;

  case "txt":
    exportTXT(rows, validTransactions);
    break;

  default:
    return {
      success: false,
      message: "Please select a supported report format.",
    };
}

return {
  success: true,
  message: "Your report has been generated successfully.",
};


} catch (error) {
console.error("Report export failed:", error);


return {
  success: false,
  message: "Unable to generate the report. Please try again.",
};


}
}
