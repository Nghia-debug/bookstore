const products = [
  { id: 1, name: "Sách Lập Trình Cơ Bản", price: 100000, image: "assets/sgktoan.jpg" },
  { id: 2, name: "Sách JavaScript Nâng Cao", price: 150000, image: "assets/jss.jpg" },
  { id: 3, name: "Sách HTML & CSS", price: 120000, image: "assets/h&c.jpg" }
];

// =================== GIỎ HÀNG THEO USER ===================
function getCurrentUser() {
  return JSON.parse(localStorage.getItem("currentUser"));
}

function getCart() {
  const user = getCurrentUser();
  if(!user) return [];
  const allCarts = JSON.parse(localStorage.getItem("carts")) || {};
  return allCarts[user.email] || [];
}

function saveCart(cart) {
  const user = getCurrentUser();
  if(!user) return;
  const allCarts = JSON.parse(localStorage.getItem("carts")) || {};
  allCarts[user.email] = cart;
  localStorage.setItem("carts", JSON.stringify(allCarts));
}

function addToCart(productId) {
  const user = getCurrentUser();
  if(!user) { alert("Vui lòng đăng nhập để thêm giỏ hàng"); return; }

  const cart = getCart();
  const product = products.find(p => p.id === productId);

  const item = cart.find(i => i.id === productId);
  if(item) {
    item.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart(cart);
  alert("Đã thêm vào giỏ hàng!");
}

// =================== RENDER TRANG INDEX===================
function renderProducts() {
  const productList = document.getElementById("product-list");
  if(!productList) return;

  productList.innerHTML = "";
  products.forEach(p => {
    productList.innerHTML += `
      <div class="col-md-4 mb-4">
        <div class="card h-100">
          <img src="${p.image}" class="card-img-top">
          <div class="card-body">
            <h5 class="card-title">${p.name}</h5>
            <p class="card-text">${p.price.toLocaleString()}đ</p>
            <button class="btn btn-primary" onclick="addToCart(${p.id})">Thêm vào giỏ</button>
          </div>
        </div>
      </div>
    `;
  });
}

// =================== RENDER CART ===================
function renderCart() {
  const cartList = document.getElementById("cartList");
  const cartTotalDiv = document.getElementById("cartTotal");
  if(!cartList) return;

  const cart = getCart();
  cartList.innerHTML = "";
  cartTotalDiv.innerHTML = "";

  if(cart.length === 0) {
    cartList.innerHTML = "<li class='list-group-item'>Giỏ hàng trống</li>";
    return;
  }

  let total = 0;
  cart.forEach(item => {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex align-items-center cart-item";
    li.innerHTML = `
      <img src="${item.image}" class="me-3" style="width:80px">
      <div class="flex-grow-1">
        <strong>${item.name}</strong><br>
        ${item.price.toLocaleString()}đ x ${item.quantity}
      </div>
      <span class="badge bg-primary rounded-pill">${(item.price * item.quantity).toLocaleString()}đ</span>
    `;
    cartList.appendChild(li);
    total += item.price * item.quantity;
  });

  cartTotalDiv.innerHTML = "Tổng tiền: " + total.toLocaleString() + "đ";
}

// =================== THANH TOÁN ===================
function checkout() {
  const user = getCurrentUser();
  if(!user) { alert("Vui lòng đăng nhập!"); return; }

  const cart = getCart();
  if(cart.length === 0) { alert("Giỏ hàng trống!"); return; }

  const paymentMethod = document.getElementById("payment").value;
  alert(`Thanh toán thành công bằng: ${paymentMethod.toUpperCase()}`);
  saveCart([]); // xóa giỏ hàng khi tính xong
  renderCart();
}


document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderCart();
});
