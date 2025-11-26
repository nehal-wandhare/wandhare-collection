const products = [
  {id:1,title:"Classic Men Shirt",price:1799,img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80"},
  {id:2,title:"Designer Women Kurti",price:1999,img:"https://images.unsplash.com/photo-1520975918318-3ad0a5d8f19f?q=80"},
  {id:3,title:"Premium Leather Handbag",price:5999,img:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80"},
  {id:4,title:"Luxury Denim Jacket",price:3199,img:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80"},
  {id:5,title:"Formal Office Pants",price:2299,img:"https://images.unsplash.com/photo-1495121605193-b116b5b09de5?q=80"},
  {id:6,title:"Casual Premium Tee",price:899,img:"https://images.unsplash.com/photo-1530845641821-3093ec06552c?q=80"},
  {id:7,title:"Summer Dress",price:2799,img:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80"},
  {id:8,title:"Handwoven Saree",price:8999,img:"https://images.unsplash.com/photo-1528701800489-20be9ee3b54b?q=80"},
  {id:9,title:"Kids Wear Combo",price:1199,img:"https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80"},
  {id:10,title:"Designer Silk Scarf",price:499,img:"https://images.unsplash.com/photo-1585386959984-a4155222cd8c?q=80"},
  {id:11,title:"Woolen Shawl",price:1299,img:"https://images.unsplash.com/photo-1576502200916-3808e07386a5?q=80"},
  {id:12,title:"Classic Sneakers",price:3999,img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80"},
  {id:13,title:"Leather Belt",price:699,img:"https://images.unsplash.com/photo-1512499617640-c2f999098c01?q=80"},
  {id:14,title:"Luxury Party Gown",price:7999,img:"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80"},
  {id:15,title:"Formal Shirt",price:1799,img:"https://images.unsplash.com/photo-1593032457867-9f3c6a7a3f76?q=80"},
  {id:16,title:"Smart Chinos",price:1399,img:"https://images.unsplash.com/photo-1543508282-6319a3e2621f?q=80"},
  {id:17,title:"Sport Cap",price:399,img:"https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80"},
  {id:18,title:"Executive Office Bag",price:4599,img:"https://images.unsplash.com/photo-1600185365483-26d7c19d048b?q=80"},
  {id:19,title:"Premium Sunglasses",price:1299,img:"https://images.unsplash.com/photo-1585386959984-a4155222cd8c?q=80"},
  {id:20,title:"Women Luxury Clutch",price:2599,img:"https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80"}
];

function renderProducts(){
  const grid = document.getElementById("productsGrid");
  grid.innerHTML = "";

  products.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}">
      <h4>${p.title}</h4>
      <p class="price">₹ ${p.price}</p>

      <div class="actions">
        <button class="btn btn-primary" onclick="buyNow(${p.id})">Buy Now</button>
        <button class="btn btn-outline">Add</button>
      </div>
    `;

    grid.appendChild(card);
  });
}

function buyNow(id){
  const p = products.find(x=>x.id===id);
  const phone = "7498701151";
  const msg = encodeURIComponent(`Hi, I want to buy *${p.title}*. Price: ₹${p.price}.`);
  window.open(`https://wa.me/${phone}?text=${msg}`,'_blank');
}

document.addEventListener("DOMContentLoaded", renderProducts);
