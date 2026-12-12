// ===== DATA MODEL =====

// Fixed list of categories (keeps data consistent)
const CATEGORIES = ["Food", "Transport", "Housing", "Entertainment", "Shopping", "Health", "Other"];

// All expenses: an array of objects like
// { id: 1, amount: 12.5, category: "Food", date: "2026-12-12", note: "Lunch" }
let expenses = [];

// Monthly budget per category, e.g. { Food: 250, Transport: 60 }
let budgets = {};

// ===== SAVE & LOAD =====

// Save to the browser (localStorage only stores text, so we stringify)
function saveData() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
  localStorage.setItem("budgets", JSON.stringify(budgets));
}

// Load from the browser (parse text back into objects; start empty if nothing is saved)
function loadData() {
  expenses = JSON.parse(localStorage.getItem("expenses")) || [];
  budgets = JSON.parse(localStorage.getItem("budgets")) || {};
}

// ===== FORM =====
const form = document.getElementById("expense-form");
const categorySelect = document.getElementById("category");

// Fill the dropdown with categories
CATEGORIES.forEach(cat => {
  const option = document.createElement("option");
  option.value = cat;
  option.textContent = cat;
  categorySelect.appendChild(option);
});

// Default the date to today
document.getElementById("date").value = new Date().toISOString().slice(0, 10);

// Runs when the form is submitted
form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading

  const newExpense = {
    id: Date.now(), // current time in ms = a simple unique id
    amount: parseFloat(document.getElementById("amount").value),
    category: categorySelect.value,
    date: document.getElementById("date").value,
    note: document.getElementById("note").value.trim()
  };

  expenses.push(newExpense);
  saveData();
  renderExpenses();
  console.log("Added:", newExpense);

  form.reset();
  document.getElementById("date").value = new Date().toISOString().slice(0, 10);
});


// ===== EXPENSE LIST =====
const expenseList = document.getElementById("expense-list");

function renderExpenses() {
  expenseList.innerHTML = ""; // clear the old rows first

  // newest dates first (copy with [...] so we don't change the original order)
  const sorted = [...expenses].sort((a, b) => b.date.localeCompare(a.date));

  sorted.forEach(exp => {
    const row = document.createElement("tr");

    // one cell for each value
    [exp.date, exp.category, exp.note || "-", "€" + exp.amount.toFixed(2)].forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

    // delete button
    const actionCell = document.createElement("td");
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => deleteExpense(exp.id));
    actionCell.appendChild(deleteBtn);
    row.appendChild(actionCell);

    expenseList.appendChild(row);
  });
}

function deleteExpense(id) {
  expenses = expenses.filter(exp => exp.id !== id); // keep everything EXCEPT this id
  saveData();
  renderExpenses();
}

// ===== START THE APP =====
loadData();
renderExpenses();
console.log("Loaded expenses:", expenses);