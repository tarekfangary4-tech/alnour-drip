const home=document.getElementById('home-products');
if(home){const items=AlNour.get().slice(0,4);home.innerHTML=items.map(p=>`<article class="product-card"><img src="assets/images/${encodeURIComponent(p.image||'151523.jpg')}" alt="${p.name}"><div class="product-info"><span class="product-tag">${AlNour.categoryName(p.category)}</span><h3>${p.name}</h3><p>${p.description||''}</p><b class="ask-price">السعر عند الطلب</b><a class="btn btn-small" href="customer/index.html">اطلب المنتج</a></div></article>`).join('');}
document.getElementById('year').textContent=new Date().getFullYear();
