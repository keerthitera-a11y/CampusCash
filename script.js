
// Variables to store the user's budget
let income = 0;
let spendingLimit = 0;
let savingsGoal = 0;

// Array to store all expenses
let expenses = [];

// Array of expense categories
let categories = [
    "Housing",
    "Food",
    "School",
    "Entertainment",
    "Transportation",
    "Other"
];

// Format a number as a dollar amount
function formatMoney(amount) {
    return "$" + amount.toFixed(2);
}

// Calculate and return the total expenses
function calculateTotalExpenses() {
    let total = 0;

    for (let i = 0; i < expenses.length; i++) {
        total = total + expenses[i].amount;
    }

    return total;
}

// Update the user's budget
function updateBudget() {
    let newIncome = Number(document.getElementById("income").value);
    let newLimit = Number(document.getElementById("limit").value);
    let newSavings = Number(document.getElementById("savings").value);

    // Prevent negative budget amounts
    if (newIncome < 0 || newLimit < 0 || newSavings < 0) {
        alert("Please enter positive amounts.");
        return;
    }

    income = newIncome;
    spendingLimit = newLimit;
    savingsGoal = newSavings;

    updateDashboard();
}

// Add a new expense to the array
function addExpense() {
    let name = document.getElementById("expense-name").value;
    let amount = Number(document.getElementById("expense-amount").value);
    let category = document.getElementById("category").value;

    // Check that all fields are completed
    if (name.trim() === "" || amount <= 0 || category === "") {
        alert("Please complete all expense fields.");
        return;
    }

    // Create an expense object
    let expense = {
        name: name,
        amount: amount,
        category: category
    };

    // Add the object to the expenses array
    expenses.push(expense);

    // Clear the input fields
    document.getElementById("expense-name").value = "";
    document.getElementById("expense-amount").value = "";
    document.getElementById("category").value = "";

    updateDashboard();
}

// Update the budget summary
function updateDashboard() {
    let total = calculateTotalExpenses();
    let balance = income - total;

    document.getElementById("display-income").textContent = formatMoney(income);
    document.getElementById("display-expenses").textContent = formatMoney(total);
    document.getElementById("display-balance").textContent = formatMoney(balance);
    document.getElementById("display-savings").textContent = formatMoney(savingsGoal);

    // Change the balance color if it is negative
    if (balance < 0) {
        document.getElementById("display-balance").style.color = "red";
    } else {
        document.getElementById("display-balance").style.color = "#234D3C";
    }

    displayExpenses();
    updateBudgetBar();
    updateSpendingBreakdown();
}

// Display expenses and filter by category
function displayExpenses() {
    let expenseList = document.getElementById("expense-list");
    let filter = document.getElementById("filter-category").value;

    // Clear the previous expense list
    expenseList.innerHTML = "";

    let count = 0;

    for (let i = 0; i < expenses.length; i++) {
        let expense = expenses[i];

        if (filter === "All" || expense.category === filter) {

            // Create a container for the expense
            let item = document.createElement("div");
            item.className = "expense-item";

            // Create the expense information
            let details = document.createElement("div");

            let expenseName = document.createElement("p");
            expenseName.textContent = expense.name;

            let expenseInfo = document.createElement("p");
            expenseInfo.textContent = expense.category + " | " + formatMoney(expense.amount);

            details.appendChild(expenseName);
            details.appendChild(expenseInfo);

            // Create a delete button
            let deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-button";

            deleteButton.addEventListener("click", function() {
                deleteExpense(i);
            });

            item.appendChild(details);
            item.appendChild(deleteButton);
            expenseList.appendChild(item);

            count = count + 1;
        }
    }

    // Display a message if there are no expenses
    if (count === 0) {
        expenseList.textContent = "No expenses to display.";
    }
}

// Remove an expense from the array
function deleteExpense(index) {
    expenses.splice(index, 1);
    updateDashboard();
}

// Update the monthly spending limit bar
function updateBudgetBar() {
    let total = calculateTotalExpenses();
    let bar = document.getElementById("budget-bar");
    let message = document.getElementById("budget-message");

    if (spendingLimit === 0) {
        bar.style.width = "0%";
        message.textContent = "Set a spending limit greater than $0.";
        return;
    }

    let percentage = (total / spendingLimit) * 100;

    // Prevent the bar from exceeding its container
    if (percentage > 100) {
        bar.style.width = "100%";
    } else {
        bar.style.width = percentage + "%";
    }

    // Check whether the user is over budget
    if (total > spendingLimit) {
        bar.style.backgroundColor = "#C45C50";
        message.textContent = "You are over your spending limit by " +
            formatMoney(total - spendingLimit);
    } else {
        bar.style.backgroundColor = "#234D3C";
        message.textContent = formatMoney(total) + " spent out of " +
            formatMoney(spendingLimit) + ". " +
            formatMoney(spendingLimit - total) + " remaining.";
    }
}

// Calculate and return spending for one category
function calculateCategoryTotal(category) {
    let total = 0;

    for (let i = 0; i < expenses.length; i++) {
        if (expenses[i].category === category) {
            total = total + expenses[i].amount;
        }
    }

    return total;
}

// Update the visual spending breakdown
function updateSpendingBreakdown() {
    let total = calculateTotalExpenses();

    for (let i = 0; i < categories.length; i++) {
        let category = categories[i];
        let categoryTotal = calculateCategoryTotal(category);
        let percentage = 0;

        if (total > 0) {
            percentage = (categoryTotal / total) * 100;
        }

        let bar = document.getElementById(category.toLowerCase() + "-bar");

        bar.style.width = percentage + "%";
    }
}

// Event listeners for user interactions
document.getElementById("update-budget").addEventListener("click", updateBudget);

document.getElementById("add-expense").addEventListener("click", addExpense);

document.getElementById("filter-category").addEventListener("change", displayExpenses);
