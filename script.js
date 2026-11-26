// Store the budget
let budget = 0;

// Store multiple expenses using an array
let expenses = [];

// Get HTML elements
const budgetInput = document.getElementById("budgetInput");
const budgetBtn = document.getElementById("budgetBtn");
const expenseForm = document.getElementById("expenseForm");
const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const category = document.getElementById("category");

const totalBudget = document.getElementById("totalBudget");
const totalExpenses = document.getElementById("totalExpenses");
const balance = document.getElementById("balance");
const budgetStatus = document.getElementById("budgetStatus");
const expenseList = document.getElementById("expenseList");

// Format amounts in Kenyan Shillings
function formatMoney(amount) {
    return "KSh " + amount.toLocaleString("en-KE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// Calculate total expenses using a loop
function calculateExpenses() {
    let total = 0;

    for (let i = 0; i < expenses.length; i++) {
        total += expenses[i].amount;
    }

    return total;
}

// Set the user's budget
budgetBtn.addEventListener("click", function () {
    const enteredBudget = Number(budgetInput.value);

    if (budgetInput.value.trim() === "" ||
        !Number.isFinite(enteredBudget) ||
        enteredBudget <= 0) {
        alert("Please enter a valid budget greater than zero.");
    } else {
        budget = enteredBudget;
        updateDashboard();
        budgetInput.value = "";
    }
});

// Add an expense
expenseForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);
    const selectedCategory = category.value;

    if (name === "" || selectedCategory === "" ||
        !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid expense details.");
        return;
    }

    // Store expense in the array
    const expense = {
        name: name,
        amount: amount,
        category: selectedCategory
    };

    expenses.push(expense);

    // Update the webpage
    updateDashboard();

    // Clear the form
    expenseForm.reset();
});

// Update dashboard dynamically
function updateDashboard() {
    const total = calculateExpenses();
    const remaining = budget - total;

    totalBudget.textContent = formatMoney(budget);
    totalExpenses.textContent = formatMoney(total);
    balance.textContent = formatMoney(remaining);

    // Conditional statements for budget feedback
    if (budget === 0) {
        budgetStatus.textContent = "Please set your budget first.";
        budgetStatus.style.color = "gray";
    } else if (remaining < 0) {
        budgetStatus.textContent =
            "Warning! You have exceeded your budget.";
        budgetStatus.style.color = "red";
    } else if (remaining === 0) {
        budgetStatus.textContent =
            "Your entire budget has been spent.";
        budgetStatus.style.color = "red";
    } else if (total >= budget * 0.8) {
        budgetStatus.textContent =
            "Warning! You have used 80% or more of your budget.";
        budgetStatus.style.color = "orange";
    } else {
        budgetStatus.textContent =
            "Great! You are managing your budget well.";
        budgetStatus.style.color = "green";
    }

    // Display expense records using a loop
    expenseList.innerHTML = "";

    for (let i = 0; i < expenses.length; i++) {
        const listItem = document.createElement("li");

        const details = document.createElement("span");
        details.textContent =
            expenses[i].name + " (" + expenses[i].category + ") - " +
            formatMoney(expenses[i].amount);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.dataset.index = i;

        listItem.appendChild(details);
        listItem.appendChild(deleteButton);
        expenseList.appendChild(listItem);
    }
}

// Handle delete button clicks
expenseList.addEventListener("click", function (event) {
    if (event.target.classList.contains("delete-btn")) {
        const index = Number(event.target.dataset.index);

        expenses.splice(index, 1);

        updateDashboard();
    }
});

// Display the initial dashboard
updateDashboard();