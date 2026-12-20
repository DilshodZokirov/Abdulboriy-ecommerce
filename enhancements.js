/* Next Shop AI: saralash, sevimlilar va savatcha (frontend/localStorage). */
(() => {
  "use strict";
  const grid = document.getElementById("productsGrid");
  if (!grid) return;
  const sortSelect = document.getElementById("productSort");
  const favoritesToggle = document.getElementById("favoritesToggle");
  const cartToggle = document.getElementById("cartToggle");
  const cartPanel = document.getElementById("cartPanel");
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");
  const status = document.getElementById("shopStatus");
  const money = n => new Intl.NumberFormat("uz-UZ").format(n) + " so‘m";
  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  };
  let favorites = new Set(read("nextshop_favorites", []));
  let cart = read("nextshop_cart", []);
  let onlyFavorites = false;
  let currentSort = "default";
  const save = () => {
    try {
      localStorage.setItem("nextshop_favorites", JSON.stringify([...favorites]));
      localStorage.setItem("nextshop_cart", JSON.stringify(cart));
    } catch (_) {}
  };
  const cardKey = card => (card.querySelector("h3")?.textContent || "").trim();
  const cardPrice = card => {
    const text = card.querySelector(".product-info p")?.textContent || "";
    const digits = text.replace(/[^0-9]/g, "");
    return Number(digits) || 0;
  };
  function updateCart() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = count;
    cartItems.replaceChildren();
    if (!cart.length) {
      const empty = document.createElement("p");
      empty.className = "cart-empty";
      empty.textContent = "Savatcha hozircha bo‘sh.";
      cartItems.append(empty);
    }
    cart.forEach(item => {
      const row = document.createElement("div");
      row.className = "cart-item";
      const label = document.createElement("span");
      label.textContent = item.name + " × " + item.qty;
      const price = document.createElement("strong");
      price.textContent = money(item.price * item.qty);
      const remove = document.createElement("button");
      remove.type = "button"; remove.textContent = "−"; remove.setAttribute("aria-label", item.name + " sonini kamaytirish");
      remove.addEventListener("click", () => {
        item.qty -= 1; if (item.qty <= 0) cart = cart.filter(x => x.name !== item.name);
        save(); updateCart();
      });
      row.append(label, price, remove); cartItems.append(row);
    });
    cartTotal.textContent = money(cart.reduce((sum, item) => sum + item.price * item.qty, 0));
  }
  function enhanceCards() {
    const cards = [...grid.querySelectorAll(".product-card")];
    cards.forEach(card => {
      if (card.dataset.shopEnhanced) return;
      card.dataset.shopEnhanced = "1";
      const name = cardKey(card);
      const price = cardPrice(card);
      const actions = document.createElement("div");
      actions.className = "product-extra-actions";
      const fav = document.createElement("button");
      fav.type = "button"; fav.className = "favorite-button";
      const syncFav = () => {
        const active = favorites.has(name);
        fav.textContent = active ? "♥ Sevimlilardan" : "♡ Sevimliga";
        fav.classList.toggle("is-favorite", active);
        fav.setAttribute("aria-pressed", String(active));
      };
      fav.addEventListener("click", () => {
        if (favorites.has(name)) favorites.delete(name); else favorites.add(name);
        save(); syncFav(); applyView();
      });
      syncFav();
      const add = document.createElement("button");
      add.type = "button"; add.className = "add-cart-button"; add.textContent = "🛒 Savatchaga";
      add.addEventListener("click", () => {
        const item = cart.find(x => x.name === name);
        if (item) item.qty += 1; else cart.push({name, price, qty: 1});
        save(); updateCart();
        status.textContent = name + " savatchaga qo‘shildi.";
      });
      actions.append(fav, add);
      card.querySelector(".product-info")?.append(actions);
    });
    applyView();
  }
  function applyView() {
    const cards = [...grid.querySelectorAll(".product-card")];
    cards.forEach(card => { card.hidden = onlyFavorites && !favorites.has(cardKey(card)); });
    const visible = cards.filter(card => !card.hidden);
    const sorted = [...cards].sort((a,b) => {
      if (currentSort === "price-asc") return cardPrice(a) - cardPrice(b);
      if (currentSort === "price-desc") return cardPrice(b) - cardPrice(a);
      if (currentSort === "name") return cardKey(a).localeCompare(cardKey(b), "uz");
      return 0;
    });
    sorted.forEach((card, index) => {
      if (grid.children[index] !== card) grid.insertBefore(card, grid.children[index] || null);
    });
    if (status && onlyFavorites && visible.length === 0) status.textContent = "Sevimlilar ro‘yxatida mahsulot yo‘q.";
    else if (status && onlyFavorites) status.textContent = "Sevimlilar: " + visible.length + " ta mahsulot.";
    else if (status && status.textContent.startsWith("Sevimlilar:")) status.textContent = "";
  }
  sortSelect?.addEventListener("change", () => { currentSort = sortSelect.value; applyView(); });
  favoritesToggle?.addEventListener("click", () => {
    onlyFavorites = !onlyFavorites;
    favoritesToggle.setAttribute("aria-pressed", String(onlyFavorites));
    favoritesToggle.classList.toggle("is-active", onlyFavorites);
    favoritesToggle.textContent = onlyFavorites ? "♥ Barcha mahsulotlar" : "♡ Sevimlilar";
    applyView();
  });
  cartToggle?.addEventListener("click", () => { cartPanel.hidden = !cartPanel.hidden; });
  document.getElementById("closeCart")?.addEventListener("click", () => { cartPanel.hidden = true; });
  document.getElementById("clearCart")?.addEventListener("click", () => { cart = []; save(); updateCart(); });
  new MutationObserver(() => enhanceCards()).observe(grid, {childList:true});
  updateCart();
  enhanceCards();
})();