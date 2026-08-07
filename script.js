const balance = document.getElementById("balance");
const moneyplus = document.getElementById("money-plus");
const moneyminus = document.getElementById("money-minus");
const list = document.getElementById("list");
const form = document.getElementById("form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");

let transactions = [];

form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (text.value.trim() === "" || amount.value.trim() === "") {
        alert("Please enter description and amount");
        return;
    }

    const transaction = {
        id: Date.now(),
        text: text.value,
        amount: Number(amount.value)
    };

    transactions.push(transaction);

    updateValues();

    text.value = "";
    amount.value = "";
});

function updateValues() {
    list.innerHTML = "";

    let income = 0;
    let expense = 0;

    transactions.forEach(function (transaction) {
        const li = document.createElement("li");

        if (transaction.amount > 0) {
            income += transaction.amount;

            li.innerHTML = `
                ${transaction.text}
                <span style="color: green;">
                    +$${transaction.amount.toFixed(2)}
                </span>
                <button onclick="deleteTransaction(${transaction.id})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            `;
        } else {
            expense += Math.abs(transaction.amount);

            li.innerHTML = `
                ${transaction.text}
                <span style="color: red;">
                    -$${Math.abs(transaction.amount).toFixed(2)}
                </span>
                <button onclick="deleteTransaction(${transaction.id})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            `;
        }

        list.appendChild(li);
    });

    balance.innerHTML = "$" + (income - expense).toFixed(2);
    moneyplus.innerHTML = "$" + income.toFixed(2);
    moneyminus.innerHTML = "$" + expense.toFixed(2);
}

function deleteTransaction(id) {
    transactions = transactions.filter(function (transaction) {
        return transaction.id !== id;
    });

    updateValues();
}
const historyBtn = document.getElementById("historyBtn");

historyBtn.addEventListener("click", function () {
    if (list.style.display === "none") {
        list.style.display = "block";
    } else {
        list.style.display = "none";
    }
});