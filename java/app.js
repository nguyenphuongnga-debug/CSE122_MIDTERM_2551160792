// Bài thi CSE122: viết JavaScript tại đây.
// 1. KHAI BÁO GIỎ HÀNG
let cart = [];

// 2. LẤY CÁC PHẦN TỬ HTML
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const total = document.getElementById("total");

const buttons = document.querySelectorAll(".add-to-cart");
const clearCart = document.getElementById("clearCart");
const checkoutBtn = document.getElementById("checkoutBtn");


// 3. HÀM HIỂN THỊ GIỎ HÀNG
function renderCart() {

    cartItems.innerHTML = "";

    let tongTien = 0;
    let tongSoLuong = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "Chưa có sản phẩm trong giỏ hàng.";
    }

    cart.forEach(function(product, index) {

        tongTien += product.price * product.quantity;
        tongSoLuong += product.quantity;

        cartItems.innerHTML += `
            <div class="border p-3 mb-2">
                <h5>${product.name}</h5>

                <p>Giá: ${product.price.toLocaleString("vi-VN")}đ</p>

                <p>Số lượng: ${product.quantity}</p>

                <button onclick="changeQuantity(${index}, -1)">
                    -
                </button>

                <button onclick="changeQuantity(${index}, 1)">
                    +
                </button>

                <button onclick="removeProduct(${index})">
                    Xóa
                </button>
            </div>
        `;
    });

    cartCount.innerText = tongSoLuong;

    total.innerText = tongTien.toLocaleString("vi-VN") + "đ";
    