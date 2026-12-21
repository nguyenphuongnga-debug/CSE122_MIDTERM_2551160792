
/* =================================
   1. CÀI ĐẶT CHUNG
================================= */

:root {
    --primary-color: #0757d8;
    --primary-hover: #0544ad;
    --dark-bg: #092345;
    --section-bg: #f1f5fc;
    --text-main: #111827;
    --text-muted: #6b7280;
    --border-color: #e5e7eb;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: system-ui, Arial, sans-serif;
    color: var(--text-main);
    background-color: white;
    margin: 0;
}

/* =================================
   2. HEADER
================================= */

.site-header {
    background: white;
    border-bottom: 1px solid var(--border-color);
    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
    padding: 12px 0;
}

.site-logo {
    width: 140px;
    height: 40px;
    object-fit: contain;
}

/* Menu */
.menu {
    display: flex;
    align-items: center;
    gap: 35px;
}

.nav-link-custom {
    color: #374151;
    font-weight: 600;
    text-decoration: none;
}

.nav-link-custom:hover {
    color: var(--primary-color);
}

/* Giỏ hàng */
.cart-btn {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 15px;
    border: 1px solid #9ca3af;
    border-radius: 25px;
    color: var(--text-main);
    text-decoration: none;
    font-weight: 600;
}

.cart-btn:hover {
    color: var(--primary-color);
    border-color: var(--primary-color);
}

/* Số lượng */
.cart-badge {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    min-width: 25px;
    height: 25px;
    padding: 0 6px;
    border-radius: 50%;
    background: var(--primary-color);
    color: white;
    font-size: 13px;
    font-weight: bold;
}

/* =================================
   3. BANNER
================================= */

.hero-banner {
    position: relative;
    min-height: 380px;
    display: flex;
    align-items: center;
    padding: 50px;
    overflow: hidden;
    background: var(--dark-bg);
}

.hero-image {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.hero-banner::before {
    content: "";
    position: absolute;
    inset: 0;
    background: rgba(0,0,0,0.45);
    z-index: 1;
}

.hero-content {
    position: relative;
    z-index: 2;
    max-width: 560px;
    color: white;
}

.hero-content h1 {
    font-size: 40px;
    font-weight: bold;
    margin-bottom: 12px;
}

.hero-content p {
    font-size: 18px;
    margin-bottom: 25px;
}

.btn-khampha {
    display: inline-block;
    background: var(--primary-color);
    color: white;
    padding: 12px 22px;
    border-radius: 10px;
    text-decoration: none;
    font-weight: 600;
}

.btn-khampha:hover {
    background: var(--primary-hover);
    color: white;
}

/* =================================
   4. SẢN PHẨM
================================= */

#catalog {
    padding-top: 40px;
    padding-bottom: 40px;
}

#catalog h2 {
    font-weight: 700;
}

#cards .card {
    border: 1px solid var(--border-color);
    border-radius: 12px;
    overflow: hidden;
    transition: 0.2s;
}

#cards .card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 20px rgba(0,0,0,0.08);
}

#cards .card-img-top {
    height: 210px;
    padding: 15px;
    object-fit: contain;
}

#cards .card-body {
    padding: 20px;
}

#cards h5 {
    font-weight: 700;
}

#cards .line-total {
    color: var(--primary-color);
    font-size: 19px;
    font-weight: bold;
}

/* =================================
   5. GIỎ HÀNG VÀ ĐẶT HÀNG
================================= */

.checkout {
    background: var(--section-bg);
    max-width: 100% !important;
}

.checkout-grid {
    max-width: 1200px;
    margin: auto;
    display: grid;
    grid-template-columns: 1.2fr 0.8fr;
    gap: 25px;
}

.box {
    background: white;
    padding: 25px;
    border: 1px solid var(--border-color);
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.03);
}

.box h2 {
    font-size: 22px;
    font-weight: 700;
    margin-bottom: 20px;
}

/* Bảng giỏ hàng */
.table-wrap {
    width: 100%;
    overflow-x: auto;
}

.table {
    min-width: 550px;
}

.table th {
    font-size: 13px;
    color: var(--text-muted);
}

/* Dòng tổng tiền và nút xóa */
.cart-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
    margin-top: 20px;
}

.clear {
    background: #f3f4f6;
    color: #555;
    border: 1px solid #d1d5db;
    border-radius: 7px;
    padding: 9px 15px;
    cursor: pointer;
}

.clear:hover {
    background: #e5e7eb;
}

.total {
    font-weight: 700;
    font-size: 17px;
}

#total {
    color: var(--primary-color);
}

/* =================================
   6. FORM ĐẶT HÀNG
================================= */

#order-form {
    width: 100%;
}

#order-form label {
    display: block;
    font-weight: 600;
    margin-bottom: 7px;
    margin-top: 13px;
}

#order-form input {
    width: 100%;
    padding: 11px 12px;
    border: 1px solid #d1d5db;
    border-radius: 7px;
    outline: none;
    font-size: 14px;
    box-sizing: border-box;
}

#order-form input:focus {
    border-color: var(--primary-color);
    box-shadow: 0 0 0 3px rgba(7,87,216,0.1);
}

/* Nút đặt hàng */
#order-form .submit {
    width: 100%;
    margin-top: 22px;
    padding: 12px;
    background: var(--primary-color);
    color: white;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
}

#order-form .submit:hover {
    background: var(--primary-hover);
}

#message {
    margin-top: 12px;
    font-weight: 600;
}

/* =================================
   7. FOOTER
================================= */

.site-footer {
    width: 100%;
    background: var(--primary-color);
    color: white;
    padding: 35px 0 20px;
}

.footer-column h5 {
    color: white;
    font-size: 18px;
    font-weight: bold;
    margin-bottom: 12px;
}

.footer-column p,
.footer-column a {
    color: white;
    font-size: 14px;
    text-decoration: none;
}

.footer-column ul {
    list-style: none;
    padding: 0;
    margin: 0;
}

.footer-column li {
    margin-bottom: 8px;
}

.footer-column a:hover {
    color: #dbeafe;
    text-decoration: underline;
}

.footer-bottom {
    border-top: 1px solid rgba(255,255,255,0.3);
    text-align: center;
    color: white;
    padding-top: 15px;
    margin-top: 25px;
    font-size: 14px;
}

.footer-bottom p {
    color: white !important;
}

/* =================================
   8. RESPONSIVE
================================= */

@media (max-width: 767px) {

    .site-header .container {
        flex-wrap: wrap;
        gap: 15px;
    }

    .menu {
        order: 3;
        width: 100%;
        justify-content: center;
        gap: 22px;
    }

    .site-logo {
        width: 110px;
    }

    .hero-banner {
        min-height: 280px;
        padding: 25px;
    }

    .hero-content h1 {
        font-size: 28px;
    }

    .hero-content p {
        font-size: 15px;
    }

    .checkout-grid {
        grid-template-columns: 1fr;
    }

    .box {
        padding: 18px;
    }

    .cart-footer {
        flex-wrap: wrap;
    }
}
