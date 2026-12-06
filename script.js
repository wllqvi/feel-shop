// ==== Каталог — Drop 01 (8 позиций) ====
const products = [
    { id: 1, name: 'Jeans',      price: 5900, img: 'images/jeans.jpg' },
    { id: 2, name: 'Shirt',      price: 4300, img: 'images/shirt.jpg' },
    { id: 3, name: 'Top',        price: 2900, img: 'images/top.jpg' },
    { id: 4, name: 'T-Shirt',    price: 2400, img: 'images/t-shirt.jpg' },
    { id: 5, name: 'Skirt',      price: 3600, img: 'images/skirt.jpg' },
    { id: 6, name: 'Dress',      price: 6800, img: 'images/dress.jpg' },
    { id: 7, name: 'Hoodie',     price: 5200, img: 'images/hoodie.jpg' },
    { id: 8, name: 'Sweatpants', price: 4900, img: 'images/sweatpants.jpg' }
];

let cart = [];

// ==== Рендер товаров ====
const productGrid = document.getElementById('productGrid');
products.forEach(p => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-card__image">
            <img src="${p.img}" alt="${p.name}">
        </div>
        <div class="product-card__info">
            <h3 class="product-card__title">${p.name}</h3>
            <p class="product-card__price">${p.price.toLocaleString('ru-RU')} ₽</p>
            <button class="add-to-cart-btn" data-id="${p.id}">В корзину</button>
        </div>
    `;
    productGrid.appendChild(card);
});

// ==== Элементы корзины ====
const cartBtn        = document.getElementById('cartBtn');
const cartDrawer     = document.getElementById('cartDrawer');
const cartOverlay    = document.getElementById('cartOverlay');
const closeCartBtn   = document.getElementById('closeCartBtn');
const cartBody       = document.getElementById('cartBody');
const cartFooter     = document.getElementById('cartFooter');
const cartTotal      = document.getElementById('cartTotal');
const cartCount      = document.getElementById('cartCount');

function openCart() {
    cartDrawer.classList.add('active');
    cartOverlay.classList.add('active');
}
function closeCart() {
    cartDrawer.classList.remove('active');
    cartOverlay.classList.remove('active');
}

cartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// ==== Добавление ====
productGrid.addEventListener('click', e => {
    if (e.target.classList.contains('add-to-cart-btn')) {
        const id = parseInt(e.target.dataset.id);
        addToCart(id);
    }
});

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);
    if (existing) existing.qty += 1;
    else cart.push({ ...product, qty: 1 });
    renderCart();
    openCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    renderCart();
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) removeFromCart(id);
    else renderCart();
}

// ==== Отрисовка корзины ====
function renderCart() {
    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    cartCount.textContent = totalQty;

    cartCount.style.transform = 'scale(1.35)';
    setTimeout(() => { cartCount.style.transform = 'scale(1)'; }, 200);

    if (cart.length === 0) {
        cartBody.innerHTML = '<p class="cart-empty">Пока пусто. Дроп ждёт.</p>';
        cartFooter.style.display = 'none';
        return;
    }

    cartFooter.style.display = 'block';

    cartBody.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img class="cart-item__img" src="${item.img}" alt="${item.name}">
            <div class="cart-item__info">
                <h4 class="cart-item__title">${item.name}</h4>
                <p class="cart-item__price">${item.price.toLocaleString('ru-RU')} ₽</p>
                <div class="cart-item__controls">
                    <button class="qty-btn" data-action="minus" data-id="${item.id}">−</button>
                    <span class="qty-value">${item.qty}</span>
                    <button class="qty-btn" data-action="plus" data-id="${item.id}">+</button>
                    <button class="remove-btn" data-action="remove" data-id="${item.id}">Удалить</button>
                </div>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    cartTotal.textContent = total.toLocaleString('ru-RU') + ' ₽';
}

cartBody.addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const id = parseInt(btn.dataset.id);
    const action = btn.dataset.action;
    if (action === 'plus')        changeQty(id, 1);
    else if (action === 'minus')  changeQty(id, -1);
    else if (action === 'remove') removeFromCart(id);
});

// ==== Оформление заказа ====
const checkoutBtn      = document.getElementById('checkoutBtn');
const checkoutModal    = document.getElementById('checkoutModal');
const checkoutOverlay  = document.getElementById('checkoutOverlay');
const closeCheckoutBtn = document.getElementById('closeCheckoutBtn');
const checkoutForm     = document.getElementById('checkoutForm');
const checkoutSuccess  = document.getElementById('checkoutSuccess');
const finishBtn        = document.getElementById('finishBtn');

checkoutBtn.addEventListener('click', () => {
    closeCart();
    checkoutModal.classList.add('active');
    checkoutOverlay.classList.add('active');
});

function closeCheckout() {
    checkoutModal.classList.remove('active');
    checkoutOverlay.classList.remove('active');
    checkoutSuccess.style.display = 'none';
    checkoutForm.style.display = 'block';
    checkoutForm.reset();
}

closeCheckoutBtn.addEventListener('click', closeCheckout);
checkoutOverlay.addEventListener('click', closeCheckout);

checkoutForm.addEventListener('submit', e => {
    e.preventDefault();
    checkoutForm.style.display = 'none';
    checkoutSuccess.style.display = 'block';
    cart = [];
    renderCart();
});

finishBtn.addEventListener('click', closeCheckout);

// ==== Мобильное меню ====
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const nav = document.querySelector('.nav');
mobileMenuBtn.addEventListener('click', () => nav.classList.toggle('active'));

// ==== Плавный скролл ====
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            const headerHeight = document.querySelector('.header').offsetHeight;
            const top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            window.scrollTo({ top, behavior: 'smooth' });
            nav.classList.remove('active');
        }
    });
});