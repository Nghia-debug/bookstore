// =================== DỮ LIỆU SẢN PHẨM ===================
const products = [
  {
    id: 1,
    name: "Sách Lập Trình Cơ Bản",
    price: 100000,
    image: "assets/sgktoan.jpg"
  },
  {
    id: 2,
    name: "Sách JavaScript Nâng Cao",
    price: 150000,
    image: "assets/jss.jpg"
  },
  {
    id: 3,
    name: "Sách HTML & CSS",
    price: 120000,
    image: "assets/h&c.jpg"
  }
];


function renderProducts() {
  const productList = document.getElementById("product-list");
  if (!productList) return;

  productList.innerHTML = "";

  products.forEach(p => {
    productList.innerHTML += `
      <div class="col-md-4 mb-4">
        <div class="card h-100">
          <img src="${p.image}" class="card-img-top">
          <div class="card-body">
            <h5 class="card-title">${p.name}</h5>
            <p class="card-text">${p.price.toLocaleString()}đ</p>
            <button class="btn btn-primary" onclick="addToCart(${p.id})">
              Thêm vào giỏ
            </button>
          </div>
        </div>
      </div>
    `;
  });
}

// =================== GIỎ HÀNG ===================
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(productId) {
  const cart = getCart();
  const product = products.find(p => p.id === productId);

  const item = cart.find(i => i.id === productId);
  if (item) {
    item.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart(cart);
  alert("Đã thêm vào giỏ hàng!");
}

// =================== HIỂN THỊ GIỎ HÀNG ===================
function renderCart() {
  const cartList = document.getElementById("cartList");
  if (!cartList) return;

  const cart = getCart();
  cartList.innerHTML = "";

  if (cart.length === 0) {
    cartList.innerHTML = "<li class='list-group-item'>Giỏ hàng trống</li>";
    return;
  }

  cart.forEach(item => {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    li.innerHTML = `
      <div>
        <strong>${item.name}</strong><br>
        ${item.price.toLocaleString()}đ x ${item.quantity}
      </div>
      <span class="badge bg-primary rounded-pill">
        ${(item.price * item.quantity).toLocaleString()}đ
      </span>
    `;
    cartList.appendChild(li);
  });
}

// =================== TỰ ĐỘNG CHẠY ===================
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderCart();
});
