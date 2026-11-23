const grid = document.getElementById("productGrid");

if (grid && window.products) {
  grid.innerHTML = window.products.slice(0, 8).map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="assets/images/${product.image}" alt="${product.name}"
             loading="lazy" style="width:100%;height:100%;object-fit:contain;padding:8px">
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <a href="https://wa.me/201011472709?text=${encodeURIComponent("السلام عليكم، أريد الاستفسار عن " + product.name)}">
          استفسر عن المنتج
        </a>
      </div>
    </article>
  `).join("");
}

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}
