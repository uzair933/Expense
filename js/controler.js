
import * as modle from './modle.js';
import view from './view.js';


const clearAllBtn = document.getElementById('clearAll');
const delBtns = document.getElementsByClassName('delBtn');
const addBtn = document.getElementById('submit');
const tableBody = document.querySelector('#expensesTable tbody');
let array = localStorage.getItem('expenses') ? JSON.parse(localStorage.getItem('expenses')) : [];

window.addEventListener('load', function () {

    modle.loopArray(array);
    view._totalAmount(array);

    modle.renderChart(array);
})

addBtn.addEventListener('click', function (e) {
    e.preventDefault();

    let object = modle.createObject(array);
    if (date.value === '' || category.value === '' || amount.value === '') {
        alert("Please fill all the required fields!");
        return;
    }

    array.push(object);
    view._localStorageUpdate(array);

    view._rowTemplate(object);

    view._totalAmount(array);

    view._clearInputs();

    modle.renderChart(array);
});

clearAllBtn.addEventListener('click', function () {
    modle.bigWarning(array);
});
tableBody.addEventListener('click', function (e) {
    if (e.target.classList.contains('delBtn')) {

        const delId = e.target.getAttribute('data-id');
        modle.renderChart(array);

        array = array.filter(item => item.id != delId);
        view._localStorageUpdate(array);

        // Remove row

        e.target.closest('tr').remove();

        view._totalAmount(array);

        modle.renderChart(array);
    }
});
