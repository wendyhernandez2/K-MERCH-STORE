
async function loadProducts() {
  const container = document.querySelector("#featured-products");

  if (!container) return;

  try {
    const response = await fetch("data/productos.json");

    if (!response.ok) {
      throw new Error("No se pudieron cargar los productos");
    }

    const products = await response.json();
    const featured = products.filter(product => product.featured);

    container.innerHTML = featured.map(product => `
      <article class="product-card">
        <a href="producto.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name}">
        </a>

        <div class="product-info">
          <span class="product-category">${product.category}</span>
          <h3>${product.name}</h3>
          <p class="product-price">${formatPrice(product.price)}</p>

          <button class="btn btn-primary add-to-cart"
            data-id="${product.id}">
            Agregar al carrito
          </button>
        </div>
      </article>
    `).join("");

    container.querySelectorAll(".add-to-cart").forEach(button => {
      button.addEventListener("click", () => {
        const id = Number(button.dataset.id);
        const product = products.find(item => item.id === id);

        if (!product) return;

        const cart = getCart();
        const existing = cart.find(item => item.id === id);

        if (existing) {
          existing.quantity++;
        } else {
          cart.push({ id, quantity: 1 });
        }

        saveCart(cart);
        button.textContent = "¡Agregado!";

        setTimeout(() => {
          button.textContent = "Agregar al carrito";
        }, 1200);
      });
    });

  } catch (error) {
    console.error(error);
    container.innerHTML = "<p>No se pudieron cargar los productos.</p>";
  }
}

document.addEventListener("DOMContentLoaded", loadProducts);
