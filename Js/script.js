const form = document.getElementById('transaccion-form');
const transaccionList = document.getElementById('transaccion-list');
const totalIncomeEl = document.getElementById('total-income');
const totalExpenseEl = document.getElementById('total-expense');
const balanceEl = document.getElementById('balance');
const ctx = document.getElementById('financeChart').getContext('2d');
let transacciones = JSON.parse(localStorage.getItem('transacciones')) || [];



form.addEventListener('submit', (e) => {
  e.preventDefault(); // evitar que recargue la página

  // Leer valores del formulario
  const concepto = document.getElementById('concepto').value;
  const monto = document.getElementById('monto').value;
  const type = document.getElementById('type').value;

  // Agregar nueva transacción al array
  transacciones.push({ concepto, monto, type });

  // Limpiar el formulario
  form.reset();

  // Actualizar la interfaz y gráfico
  updateUI();
});





function updateUI() {
  // Limpiar la lista de transacciones
  transaccionList.innerHTML = '';

  let totalIncome = 0;
  let totalExpense = 0;

  // Recorremos todas las transacciones
  transacciones.forEach((t, index) => {
    // Crear un elemento <li> para cada transacción
    const li = document.createElement('li');

    li.innerHTML = `  
      <p>${t.concepto} - ${t.type} - $${t.monto}</p>
      <button onclick="deleteTransaction(${index})">❌</button>
    `;
    transaccionList.appendChild(li);
    li.classList.add("transaccion-item");
    // Sumar ingresos y gastos
    if (t.type === 'ingreso') totalIncome += parseFloat(t.monto);
    else totalExpense += parseFloat(t.monto);
  });

  // Actualizar totales en la UI
  totalIncomeEl.textContent = totalIncome;
  totalExpenseEl.textContent = totalExpense;
  balanceEl.textContent = totalIncome - totalExpense;

  // Guardar los datos en localStorage
  localStorage.setItem('transacciones', JSON.stringify(transacciones));

  // Actualizar el gráfico
  updateChart(totalIncome, totalExpense);
}

function deleteTransaction(index) {
  transacciones.splice(index, 1); // eliminar del array
  updateUI(); // actualizar todo
}

let financeChart;

function updateChart(income, expense) {
  const data = {
    labels: ['Ingresos', 'Gastos'],
    datasets: [{
      data: [income, expense],
      backgroundColor: ['#4CAF50', '#F44336'],
      borderRadius: 5
    }]
  };

  const config = {
    type: 'doughnut', // también puedes usar 'bar' o 'pie'
    data: data,
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'bottom' }
      }
    }
  };

  // Si ya existe un gráfico, lo destruimos antes de crear uno nuevo

  if (financeChart) {
    financeChart.destroy();
  }
  financeChart = new Chart(ctx, config);
}

