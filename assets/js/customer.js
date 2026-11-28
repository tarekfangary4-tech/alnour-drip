const grid = document.getElementById("productGrid");
const search = document.getElementById("searchProduct");
const category = document.getElementById("categoryFilter");
const count = document.getElementById("productCount");

function renderProducts() {
  const q = (search?.value || "").trim().toLowerCase();
  const c = category?.value || "الكل";
  const list = (window.products || []).filter(p =>
    (p.name + " " + p.description + " " + p.category).toLowerCase().includes(q) &&
    (c === "الكل" || p.category === c)
  );
  count.textContent = `عدد المنتجات: ${list.length}`;
  grid.innerHTML = list.length ? list.map(p => `
    <article class="catalog-card">
      <div class="catalog-photo">
        <img src="../assets/images/${p.image}" alt="${p.name}" loading="lazy"
             onerror="this.src='../assets/icon.svg'">
      </div>
      <div class="catalog-info">
        <span class="catalog-category">${p.category}</span>
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <a class="catalog-order" target="_blank"
           href="https://wa.me/201011472709?text=${encodeURIComponent("السلام عليكم، أريد الاستفسار عن " + p.name)}">
           استفسر عن المنتج عبر واتساب
        </a>
      </div>
    </article>`).join("") : `<p class="empty-products">لا توجد منتجات مطابقة للبحث.</p>`;
}

search?.addEventListener("input", renderProducts);
category?.addEventListener("change", renderProducts);
renderProducts();