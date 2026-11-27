
let allProducts = [];

async function loadCatalog() {
  const container = document.querySelector("#catalog-products");

  if (!container) return;

  try {
    const response = await fetch("data/productos.json");

    if (!response.ok) {
      throw new Error("No se pudieron cargar los productos");
    }

    allProducts = await response.json();

    renderCatalog(allProducts);
    setupFilters();

  } catch (error) {
    console.error(error);
    container.innerHTML = "<p>No se pudo cargar el catálogo.</p>";
  }
}

function renderCatalog(products) {
  const container = document.querySelector("#catalog-products");

  if (!container) return;

  if (products.length === 0) {
    container.innerHTML = "<p>No encontramos productos.</p>";
    return;
  }

  container.innerHTML = products.map(product => `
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
      const product = allProducts.find(item => item.id === id);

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
}

function setupFilters() {
  const searchInput = document.querySelector("#search-input");
  const categoryFilter = document.querySelector("#category-filter");
  const sortFilter = document.querySelector("#sort-filter");

  function applyFilters() {
    let filtered = [...allProducts];

    const search = searchInput?.value.toLowerCase().trim() || "";
    const category = categoryFilter?.value || "";
    const sort = sortFilter?.value || "";

    if (search) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(search) ||
        product.artist.toLowerCase().includes(search)
      );
    }

    if (category) {
      filtered = filtered.filter(product =>
        product.category === category
      );
    }

    if (sort === "low-high") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sort === "high-low") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sort === "name") {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    renderCatalog(filtered);
  }

  searchInput?.addEventListener("input", applyFilters);
  categoryFilter?.addEventListener("change", applyFilters);
  sortFilter?.addEventListener("change", applyFilters);
}

document.addEventListener("DOMContentLoaded", loadCatalog);
