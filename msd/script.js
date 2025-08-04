const restaurants = [
  {
    name: "Pizza Palace",
    cuisine: "Italian",
    rating: 4.6,
    location: "Downtown",
    image: "https://source.unsplash.com/400x300/?pizza",
  },
  {
    name: "Curry House",
    cuisine: "Indian",
    rating: 4.4,
    location: "Midtown",
    image: "https://source.unsplash.com/400x300/?curry",
  },
  {
    name: "Sushi World",
    cuisine: "Japanese",
    rating: 4.8,
    location: "Uptown",
    image: "https://source.unsplash.com/400x300/?sushi",
  },
  {
    name: "Burger Barn",
    cuisine: "American",
    rating: 4.2,
    location: "Downtown",
    image: "https://source.unsplash.com/400x300/?burger",
  }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartDisplay() {
  const cartItems = document.getElementById("cartItems");
  cartItems.innerHTML = "";
  cart.forEach((item, index) => {
    const p = document.createElement("p");
    p.textContent = `${item.name}`;
    cartItems.appendChild(p);
  });
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(item) {
  cart.push(item);
  updateCartDisplay();
}

function renderRestaurants(data) {
  const list = document.getElementById("restaurantList");
  list.innerHTML = "";

  data.forEach((restaurant) => {
    const card = document.createElement("div");
    card.className = "restaurant-card";
    card.innerHTML = `
      <img src="${restaurant.image}" alt="${restaurant.name}">
      <div class="content">
        <h2>${restaurant.name}</h2>
        <p>Cuisine: ${restaurant.cuisine}</p>
        <p>Rating: ⭐ ${restaurant.rating}</p>
        <p>Location: ${restaurant.location}</p>
        <button onclick='addToCart(${JSON.stringify(restaurant)})'>Add to Cart</button>
      </div>
    `;
    list.appendChild(card);
  });
}

function filterRestaurants() {
  const search = document.getElementById("search").value.toLowerCase();
  const cuisine = document.getElementById("cuisineFilter").value;
  const rating = parseFloat(document.getElementById("ratingFilter").value);

  const filtered = restaurants.filter((r) => {
    return (
      r.name.toLowerCase().includes(search) &&
      (cuisine === "" || r.cuisine === cuisine) &&
      (isNaN(rating) || r.rating >= rating)
    );
  });

  renderRestaurants(filtered);
}

document.getElementById("search").addEventListener("input", filterRestaurants);
document.getElementById("cuisineFilter").addEventListener("change", filterRestaurants);
document.getElementById("ratingFilter").addEventListener("change", filterRestaurants);

// Initial load
renderRestaurants(restaurants);
updateCartDisplay();
