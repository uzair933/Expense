import * as modle from './modle.js';

class View {
    constructor() {
        this.tableBody = document.querySelector('#expensesTable tbody');
        this.totalAmount = document.getElementById('totalAmount');
    }

    _rowTemplate(item) {

        const tr = document.createElement('tr');
        tr.innerHTML = `<td class="small">${new Date(item.date).toLocaleDateString()}</td>
                    <td class="small">${item.category}</td>
                    <td class="small">${item.desc || '-'} </td>
                    <td class="small">${modle.formatMoney(item.amount)}</td>
                    <td style="width:70px"><button data-id="${item.id}" class="delBtn">Delete</button></td>`;
        this.tableBody.appendChild(tr);


    }
    _totalAmount(array) {
        let total = 0;
        array.forEach(item => total += Number(item.amount));
        this.totalAmount.textContent = modle.formatMoney(total);
    }
    _clearInputs() {
        date.value = '';
        amount.value = '';
        desc.value = '';
    }
    _localStorageUpdate(array) {
        localStorage.setItem('expenses', JSON.stringify(array));
    }
}
export default new View();