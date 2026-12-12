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
  renderBudgets();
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
  renderBudgets();
}


// ===== BUDGETS =====
const budgetForm = document.getElementById("budget-form");
const budgetCategory = document.getElementById("budget-category");
const budgetList = document.getElementById("budget-list");

// fill the budget dropdown with categories
CATEGORIES.forEach(cat => {
  const option = document.createElement("option");
  option.value = cat;
  option.textContent = cat;
  budgetCategory.appendChild(option);
});

// save a budget
budgetForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const limit = parseFloat(document.getElementById("budget-limit").value);
  budgets[budgetCategory.value] = limit; // e.g. budgets["Food"] = 250
  saveData();
  renderBudgets();
  budgetForm.reset();
});

// add up this month's spending in one category
function spentThisMonth(category) {
  const thisMonth = new Date().toISOString().slice(0, 7); // "2026-12"
  return expenses
    .filter(exp => exp.category === category && exp.date.startsWith(thisMonth))
    .reduce((sum, exp) => sum + exp.amount, 0);
}

// draw one bar per budget
function renderBudgets() {
  budgetList.innerHTML = "";

  Object.keys(budgets).forEach(category => {
    const limit = budgets[category];
    const spent = spentThisMonth(category);
    const percent = Math.min((spent / limit) * 100, 100); // cap at 100% so the bar doesn't overflow

    const item = document.createElement("div");
    item.className = "budget-item";

    const label = document.createElement("p");
    label.textContent = `${category}: €${spent.toFixed(2)} / €${limit.toFixed(2)}`;

    const bar = document.createElement("div");
    bar.className = "bar";
    const fill = document.createElement("div");
    fill.className = "bar-fill";
    fill.style.width = percent + "%";
    if (spent > limit) fill.classList.add("over");

    bar.appendChild(fill);
    item.appendChild(label);
    item.appendChild(bar);
    budgetList.appendChild(item);
  });
}


// ===== START THE APP =====
loadData();
renderExpenses();
renderBudgets();
console.log("Loaded expenses:", expenses);