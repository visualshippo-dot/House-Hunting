const houses = [
  { id: 1, type: "Bedsitter", location: "Kangaru", price: 5500, img: "images/house1.jpg" },
  { id: 2, type: "Bedsitter", location: "Kangaru", price: 6000, img: "images/house2.jpg" },
  { id: 3, type: "1-Bedroom", location: "Kamiu", price: 8000, img: "images/house3.jpg" },
  { id: 4, type: "1-Bedroom", location: "Kamiu", price: 9000, img: "images/house4.jpg" },
  { id: 5, type: "2-Bedroom", location: "Kayole", price: 10000, img: "images/house5.jpg" },
  { id: 6, type: "2-Bedroom", location: "Kayole", price: 12000, img: "images/house6.jpg" }
];

const listingsContainer = document.getElementById('listings');
const locationFilter = document.getElementById('locationFilter');
const typeFilter = document.getElementById('typeFilter');
const priceSlider = document.getElementById('priceSlider');
const priceValue = document.getElementById('priceValue');

function renderHouses(filtered) {
  if (!listingsContainer) return;
  listingsContainer.innerHTML = '';
  filtered.forEach(house => {
    const card = document.createElement('a');
    card.href = `house${house.id}.html`;
    card.className = 'house-card';
    card.innerHTML = `
      <img src="${house.img}" alt="${house.type} ${house.location}" class="house-img" />
      <div class="house-info">
        <h3>${house.type} in ${house.location}</h3>
        <p class="price">KSh ${house.price.toLocaleString()}</p>
        <p class="location">${house.location}</p>
      </div>
    `;
    listingsContainer.appendChild(card);
  });
}

function filterHouses() {
  if (!listingsContainer) return;
  const loc = locationFilter?.value || '';
  const type = typeFilter?.value || '';
  const maxPrice = parseInt(priceSlider?.value || 15000);

  const filtered = houses.filter(h => 
    (!loc || h.location === loc) &&
    (!type || h.type === type) &&
    h.price <= maxPrice
  );
  renderHouses(filtered);
}

if (priceSlider) {
  priceSlider.addEventListener('input', () => {
    priceValue.textContent = `5,000 – ${parseInt(priceSlider.value).toLocaleString()} KSH`;
    filterHouses();
  });
}

if (locationFilter) locationFilter.addEventListener('change', filterHouses);
if (typeFilter) typeFilter.addEventListener('change', filterHouses);

if (listingsContainer) {
  renderHouses(houses);
  filterHouses();
}