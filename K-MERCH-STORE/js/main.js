
const STORAGE_CART = "kmerch_cart";
const STORAGE_FAVORITES = "kmerch_favorites";
const STORAGE_THEME = "kmerch_theme";

function getCart() {
  return JSON.parse(localStorage.getItem(STORAGE_CART)) || [];
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
  updateCartCount();
}

function getFavorites() {
  return JSON.parse(localStorage.getItem(STORAGE_FAVORITES)) || [];
}

function saveFavorites(favorites) {
  localStorage.setItem(STORAGE_FAVORITES, JSON.stringify(favorites));
}

function updateCartCount() {
  const count = getCart().reduce((total, item) => total + item.quantity, 0);
  document.querySelectorAll("#cart-count").forEach(element => {
    element.textContent = count;
  });
}

function formatPrice(price) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN"
  }).format(price);
}

function toggleFavorite(productId) {
  let favorites = getFavorites();

  if (favorites.includes(productId)) {
    favorites = favorites.filter(id => id !== productId);
  } else {
    favorites.push(productId);
  }

  saveFavorites(favorites);
  return favorites;
}

function setupTheme() {
  const savedTheme = localStorage.getItem(STORAGE_THEME) || "light";
  document.documentElement.dataset.theme = savedTheme;

  const themeButton = document.querySelector("#theme-toggle");

  if (themeButton) {
    themeButton.addEventListener("click", () => {
      const newTheme =
        document.documentElement.dataset.theme === "dark" ? "light" : "dark";

      document.documentElement.dataset.theme = newTheme;
      localStorage.setItem(STORAGE_THEME, newTheme);
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  setupTheme();
});