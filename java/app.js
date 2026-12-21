
// 1. KHAI BÁO GIỎ HÀNG
let cart = [];


// 2. LẤY CÁC PHẦN TỬ HTML
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const total = document.getElementById("total");

const buttons = document.querySelectorAll(".add-to-cart");
const clearCart = document.getElementById("clearCart");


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

                <button onclick="changeQuantity(${index}, -1)">-</button>

                <button onclick="changeQuantity(${index}, 1)">+</button>

                <button onclick="removeProduct(${index})">Xóa</button>

            </div>
        `;
    });

    // Cập nhật số lượng và tổng tiền
    if (cartCount) {
        cartCount.innerText = tongSoLuong;
    }

    total.innerText = tongTien.toLocaleString("vi-VN") + "đ";
}


// 4. THAY ĐỔI SỐ LƯỢNG
function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    renderCart();
}


// 5. XÓA MỘT SẢN PHẨM
function removeProduct(index) {

    cart.splice(index, 1);

    renderCart();
}


// 6. THÊM SẢN PHẨM VÀO GIỎ HÀNG
buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        let product = cart.find(function(item) {
            return item.name === name;
        });

        if (product) {
            product.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        renderCart();
    });
});


// 7. XÓA TOÀN BỘ GIỎ HÀNG
clearCart.addEventListener("click", function() {

    cart = [];

    renderCart();
});


// 8. HIỂN THỊ GIỎ HÀNG BAN ĐẦU
renderCart();
