// Order form: live total, validation and confirmation message
const form = document.querySelector("#order-form");
const message = document.querySelector("#form-message");
const totalEl = document.querySelector("#total");
const breakdownEl = document.querySelector("#total-breakdown");

// Prices from the Price List on the page
const REFILL_PRICE = 25;
const BULK_PRICE = 22;
const BULK_MIN = 20;
const CONTAINER_FEE = 150;
const QUEZON_MIN_GALLONS = 5;

// Works out the total from the current form values
function calculateTotal() {
  const gallons = Number(document.querySelector("#gallons").value) || 0;
  const deliveryFee = Number(document.querySelector("#area").value);
  const needsContainer = document.querySelector("#container").checked;

  // Bulk price applies from 20 gallons up
  const pricePerGallon = gallons >= BULK_MIN ? BULK_PRICE : REFILL_PRICE;
  const water = gallons * pricePerGallon;
  const container = needsContainer ? CONTAINER_FEE : 0;

  return { gallons, pricePerGallon, water, deliveryFee, container, total: water + deliveryFee + container };
}

// Shows the total and a short breakdown on the page
function updateTotal() {
  const t = calculateTotal();
  totalEl.textContent = `₱${t.total}`;
  breakdownEl.textContent =
    `${t.gallons} gal × ₱${t.pricePerGallon} = ₱${t.water}` +
    ` + delivery ₱${t.deliveryFee}` +
    (t.container ? ` + container ₱${t.container}` : "");
}

// Recalculate whenever the customer changes any of these fields
["#gallons", "#area", "#container"].forEach(function (selector) {
  document.querySelector(selector).addEventListener("input", updateTotal);
});

form.addEventListener("submit", function (event) {
  // Stop the page from reloading when the form is submitted
  event.preventDefault();

  const name = document.querySelector("#name").value.trim();
  const time = document.querySelector("#time").value;
  const areaSelect = document.querySelector("#area");
  const t = calculateTotal();

  // Extra check on top of the HTML "required" and "min" attributes
  if (name === "" || !Number.isInteger(t.gallons) || t.gallons < 1) {
    message.textContent = "Please enter your name and a whole number of gallons (1 or more).";
    message.className = "form-message error";
    return;
  }

  // Quezon proper is free delivery only with at least 5 gallons
  if (areaSelect.selectedIndex === 0 && t.gallons < QUEZON_MIN_GALLONS) {
    message.textContent = `Quezon proper delivery needs at least ${QUEZON_MIN_GALLONS} gallons.`;
    message.className = "form-message error";
    return;
  }

  // Every 10 gallons earns 1 raffle ticket
  const tickets = Math.floor(t.gallons / 10);
  let text = `Thanks, ${name}! We got your request for ${t.gallons} gallon(s). ` +
    `Total to pay on delivery: ₱${t.total}. We'll deliver in the ${time.toLowerCase()}.`;
  if (tickets > 0) {
    text += ` You earned ${tickets} raffle ticket(s)!`;
  }

  message.textContent = text;
  message.className = "form-message success";
  form.reset();
  updateTotal(); // refresh the total after the form is cleared
});

// Show the starting total when the page loads
updateTotal();