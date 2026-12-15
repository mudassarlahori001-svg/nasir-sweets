
const WHATSAPP_NUMBER = "923078855322";

// Menu data: prices are taken from the menu provided by the user.
// null means the deal price has not yet been provided.

const menu = [
  // BURGERS
  { name: "Zinger Burger", price: 330, category: "Burger" },
  { name: "Shami Burger", price: 150, category: "Burger" },
  { name: "Double Anda Burger", price: 200, category: "Burger" },
  { name: "Chicken Double Anda Burger", price: 280, category: "Burger" },
  { name: "Chicken Patty Burger", price: 300, category: "Burger" },
  { name: "Chicken Double Patty Burger", price: 500, category: "Burger" },
  { name: "Pizza Zinger Burger", price: 500, category: "Burger" },
  { name: "Pizza Burger", price: 380, category: "Burger" },
  { name: "Double Decker Burger", price: 500, category: "Burger" },
  { name: "Zinger Cheese Burger", price: 450, category: "Burger" },

  // SHAWARMA / PARATHA
  { name: "Zinger Shawarma", price: 330, category: "Shawarma/Paratha" },
  { name: "Zinger Paratha", price: 330, category: "Shawarma/Paratha" },
  { name: "Chicken Paratha", price: 280, category: "Shawarma/Paratha" },
  { name: "Chicken Shawarma", price: 200, category: "Shawarma/Paratha" },
  { name: "Chicken Shawarma Jumbo", price: 250, category: "Shawarma/Paratha" },
  { name: "Chicken Malai Boti", price: 300, category: "Shawarma/Paratha" },
  { name: "Platter Shawarma", price: 450, category: "Shawarma/Paratha" },

  // PIZZA
  { name: "Chicken Tikka Pizza", price: 500, category: "Pizza" },
  { name: "Chicken Fajita Pizza", price: 500, category: "Pizza" },
  { name: "Punjabi Achari Pizza", price: 500, category: "Pizza" },
  { name: "Malai Boti Pizza", price: 500, category: "Pizza" },
  { name: "Behari Kabab Pizza", price: 500, category: "Pizza" },
  { name: "Crown Crust Pizza", price: 500, category: "Pizza" },
  { name: "Kabab Crust Pizza", price: 550, category: "Pizza" },
  { name: "Nasir Special Pizza", price: 550, category: "Pizza" },
  { name: "Lasagna Pizza", price: 500, category: "Pizza" },
  { name: "Peri Peri Pizza", price: 450, category: "Pizza" },
  { name: "Cheese Steak Pizza", price: 450, category: "Pizza" },
  { name: "Vegetarian Pizza", price: 550, category: "Pizza" },
  { name: "2 In 1 Pizza", price: 500, category: "Pizza" },
  { name: "Chicken Supreme", price: 500, category: "Pizza" },
  { name: "Extra Topping", price: 50, category: "Pizza" },

  // DEALS - prices not supplied
  {
    name: "Deal 01",
    description: "Zinger Burger + Regular Fries + 350ml Cold Drink",
    price: null,
    category: "Deals"
  },
  {
    name: "Deal 02",
    description: "2 Zinger Burgers + 2 Patty Burgers + 1 Ltr Cold Drink",
    price: null,
    category: "Deals"
  },
  {
    name: "Deal 04",
    description: "Medium Pizza + 5 Nuggets + 1 Ltr Cold Drink",
    price: null,
    category: "Deals"
  },
  {
    name: "Deal 05",
    description: "2 Medium Pizzas + 5 Nuggets + 0.5 Ltr Cold Drink",
    price: null,
    category: "Deals"
  },
  {
    name: "Deal 07",
    description: "Small Pizza + Zinger Burger + 350ml Cold Drink",
    price: null,
    category: "Deals"
  },
  {
    name: "Deal 08",
    description: "2 Large Pizzas + 1.5 Ltr Cold Drink",
    price: null,
    category: "Deals"
  },
  {
    name: "Deal 09",
    description: "6 Zinger Burgers + 3 Chicken Shawarmas + Patty Burger + 1.5 Ltr Cold Drink",
    price: null,
    category: "Deals"
  },
  {
    name: "Deal 10",
    description: "Family Pizza + 2 Zinger Burgers + Regular Fries + 2.5 Ltr Cold Drink",
    price: null,
    category: "Deals"
  },

  // SANDWICHES
  { name: "Chicken Malai Sandwich", price: 450, category: "Sandwich" },
  { name: "Chicken Tikka Sandwich", price: 450, category: "Sandwich" },

  // SIDES AND OTHERS
  { name: "Loaded Fries", price: 450, category: "Sides" },
  { name: "Fries", price: 200, category: "Sides" },
  { name: "Pasta", price: 450, category: "Sides" },
  { name: "Kabab Bites", price: 600, category: "Sides" },
  { name: "Nuggets", price: 250, category: "Sides" },
  { name: "Hot Wings", price: 250, category: "Sides" }
];

let cart = [];
let activeCategory = "All";

const menuContainer = document.getElementById("menuContainer");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const searchInput = document.getElementById("searchInput");

function formatPrice(price) {
  return "PKR " + Number(price).toLocaleString("en-PK");
}

function renderMenu() {
  const searchTerm = searchInput.value.toLowerCase().trim();

  const filtered = menu.filter(item => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;

    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm) ||
      (item.description || "").toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  menuContainer.innerHTML = "";

  if (filtered.length === 0) {
    menuContainer.innerHTML =
      '<div class="no-results">No matching menu items found.</div>';
    return;
  }

  const categories = [...new Set(filtered.map(item => item.category))];

  categories.forEach(category => {
    const section = document.createElement("section");
    section.className = "menu-category";

    const heading = document.createElement("h3");
    heading.className = "category-title";
    heading.textContent = category === "Sides" ? "Sides & Others" : category;

    const grid = document.createElement("div");
    grid.className = "product-grid";

    filtered
      .filter(item => item.category === category)
      .forEach(item => {
        const index = menu.indexOf(item);
        const card = document.createElement("article");
        card.className = "product-card";

        const info = document.createElement("div");

        const name = document.createElement("h4");
        name.textContent = item.name;

        const description = document.createElement("p");
        description.textContent = item.description || "Freshly prepared and delicious.";

        info.append(name, description);

        const bottom = document.createElement("div");
        bottom.className = "product-bottom";

        const price = document.createElement("span");
        price.className = "price";
        price.textContent =
          item.price === null ? "Price on Request" : formatPrice(item.price);

        const addButton = document.createElement("button");
        addButton.className = "add-btn";
        addButton.textContent = item.price === null ? "Ask Price +" : "Add +";
        addButton.addEventListener("click", () => addToCart(index));

        bottom.append(price, addButton);
        card.append(info, bottom);
        grid.appendChild(card);
      });

    section.append(heading, grid);
    menuContainer.appendChild(section);
  });
}

function addToCart(index) {
  const product = menu[index];

  if (product.price === null) {
    const message = `Assalam-o-Alaikum! Please tell me the price of ${product.name}.`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
    return;
  }

  const existing = cart.find(item => item.name === product.name);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      name: product.name,
      price: product.price,
      quantity: 1
    });
  }

  renderCart();
}

function changeQuantity(index, change) {
  cart[index].quantity += change;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  renderCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
}

function clearCart() {
  cart = [];
  renderCart();
}

function renderCart() {
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
  }

  cart.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "cart-item";

    const top = document.createElement("div");
    top.className = "cart-item-top";

    const name = document.createElement("h4");
    name.textContent = item.name;

    const price = document.createElement("span");
    price.className = "cart-item-price";
    price.textContent = formatPrice(item.price * item.quantity);

    top.append(name, price);

    const controls = document.createElement("div");
    controls.className = "cart-controls";

    const minus = document.createElement("button");
    minus.className = "qty-btn";
    minus.textContent = "−";
    minus.setAttribute("aria-label", "Decrease quantity");
    minus.addEventListener("click", () => changeQuantity(index, -1));

    const quantity = document.createElement("span");
    quantity.textContent = item.quantity;

    const plus = document.createElement("button");
    plus.className = "qty-btn";
    plus.textContent = "+";
    plus.setAttribute("aria-label", "Increase quantity");
    plus.addEventListener("click", () => changeQuantity(index, 1));

    const remove = document.createElement("button");
    remove.className = "remove-btn";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => removeItem(index));

    controls.append(minus, quantity, plus, remove);
    row.append(top, controls);
    cartItems.appendChild(row);
  });

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  cartCount.textContent = totalQuantity;
  cartTotal.textContent = formatPrice(total);
}

function sendWhatsAppOrder() {
  if (cart.length === 0) {
    alert("Please add some items to your cart first.");
    return;
  }

  let message = "Assalam-o-Alaikum! I want to place an order:\n\n";

  cart.forEach(item => {
    message += `${item.name} x ${item.quantity} = ${formatPrice(item.price * item.quantity)}\n`;
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  message += `\nTotal: ${formatPrice(total)}`;
  message += "\n\nPlease confirm my order. Thank you!";

  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");
}

// Category filter buttons
document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderMenu();
  });
});

// Search
searchInput.addEventListener("input", renderMenu);

// Cart buttons
document.getElementById("orderBtn").addEventListener("click", sendWhatsAppOrder);
document.getElementById("clearCartBtn").addEventListener("click", clearCart);

// Mobile navigation
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("show");
});

document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("show");
  });
});

// Initial display
renderMenu();
renderCart();
