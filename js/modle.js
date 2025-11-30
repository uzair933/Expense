import view from './view.js';

const date = document.getElementById('date');
const category = document.getElementById('category');
const amount = document.getElementById('amount');
const desc = document.getElementById('desc');
const addBtn = document.getElementById('submit');
const tableBody = document.querySelector('#expensesTable tbody');
const totalAmount = document.getElementById('totalAmount');



export function formatMoney(n) { return 'PKR ' + Number(n).toLocaleString(); }

export function loopArray(array) {
    array.forEach(function (item) {
        view._rowTemplate(item);
    })
}
export function createObject(array) {
    let object = { date: date.value, category: category.value, amount: amount.value, desc: desc.value, id: Date.now() };
    return object;
}
export function bigWarning(array) {
    if (confirm("Kya tum iss expense ko delete karna chahte ho?")) {
        // Yes pressed → yahan code chalega
        localStorage.removeItem('expenses');
        totalAmount.textContent = 'PKR 0';
        tableBody.innerHTML = '';
        window.myChart.destroy();
        // Don't reassign imported binding; clear the array in-place
        array.length = 0;
    }
}

export function renderChart(expensesArray) {
    const ctx = document.getElementById('expenseChart').getContext('2d');
    if (window.myChart) {
        window.myChart.destroy();
    }
    const categoryTotals = {};
    expensesArray.forEach(item => {
        if (!categoryTotals[item.category]) {
            categoryTotals[item.category] = 0;
        }
        categoryTotals[item.category] += Number(item.amount);
    });
    const labels = Object.keys(categoryTotals);
    const data = Object.values(categoryTotals)

    window.myChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                data: data
            }]
        }
    });
}

