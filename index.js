const expenseForm=document.getElementById('expenseForm');
const expenseList=document.getElementById('expenseList');

const nameInput=document.getElementById('expense-name');
const amountInput=document.getElementById('expense-amount');
const categoryInput=document.getElementById('expense-category');

let expenses=JSON.parse(localStorage.getItem('expenses'))||[];


displayExpenses();

expenseForm.addEventListener("submit",function(e){
    e.preventDefault();

    const name=nameInput.value.trim();
    const amount=amountInput.value.trim();
    const category=categoryInput.value.trim();

    if(name===""|| amount===""|| category===""){
        alert("please feild all the fields");
        return;
    }

    const expense={
        id:Date.now(),
        name,
        amount,
        category

    }
    expenses.push(expense);
    localStorage.setItem('expenses',JSON.stringify(expenses));
    displayExpenses();
    expenseForm.reset();
})

function displayExpenses(){
    expenseList.innerHTML="";
    expenses.forEach(expense=>{
        const li=document.createElement('li');
        li.className = "list-group-item d-flex justify-content-between align-items-center";
        
        li.innerHTML = `
  <div>
    <strong>${expense.name}</strong> - ₹${expense.amount}
    <span class="badge bg-info text-dark">${expense.category}</span>
  </div>
  <div>
    <button class="btn btn-sm btn-warning me-2" onclick="editExpense(${expense.id})">Edit Expense </button>
    <button class="btn btn-sm btn-danger" onclick="deleteExpense(${expense.id})">Delete Expense</button>
  </div>
`;
 expenseList.appendChild(li);
    });
}
  function deleteExpense(id) {
  expenses = expenses.filter((expense) => expense.id !== id);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  displayExpenses();
}
function editExpense(id) {
  const expense = expenses.find((exp) => exp.id === id);
  nameInput.value = expense.name;
  amountInput.value = expense.amount;
  categoryInput.value = expense.category;
  deleteExpense(id);
}

