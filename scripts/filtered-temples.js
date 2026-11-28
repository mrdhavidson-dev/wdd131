// Footer: year and last modified
document.querySelector("#currentyear").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent = document.lastModified;

// Hamburger menu
const menuButton = document.querySelector("#menu");
const nav = document.querySelector("#nav");

menuButton.addEventListener("click", () => {
  nav.classList.toggle("open");
  const isOpen = nav.classList.contains("open");
  menuButton.textContent = isOpen ? "✕" : "☰";
  menuButton.setAttribute("aria-expanded", isOpen);
});

// Temple data
const temples = [
  {
    templeName: "Aba Nigeria",
    location: "Aba, Nigeria",
    dedicated: "2005, August, 7",
    area: 11500,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
  },
  {
    templeName: "Manti Utah",
    location: "Manti, Utah, United States",
    dedicated: "1888, May, 21",
    area: 74792,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg"
  },
  {
    templeName: "Payson Utah",
    location: "Payson, Utah, United States",
    dedicated: "2015, June, 7",
    area: 96630,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg"
  },
  {
    templeName: "Yigo Guam",
    location: "Yigo, Guam",
    dedicated: "2020, May, 2",
    area: 6861,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg"
  },
  {
    templeName: "Washington D.C.",
    location: "Kensington, Maryland, United States",
    dedicated: "1974, November, 19",
    area: 156558,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg"
  },
  {
    templeName: "Lima Perú",
    location: "Lima, Perú",
    dedicated: "1986, January, 10",
    area: 9600,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
  },
  {
    templeName: "Mexico City Mexico",
    location: "Mexico City, Mexico",
    dedicated: "1983, December, 2",
    area: 116642,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg"
  },
  // Three added temples (using local images from the original assignment).
  // Double-check the dates and areas against churchofjesuschristtemples.org.
  {
    templeName: "Accra Ghana",
    location: "Accra, Ghana",
    dedicated: "2004, January, 11",
    area: 17500,
    imageUrl: "images/ghana_lds.jpg"
  },
  {
    templeName: "Dallas Texas",
    location: "Dallas, Texas, United States",
    dedicated: "1984, October, 19",
    area: 44207,
    imageUrl: "images/dallas_temple_lds.jpg"
  },
  {
    templeName: "Boston Massachusetts",
    location: "Belmont, Massachusetts, United States",
    dedicated: "2000, October, 1",
    area: 69600,
    imageUrl: "images/boston.webp"
  }
];

const main = document.querySelector("main");
const pageTitle = document.querySelector("main h1");
const navLinks = document.querySelectorAll("#nav a");

// Get the year from a string like "1888, May, 21"
function getYear(temple) {
  return parseInt(temple.dedicated.split(",")[0], 10);
}

// Build and display a card for every temple in the given list
function createTempleCard(templeList) {
  // Remove the cards that are currently displayed
  main.querySelectorAll("figure").forEach((card) => card.remove());

  const fragment = document.createDocumentFragment();

  templeList.forEach((temple) => {
    const card = document.createElement("figure");

    const img = document.createElement("img");
    img.src = temple.imageUrl;
    img.alt = `${temple.templeName} Temple`;
    img.loading = "lazy";
    img.decoding = "async";
    img.width = 400;
    img.height = 250;

    const caption = document.createElement("figcaption");
    caption.innerHTML = `
      <h2>${temple.templeName}</h2>
      <p><span class="label">Location:</span> ${temple.location}</p>
      <p><span class="label">Dedicated:</span> ${temple.dedicated}</p>
      <p><span class="label">Size:</span> ${temple.area.toLocaleString()} sq ft</p>
    `;

    card.append(img, caption);
    fragment.appendChild(card);
  });

  main.appendChild(fragment);
}

// Filters for the navigation menu
const filters = {
  home: { title: "Home", test: () => true },
  old: { title: "Old", test: (t) => getYear(t) < 1900 },
  new: { title: "New", test: (t) => getYear(t) > 2000 },
  large: { title: "Large", test: (t) => t.area > 90000 },
  small: { title: "Small", test: (t) => t.area < 10000 }
};

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const filter = filters[link.dataset.filter];

    pageTitle.textContent = filter.title;

    // Keep the highlighted menu item in sync with the current filter
    navLinks.forEach((a) => a.removeAttribute("aria-current"));
    link.setAttribute("aria-current", "page");

    createTempleCard(temples.filter(filter.test));

    // Close the mobile menu after choosing
    nav.classList.remove("open");
    menuButton.textContent = "☰";
    menuButton.setAttribute("aria-expanded", false);
  });
});

// Show all temples on first load
createTempleCard(temples);