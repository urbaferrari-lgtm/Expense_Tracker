const expenseForm = document.getElementById("expenseForm");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const expenseList = document.getElementById("expenseList");
const totalExpense = document.getElementById("totalExpense");
const totalTransactions = document.getElementById("totalTransactions");

// Load expenses from localStorage
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Set today's date
dateInput.value = new Date().toISOString().split("T")[0];

// Add expense
expenseForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const category = categoryInput.value;
    const date = dateInput.value;

    if (!description || amount <= 0 || !category || !date) {
        alert("Please fill all fields correctly.");
        return;
    }

    const expense = {
        id: Date.now(),
        description: description,
        amount: amount,
        category: category,
        date: date
    };

    expenses.push(expense);

    saveExpenses();
    displayExpenses();
    updateSummary();

    expenseForm.reset();

    // Set today's date again after reset
    dateInput.value = new Date().toISOString().split("T")[0];
});

// Save expenses
function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Display expenses
function displayExpenses() {
    expenseList.innerHTML = "";

    if (expenses.length === 0) {
        expenseList.innerHTML =
            '<p class="empty-message">No expenses added yet.</p>';
        return;
    }

    expenses
        .slice()
        .reverse()
        .forEach(function (expense) {
            const expenseItem = document.createElement("div");
            expenseItem.className = "expense-item";

            expenseItem.innerHTML = `
                <div class="expense-info">
                    <h3>${escapeHTML(expense.description)}</h3>
                    <p>
                        ${escapeHTML(expense.category)}
                        • ${formatDate(expense.date)}
                    </p>
                </div>

                <div>
                    <span class="expense-amount">
                        - ₹${expense.amount.toFixed(2)}
                    </span>

                    <button
                        class="delete-btn"
                        onclick="deleteExpense(${expense.id})"
                    >
                        Delete
                    </button>
                </div>
            `;

            expenseList.appendChild(expenseItem);
        });
}

// Delete expense
function deleteExpense(id) {
    expenses = expenses.filter(function (expense) {
        return expense.id !== id;
    });

    saveExpenses();
    displayExpenses();
    updateSummary();
}

// Update total
function updateSummary() {
    const total = expenses.reduce(function (sum, expense) {
        return sum + expense.amount;
    }, 0);

    totalExpense.textContent = `₹${total.toFixed(2)}`;
    totalTransactions.textContent = expenses.length;
}

// Format date
function formatDate(date) {
    const dateObject = new Date(date + "T00:00:00");

    return dateObject.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}

// Prevent HTML injection in descriptions/categories
function escapeHTML(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

// Initial display
displayExpenses();
updateSummary();