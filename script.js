let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function saveData(){
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function renderExpenses(){

    const list = document.getElementById("expenseList");
    list.innerHTML = "";

    let total = 0;

    expenses.forEach((expense,index)=>{

        total += expense.amount;

        const li = document.createElement("li");

        li.innerHTML = `
            <div>
                <strong>${expense.title}</strong>
                <br>
                ${expense.category} | ₹${expense.amount}
            </div>

            <button class="delete-btn"
                onclick="deleteExpense(${index})">
                Delete
            </button>
        `;

        list.appendChild(li);
    });

    document.getElementById("total").textContent = total;
}

function addExpense(){

    const title = document.getElementById("title").value;
    const amount = Number(document.getElementById("amount").value);
    const category = document.getElementById("category").value;

    if(title === "" || amount <= 0){
        alert("Enter valid data");
        return;
    }

    expenses.push({
        title,
        amount,
        category
    });

    saveData();
    renderExpenses();

    document.getElementById("title").value="";
    document.getElementById("amount").value="";
}

function deleteExpense(index){
    expenses.splice(index,1);
    saveData();
    renderExpenses();
}

renderExpenses();