{
const form = document.getElementById("invoice");
const items = document.getElementById("items");
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

// Add one blank item row
function addRow() {
  const row = items.insertRow();
  row.innerHTML = `
    <td><input aria-label="Item description"></td>
    <td><input aria-label="Amount" class="amount number" inputmode="decimal"></td>`;
}

// Turn a field's text into a number (blank counts as 0)
function toNumber(input) {
  return parseFloat(input.value) || 0;
}

// Allow only digits and one decimal point
function cleanNumber(input) {
  const [whole, ...rest] = input.value.replace(/[^\d.]/g, "").split(".");
  input.value = rest.length ? whole + "." + rest.join("") : whole;
}

// Tax applies to the item subtotal; other costs are added after tax
function calculate() {
  let subtotal = 0;
  document.querySelectorAll(".amount").forEach(input => subtotal += toNumber(input));

  const tax = subtotal * toNumber(document.getElementById("taxRate")) / 100;
  const total = subtotal + tax + toNumber(document.getElementById("other"));

  document.getElementById("subtotal").textContent = money.format(subtotal);
  document.getElementById("total").textContent = money.format(total);
}

// Default the date to today (local time)
function setToday() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  document.getElementById("date").value = `${now.getFullYear()}-${month}-${day}`;
}

function reset() {
  form.reset();
  items.innerHTML = "";
  for (let i = 0; i < 4; i++) addRow();
  setToday();
  calculate();
}

form.addEventListener("input", event => {
  if (event.target.classList.contains("number")) cleanNumber(event.target);
  calculate();
});
form.addEventListener("submit", event => event.preventDefault());
document.getElementById("addRow").addEventListener("click", addRow);
document.getElementById("clear").addEventListener("click", reset);

reset();
}
