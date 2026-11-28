// Keep the product list in sync with form.js (id -> display name).
const productNames = {
  "fp-1000": "Smart Thermostat",
  "fp-2000": "Solar Water Heater",
  "fp-3000": "Video Doorbell",
  "fp-4000": "Heat Pump",
  "fp-5000": "Garage Door Opener"
};

// Count completed reviews, once per load of this page.
let count = 0;
try {
  count = Number(localStorage.getItem("reviewCount")) || 0;
  count += 1;
  localStorage.setItem("reviewCount", count);
} catch (err) {
  console.error("Could not use localStorage:", err);
}
document.querySelector("#counter").textContent =
  count > 0 ? `You have completed ${count} review${count === 1 ? "" : "s"} on this device.` : "";

const params = new URLSearchParams(window.location.search);
const summary = document.querySelector("#summary");

function addRow(label, value) {
  if (!value) return;
  const dt = document.createElement("dt");
  dt.textContent = label;
  const dd = document.createElement("dd");
  dd.textContent = value;
  summary.append(dt, dd);
}

const rating = Number(params.get("rating"));
const productId = params.get("productName");

addRow("Product", productNames[productId] || productId);
addRow("Overall rating", rating ? "★".repeat(rating) + "☆".repeat(5 - rating) + ` (${rating} of 5)` : "");
addRow("Installed on", params.get("installDate"));
addRow("Useful features", params.getAll("features").join(", "));
addRow("Review", params.get("writtenReview"));
addRow("Reviewer", params.get("userName"));

document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent = document.lastModified;