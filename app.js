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
  console.log("Added:", newExpense);

  form.reset();
  document.getElementById("date").value = new Date().toISOString().slice(0, 10);
});

// ===== START THE APP =====
loadData();
console.log("Loaded expenses:", expenses);