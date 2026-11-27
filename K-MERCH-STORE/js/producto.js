
async function loadProductDetail() {
  const container = document.querySelector("#product-detail");

  if (!container) return;

  try {
    const response = await fetch("data/productos.json");

    if (!response.ok) {
      throw new Error("No se pudieron cargar los productos");
    }

    const products = await response.json();
    const params = new URLSearchParams(window.location.search);
    const productId = Number(params.get("id"));

    const product = products.find(item => item.id === productId);

    if (!product) {
      container.innerHTML = `
        <h2>Producto no encontrado</h2>
        <a href="catalogo.html" class="btn btn-primary">
          Volver al catálogo
        </a>
      `;
      return;
    }

    container.innerHTML = `
      <div class="product-detail-image">
        <img src="${product.image}" alt="${product.name}">
      </div>

      <div class="product-detail-info">
        <span class="product-category">${product.category}</span>
        <h1>${product.name}</h1>
        <p class="product-price">${formatPrice(product.price)}</p>
        <p>${product.description || "Producto especial para fans del K-pop."}</p>
        <p>Artista: ${product.artist}</p>
        <p>Disponibles: ${product.stock}</p>

        <button class="btn btn-primary" id="detail-add-cart">
          Agregar al carrito
        </button>
      </div>
    `;

    document.querySelector("#detail-add-cart").addEventListener("click", () => {
      const cart = getCart();
      const existing = cart.find(item => item.id === product.id);

      if (existing) {
        if (existing.quantity >= product.stock) {
          alert("No hay más unidades disponibles.");
          return;
        }
        existing.quantity++;
      } else {
        cart.push({ id: product.id, quantity: 1 });
      }

      saveCart(cart);
      alert("¡Producto agregado al carrito!");
    });

  } catch (error) {
    console.error(error);
    container.innerHTML = "<p>No se pudo cargar el producto.</p>";
  }
}

document.addEventListener("DOMContentLoaded", loadProductDetail);
