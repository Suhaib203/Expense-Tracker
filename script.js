const form = document.getElementById("expenseForm");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const listDiv = document.getElementById("list");
const totalEl = document.getElementById("total");

let expenses = [];

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);

  if (title === "") return;
  if (!Number.isFinite(amount) || amount <= 0) {
    alert("أدخل مبلغ صحيح أكبر من 0");
    return;
  }

  const expense = {
    id: Date.now(),
    title,
    amount
  };

  expenses.push(expense);
  render();

  form.reset();
});

function render() {
  // عرض القائمة
  listDiv.innerHTML = "";
  expenses.forEach(exp => {
    const div = document.createElement("div");
    div.className = "item";

    div.innerHTML = `
      <div>
        <strong>${exp.title}</strong><br>
        <small>${exp.amount.toFixed(2)} JOD</small>
      </div>
      <button class="delete" onclick="deleteExpense(${exp.id})">حذف</button>
    `;

    listDiv.appendChild(div);
  });

  
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  totalEl.textContent = total.toFixed(2);
}

function deleteExpense(id) {
  expenses = expenses.filter(exp => exp.id !== id);
  render();
}
