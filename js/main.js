(function () {
  "use strict";

  let products = [];
  const favorites = new Set();
  let currentFilter = "all";

  const productsGrid = document.getElementById("productsGrid");
  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");
  const toast = document.getElementById("toast");
  const filterBtns = document.querySelectorAll(".filter__btn");

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2200);
  }

  function getTagClass(tag) {
    return "product-card__tag--" + tag;
  }

  function createProductCard(product) {
    const isFavorite = favorites.has(product.id);

    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.id = product.id;
    card.dataset.tag = product.tag;

    card.innerHTML =
      '<div class="product-card__image-wrap">' +
        '<img class="product-card__image" src="' + product.image + '" alt="' + product.title + '">' +
        '<span class="product-card__tag ' + getTagClass(product.tag) + '">' + product.tag + '</span>' +
        '<button class="product-card__favorite' + (isFavorite ? " is-active" : "") + '" type="button" aria-label="收藏" aria-pressed="' + isFavorite + '">' +
          (isFavorite ? "&#9829;" : "&#9825;") +
        "</button>" +
      "</div>" +
      '<div class="product-card__body">' +
        '<h3 class="product-card__title">' + product.title + "</h3>" +
        '<p class="product-card__price">' + product.price + "</p>" +
        '<div class="product-card__actions">' +
          '<button class="btn btn--cart" type="button">加入购物车</button>' +
        "</div>" +
      "</div>";

    const favoriteBtn = card.querySelector(".product-card__favorite");
    const cartBtn = card.querySelector(".btn--cart");

    favoriteBtn.addEventListener("click", function () {
      toggleFavorite(product.id, favoriteBtn);
    });

    cartBtn.addEventListener("click", function () {
      cartBtn.classList.add("is-added");
      cartBtn.textContent = "已加入 ✓";
      showToast("「" + product.title + "」已加入购物车");
      setTimeout(function () {
        cartBtn.classList.remove("is-added");
        cartBtn.textContent = "加入购物车";
      }, 1800);
    });

    return card;
  }

  function renderProducts() {
    productsGrid.innerHTML = "";

    products.forEach(function (product) {
      const card = createProductCard(product);
      if (currentFilter !== "all" && product.tag !== currentFilter) {
        card.classList.add("is-hidden");
      }
      productsGrid.appendChild(card);
    });
  }

  function toggleFavorite(id, btn) {
    if (favorites.has(id)) {
      favorites.delete(id);
      btn.classList.remove("is-active");
      btn.innerHTML = "&#9825;";
      btn.setAttribute("aria-pressed", "false");
      showToast("已取消收藏");
    } else {
      favorites.add(id);
      btn.classList.add("is-active");
      btn.innerHTML = "&#9829;";
      btn.setAttribute("aria-pressed", "true");
      showToast("已加入收藏");
    }
  }

  function applyFilter(filter) {
    currentFilter = filter;
    const cards = productsGrid.querySelectorAll(".product-card");

    cards.forEach(function (card) {
      const tag = card.dataset.tag;
      if (filter === "all" || tag === filter) {
        card.classList.remove("is-hidden");
      } else {
        card.classList.add("is-hidden");
      }
    });
  }

  function initFilter() {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) {
          b.classList.remove("filter__btn--active");
        });
        btn.classList.add("filter__btn--active");
        applyFilter(btn.dataset.filter);
      });
    });
  }

  function initMobileMenu() {
    menuBtn.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      menuBtn.setAttribute("aria-label", isOpen ? "关闭菜单" : "打开菜单");
    });

    nav.querySelectorAll(".nav__link").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "打开菜单");
      });
    });

    document.addEventListener("click", function (e) {
      if (!nav.contains(e.target) && !menuBtn.contains(e.target)) {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  function initNavHighlight() {
    const links = document.querySelectorAll(".nav__link");
    links.forEach(function (link) {
      link.addEventListener("click", function () {
        links.forEach(function (l) {
          l.classList.remove("nav__link--active");
        });
        link.classList.add("nav__link--active");
      });
    });
  }

  function loadProducts() {
    fetch("data/products.json")
      .then(function (res) {
        if (!res.ok) throw new Error("Failed to load products");
        return res.json();
      })
      .then(function (data) {
        products = data;
        renderProducts();
      })
      .catch(function () {
        productsGrid.innerHTML =
          '<p style="color:#dc2626;grid-column:1/-1;">商品数据加载失败，请通过本地服务器打开页面。</p>';
      });
  }

  initFilter();
  initMobileMenu();
  initNavHighlight();
  loadProducts();
})();
