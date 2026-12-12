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

// ===== START THE APP =====
loadData();
console.log("Loaded expenses:", expenses);