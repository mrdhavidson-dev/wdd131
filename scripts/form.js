// Sample data source. Replace with the product array provided in your course.
const products = [
  { id: "fp-1000", name: "Smart Thermostat", averagerating: 4.5 },
  { id: "fp-2000", name: "Solar Water Heater", averagerating: 4.2 },
  { id: "fp-3000", name: "Video Doorbell", averagerating: 4.0 },
  { id: "fp-4000", name: "Heat Pump", averagerating: 4.7 },
  { id: "fp-5000", name: "Garage Door Opener", averagerating: 3.9 }
];

const select = document.querySelector("#productName");
products.forEach((product) => {
  const option = document.createElement("option");
  option.value = product.id;
  option.textContent = product.name;
  select.append(option);
});

document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent = document.lastModified;