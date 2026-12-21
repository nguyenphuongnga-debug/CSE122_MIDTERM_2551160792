
/* =================================
   1. DANH SÁCH SẢN PHẨM
================================= */

const products = {
    laptop: {
        name: "Laptop Pro 14",
        price: 16990000,
        image: "images/item-01.jpg"
    },

    phone: {
        name: "Smartphone Pro",
        price: 21990000,
        image: "images/item-02.jpg"
    },

    headphone: {
        name: "Tai nghe Wireless",
        price: 2990000,
        image: "images/item-03.jpg"
    }
};


/* =================================
   2. KHAI BÁO GIỎ HÀNG
================================= */

let cart = {};


/* =================================
   3. LẤY PHẦN TỬ HTML
================================= */

const count = document.getElementById("count");
const cartBody = document.getElementById("cart-body");
const total = document.getElementById("total");
const clearButton = document.getElementById("clear");
const orderForm = document.getElementById("order-form");
const message = document.getElementById("message");


/* =================================
   4. ĐỊNH DẠNG TIỀN VIỆT NAM
================================= */

function formatMoney(number) {
    return number.toLocaleString("vi-VN") + " đ";
}


/* =================================
   5. HIỂN THỊ GIỎ HÀNG
================================= */

function renderCart() {

    let html = "";
    let tongTien = 0;
    let tongSoLuong = 0;

    for (let id in cart) {

        let product = products[id];
        let quantity = cart[id];

        let thanhTien = product.price * quantity;

        tongTien += thanhTien;
        tongSoLuong += quantity;

        html += `
            <tr>
                <td>
                    <img src="${product.image}"
                         alt="${product.name}"
                         width="50">
                    ${product.name}
                </td>

                <td>${formatMoney(product.price)}</td>

                <td>
                    <button type="button"
                        onclick="changeQuantity('${id}', -1)">-</button>

                    ${quantity}

                    <button type="button"
                        onclick="changeQuantity('${id}', 1)">+</button>
                </td>

                <td>${formatMoney(thanhTien)}</td>

                <td>
                    <button type="button"
                        onclick="removeProduct('${id}')">
                        Xóa
                    </button>
                </td>
            </tr>
        `;
    }

    if (html === "") {
        html = `
            <tr>
                <td colspan="5" class="text-center">
                    Giỏ hàng đang trống
                </td>
            </tr>
        `;
    }

    cartBody.innerHTML = html;

    count.innerText = tongSoLuong;

    total.innerText = formatMoney(tongTien);
}


/* =================================
   6. THÊM SẢN PHẨM VÀO GIỎ
================================= */

document.querySelectorAll(".add-to-cart").forEach(function(button) {

    button.addEventListener("click", function() {

        let id = button.getAttribute("data-id");

        if (products[id]) {

            if (cart[id]) {
                cart[id]++;
            } else {
                cart[id] = 1;
            }

            message.innerText = "";

            renderCart();
        }

    });

});


/* =================================
   7. TĂNG / GIẢM SỐ LƯỢNG
================================= */

function changeQuantity(id, number) {

    cart[id] += number;

    if (cart[id] <= 0) {
        delete cart[id];
    }

    renderCart();
}


/* =================================
   8. XÓA MỘT SẢN PHẨM
================================= */

function removeProduct(id) {

    delete cart[id];

    renderCart();
}


/* =================================
   9. XÓA TOÀN BỘ GIỎ HÀNG
================================= */

clearButton.addEventListener("click", function() {

    cart = {};

    renderCart();

});


/* =================================
   10. XỬ LÝ ĐẶT HÀNG
================================= */

orderForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (Object.keys(cart).length === 0) {

        message.innerText = "Vui lòng thêm sản phẩm vào giỏ hàng!";

        return;
    }

    message.innerText = "Đặt hàng thành công!";

    cart = {};

    orderForm.reset();

    renderCart();

});


/* =================================
   11. HIỂN THỊ GIỎ HÀNG BAN ĐẦU
================================= */

renderCart();
