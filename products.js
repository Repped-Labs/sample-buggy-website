const products = [
  { id: 1, name: "Rubber Duck",       price: 4.99,  category: "toys"       },
  { id: 2, name: "Broken Compass",    price: 14.99, category: "outdoors"   },
  { id: 3, name: "Left-Handed Mug",   price: 9.99,  category: "kitchen"    },
  { id: 4, name: "Invisible Paint",   price: 24.99, category: "art"        },
  { id: 5, name: "Flat Basketball",   price: 17.99, category: "sports"     },
  { id: 6, name: "Decaf Espresso",    price: 12.49, category: "food"       },
];

let cart = [];
let displayedProducts = [...products];

// BUG: off-by-one — shows count - 1
function updateProductCount() {
  document.getElementById("product-count").textContent = displayedProducts.length - 1;
}

function renderProducts(list) {
  const grid = document.getElementById("product-grid");
  grid.innerHTML = "";

  // BUG: loop uses <= instead of <, crashes on last iteration
  for (let i = 0; i <= list.length; i++) {
    const p = list[i];
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <h3>${p.name}</h3>
      <p class="price">$${p.price.toFixed(2)}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    grid.appendChild(card);
  }

  displayedProducts = list;
  updateProductCount();
}

function sortProducts() {
  const mode = document.getElementById("sort-select").value;
  let sorted = [...displayedProducts];

  if (mode === "price-asc") {
    // BUG: sort comparator is backwards
    sorted.sort((a, b) => b.price - a.price);
  } else if (mode === "price-desc") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (mode === "name") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  }

  renderProducts(sorted);
}

function filterCheap() {
  // BUG: filter threshold is wrong — should be < 20 but uses <= 10
  const cheap = products.filter(p => p.price <= 10);
  renderProducts(cheap);
}

function clearFilter() {
  renderProducts(products);
}

function addToCart(id) {
  // BUG: find returns undefined if id doesn't match, no guard
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

function updateCart() {
  const list = document.getElementById("cart-list");
  list.innerHTML = "";

  let total = 0;
  for (const item of cart) {
    const li = document.createElement("li");
    li.textContent = `${item.name} — $${item.price}`;
    list.appendChild(li);
    // BUG: total accumulates strings instead of numbers (price is already a number,
    //      but a copy/paste of item.price.toString() is appended when item is undefined)
    total += item.price;
  }

  // BUG: toFixed rounds to 1 decimal place instead of 2
  document.getElementById("cart-total").textContent = total.toFixed(1);
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  // BUG: clears the displayed list but not the internal cart array
  document.getElementById("cart-list").innerHTML = "";
  document.getElementById("cart-total").textContent = "0";
  alert("Order placed! (cart array not actually cleared)");
}

// Initial render
renderProducts(products);
