/* js/script.js */

const products = [
    { 
        id: 1, 
        name: "Șampon Nutritiv Argan", 
        category: "Îngrijire", 
        price: 89, 
        img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop",
        desc: "O formulă bogată care hidratează intens și redă strălucirea naturală a părului uscat. Extractul de ulei de argan presat la rece asigură o nutriție profundă."
    },
    { 
        id: 2, 
        name: "Ser Reparator Nocturn", 
        category: "Tratamente", 
        price: 125, 
        img: "https://images.unsplash.com/photo-1611080541599-8c6dbde6ed28?q=80&w=800&auto=format&fit=crop",
        desc: "Tratament avansat care acționează în timpul somnului pentru a reconstrui fibra capilară afectată de coafatul excesiv."
    },
    { 
        id: 3, 
        name: "Mască Purificatoare", 
        category: "Măști", 
        price: 95, 
        img: "https://images.unsplash.com/photo-1590156546946-ce55a12a6a5d?q=80&w=800&auto=format&fit=crop",
        desc: "Curăță scalpul în profunzime și echilibrează producția de sebum. Ideală pentru persoanele cu scalp sensibil sau iritat."
    },
    { 
        id: 4, 
        name: "Șampon Volum Radical", 
        category: "Styling", 
        price: 79, 
        img: "https://images.unsplash.com/photo-1631730359585-38a4935ccbb2?q=80&w=800&auto=format&fit=crop",
        desc: "Oferă textură și susținere părului fin, fără a-l îngreuna. Conține proteine de mătase și minerale esențiale."
    },
    { 
        id: 5, 
        name: "Ulei Prețios Iluminator", 
        category: "Tratamente", 
        price: 140, 
        img: "https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=800&auto=format&fit=crop",
        desc: "Un amestec de uleiuri rare pentru un finisaj mătăsos și protecție termică superioară împotriva agresiunilor externe."
    },
    { 
        id: 6, 
        name: "Mască Keratină", 
        category: "Măști", 
        price: 110, 
        img: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?q=80&w=800&auto=format&fit=crop",
        desc: "Întărește structura firului de păr din interior, ideal pentru părul degradat chimic sau expus constant la căldură."
    },
    { 
        id: 7, 
        name: "Șampon Color Protect", 
        category: "Îngrijire", 
        price: 85, 
        img: "https://images.unsplash.com/photo-1610427320490-251f22495d03?q=80&w=800&auto=format&fit=crop",
        desc: "Prelungește intensitatea culorii și oferă protecție UV avansată împotriva decolorării premature cauzate de soare."
    },
    { 
        id: 8, 
        name: "Serum Energizant Scalp", 
        category: "Tratamente", 
        price: 115, 
        img: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?q=80&w=800&auto=format&fit=crop",
        desc: "Stimulează microcirculația pentru un păr mai dens și mai rezistent. Formula revigorează rădăcinile de la prima aplicare."
    }
];

let cart = JSON.parse(localStorage.getItem('lumiere_cart')) || [];

// Utility: Update all cart UI elements
function updateCartUI() {
    const counts = document.querySelectorAll('.cart-count');
    const container = document.getElementById('cart-items');
    const totalElement = document.getElementById('cart-total');
    const checkoutTotal = document.getElementById('checkout-total');
    
    const totalQty = cart.reduce((acc, x) => acc + x.qty, 0);
    const sum = cart.reduce((acc, x) => acc + (x.price * x.qty), 0);

    counts.forEach(c => c.innerText = totalQty);
    
    if (container) {
        if (cart.length === 0) {
            container.innerHTML = '<p style="text-align:center; padding: 2rem; color: #888; font-size: 0.8rem;">Coșul este gol.</p>';
        } else {
            container.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.img}" alt="${item.name}">
                    <div>
                        <p style="font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">${item.name}</p>
                        <p style="font-size: 0.7rem; color: #888; margin-top: 0.25rem;">${item.qty} x ${item.price} RON</p>
                    </div>
                    <span style="cursor: pointer; font-size: 1.2rem;" onclick="removeFromCart(${item.id})">&times;</span>
                </div>
            `).join('');
        }
    }

    if (totalElement) totalElement.innerText = `${sum.toFixed(2)} RON`;
    if (checkoutTotal) checkoutTotal.innerText = `${sum.toFixed(2)} RON`;
    
    localStorage.setItem('lumiere_cart', JSON.stringify(cart));
}

function addToCart(id) {
    const p = products.find(x => x.id === id);
    const existing = cart.find(x => x.id === id);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({...p, qty: 1});
    }
    updateCartUI();
    toggleCart(true);
}

function removeFromCart(id) {
    cart = cart.filter(x => x.id !== id);
    updateCartUI();
}

function toggleCart(show) {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('overlay');
    if (drawer && overlay) {
        if (show) toggleMenu(false); // Close menu if opening cart
        drawer.classList.toggle('active', show);
        overlay.classList.toggle('active', show);
    }
}

function toggleMenu(show) {
    const drawer = document.getElementById('nav-drawer');
    const overlay = document.getElementById('overlay');
    if (drawer && overlay) {
        if (show) toggleCart(false); // Close cart if opening menu
        drawer.classList.toggle('active', show);
        overlay.classList.toggle('active', show);
    }
}

// Page Specific: Magazin
function initMagazin() {
    const grid = document.getElementById('shop-grid');
    if (!grid) return;
    grid.innerHTML = products.map(p => `
        <div class="product-item">
            <a href="produs.html?id=${p.id}" class="product-img-wrapper">
                <img src="${p.img}" alt="${p.name}">
            </a>
            <div class="product-meta">
                <span class="product-category">${p.category}</span>
                <a href="produs.html?id=${p.id}" style="text-decoration:none; color:inherit;"><h3 class="product-name">${p.name}</h3></a>
                <p class="product-price">${p.price} RON</p>
                <button class="btn btn-outline" style="padding: 0.8rem 1.5rem; margin-top: 1rem; width: 100%;" onclick="addToCart(${p.id})">Adaugă în coș</button>
            </div>
        </div>
    `).join('');
}

// Page Specific: Produs Detail
function initProdus() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = parseInt(urlParams.get('id'));
    const p = products.find(x => x.id === id);
    const container = document.getElementById('product-detail-container');
    
    if (!p || !container) return;

    container.innerHTML = `
        <div class="detail-view">
            <div class="detail-gallery">
                <img src="${p.img}" alt="${p.name}">
            </div>
            <div class="detail-content">
                <span class="product-category">${p.category}</span>
                <h1>${p.name}</h1>
                <p class="detail-price">${p.price} RON</p>
                <p class="detail-desc">${p.desc}</p>
                
                <div class="input-group">
                    <label>Cantitate</label>
                    <input type="number" id="detail-qty" value="1" min="1" style="width: 80px; padding: 1rem 0;">
                </div>

                <button class="btn" style="width: 100%; margin-top: 2rem;" onclick="addToCart(${p.id})">Adaugă în coș</button>
            </div>
        </div>
    `;
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    updateCartUI();
    initMagazin();
    initProdus();

    // Global listeners
    const checkoutTrigger = document.getElementById('checkout-trigger');
    if (checkoutTrigger) {
        checkoutTrigger.onclick = () => {
            if (cart.length === 0) return alert('Coșul este gol');
            window.location.href = 'checkout.html';
        };
    }

    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.onsubmit = (e) => {
            e.preventDefault();
            alert('Comandă plasată cu succes! Mulțumim că ați ales Lumière.');
            cart = [];
            localStorage.removeItem('lumiere_cart');
            window.location.href = 'index.html';
        };
    }
});
