import './style.css';

// -------------------- ELEMENTS --------------------
const form = document.getElementById("budget-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const balanceEl = document.getElementById("balance");

const transactionList = document.getElementById("transaction-list");
const emptyState = document.getElementById("empty-state");

const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// -------------------- THEME TOGGLE --------------------
function loadTheme() {
    const theme = localStorage.getItem("theme") || "dark";
    body.classList.remove("theme-dark", "theme-light");
    body.classList.add(`theme-${theme}`);
    themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
}

themeToggle.addEventListener("click", () => {
    const currentTheme = body.classList.contains("theme-dark") ? "dark" : "light";
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    body.classList.remove("theme-dark", "theme-light");
    body.classList.add(`theme-${newTheme}`);
    themeToggle.textContent = newTheme === "dark" ? "☀️" : "🌙";
    localStorage.setItem("theme", newTheme);
});

loadTheme();

// -------------------- TRANSACTION DATA --------------------
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Save transactions to localStorage
function saveData() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Update summary cards
function updateSummary() {
    const income = transactions
        .filter(t => t.type === "income")
        .reduce((sum, t) => sum + t.amount, 0);
    const expense = transactions
        .filter(t => t.type === "expense")
        .reduce((sum, t) => sum + t.amount, 0);

    incomeEl.textContent = `₱${income}`;
    expenseEl.textContent = `₱${expense}`;
    balanceEl.textContent = `₱${income - expense}`;
}

// Render transactions in the list
function renderTransactions() {
    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        emptyState.style.display = "block";
    } else {
        emptyState.style.display = "none";
    }

    transactions.forEach((t, index) => {
        const li = document.createElement("li");
        li.className = `${t.type === "income" ? "income" : "expense"} animate-fade-up`;
        li.innerHTML = `
        <span>${t.description} - ₱${t.amount}</span>
        <button class="remove-btn">✕</button>
    `;
        // Remove transaction
        li.querySelector(".remove-btn").addEventListener("click", () => {
            removeTransaction(index);
        });

        transactionList.appendChild(li);
    });
}

// Remove transaction by index
function removeTransaction(index) {
    transactions.splice(index, 1);
    saveData();
    renderTransactions();
    updateSummary();
}

// -------------------- FORM SUBMIT --------------------
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = parseFloat(amountInput.value);
    const type = typeInput.value;

    if (!description || isNaN(amount)) return;

    transactions.push({ description, amount, type });

    descriptionInput.value = "";
    amountInput.value = "";

    saveData();
    renderTransactions();
    updateSummary();
});

// -------------------- INITIALIZE --------------------
renderTransactions();
updateSummary();
