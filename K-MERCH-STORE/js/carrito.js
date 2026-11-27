
async function loadCartPage() {
  const container = document.querySelector("#cart-products");

  if (!container) return;

  try {
    const response = await fetch("data/productos.json");

    if (!response.ok) {
      throw new Error("No se pudieron cargar los productos");
    }

    const products = await response.json();

    renderCart(products);
  } catch (error) {
    console.error(error);
    container.innerHTML = "<p>No se pudo cargar el carrito.</p>";
  }
}

function renderCart(products) {
  const container = document.querySelector("#cart-products");
  const totalElement = document.querySelector("#cart-total");

  if (!container || !totalElement) return;

  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <h2>Tu carrito está vacío 💜</h2>
        <p>¡Explora nuestro catálogo y encuentra tus favoritos!</p>
        <a href="catalogo.html" class="btn btn-primary">
          Ir al catálogo
        </a>
      </div>
    `;

    totalElement.textContent = formatPrice(0);
    return;
  }

  let total = 0;

  container.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);

    if (!product) return "";

    const subtotal = product.price * item.quantity;
    total += subtotal;

    return `
      <article class="cart-item">
        <img src="${product.image}" alt="${product.name}">

        <div class="cart-item-info">
          <h3>${product.name}</h3>
          <p>${formatPrice(product.price)}</p>

          <div class="cart-quantity">
            <button data-action="minus" data-id="${product.id}">−</button>
            <span>${item.quantity}</span>
            <button data-action="plus" data-id="${product.id}">+</button>
          </div>
        </div>

        <div class="cart-item-total">
          <strong>${formatPrice(subtotal)}</strong>
          <button class="remove-item" data-id="${product.id}">
            Eliminar
          </button>
        </div>
      </article>
    `;
  }).join("");

  totalElement.textContent = formatPrice(total);

  container.querySelectorAll("[data-action]").forEach(button => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.id);
      const action = button.dataset.action;
      const cart = getCart();
      const item = cart.find(p => p.id === id);

      if (!item) return;

      const product = products.find(p => p.id === id);

      if (action === "plus") {
        if (item.quantity < product.stock) {
          item.quantity++;
        } else {
          alert("No hay más unidades disponibles.");
        }
      }

      if (action === "minus") {
        item.quantity--;

        if (item.quantity <= 0) {
          const index = cart.findIndex(p => p.id === id);
          cart.splice(index, 1);
        }
      }

      saveCart(cart);
      renderCart(products);
    });
  });

  container.querySelectorAll(".remove-item").forEach(button => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.id);
      const cart = getCart().filter(item => item.id !== id);

      saveCart(cart);
      renderCart(products);
    });
  });
}

document.addEventListener("DOMContentLoaded", loadCartPage);
