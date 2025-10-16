// Constructor function for Expense
function Expense(desc, amount, category) {
  this.desc = desc;
  this.amount = amount;
  this.category = category;
}

// Array to store all expenses
let expenses = [];

// Add Expense
document.getElementById("expenseForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const desc = document.getElementById("desc");
  const amount = document.getElementById("amount");
  const category = document.getElementById("category");

  try {
    // Validation
    if (desc.value.trim() === "" || category.value === "") {
      throw new Error("Please fill all fields");
    }
    if (isNaN(amount.value) || amount.value <= 0) {
      throw new Error("Amount must be a valid positive number");
    }

    // Create and store expense object
    const expense = new Expense(desc.value.trim(), parseFloat(amount.value), category.value);
    expenses.push(expense);

    // Clear input fields
    desc.value = "";
    amount.value = "";
    category.value = "";

    // Display updated list
    displayExpenses(expenses);
  } catch (error) {
    alert("Error: " + error.message);
  }
});

// Display expenses in table
function displayExpenses(list) {
  const tbody = document.querySelector("#expenseTable tbody");
  tbody.innerHTML = "";

  list.forEach((expense, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${expense.desc}</td>
      <td>${expense.amount.toFixed(2)}</td>
      <td>${expense.category}</td>
      <td><button onclick="deleteExpense(${index})"><i class="fas fa-trash-alt"></i> Delete</button></td>
    `;

    tbody.appendChild(row);
  });

  calculateTotal(list);
}

// Delete expense
function deleteExpense(index) {
  expenses.splice(index, 1);
  displayExpenses(expenses);
}

// Calculate total expense
function calculateTotal(list) {
  let total = 0;
  for (let i = 0; i < list.length; i++) {
    total += list[i].amount;
  }
  document.getElementById("totalExpense").textContent = "Total Expense: $" + total.toFixed(2);
}

// Filter by category
document.getElementById("filterCategory").addEventListener("change", function () {
  const selectedCategory = this.value;

  if (selectedCategory === "All") {
    displayExpenses(expenses);
  } else {
    const filtered = expenses.filter(exp => exp.category === selectedCategory);
    displayExpenses(filtered);
  }
});

// Reset all data
document.getElementById("resetBtn").addEventListener("click", function () {
  if (confirm("Are you sure you want to reset all data?")) {
    expenses = [];
    document.querySelector("#expenseTable tbody").innerHTML = "";
    document.getElementById("totalExpense").textContent = "Total Expense: $0";
  }
});

// Dark mode toggle
document.getElementById("themeToggle").addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
  const icon = this.querySelector("i");
  if (document.body.classList.contains("dark-mode")) {
    icon.className = "fas fa-sun";
  } else {
    icon.className = "fas fa-moon";
  }
});
