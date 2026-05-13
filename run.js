// ==========================================
// 1. PAGE LOAD & AUTHENTICATION CHECK
// Files: ALL HTML Files (To manage login state)
// ==========================================

// Redirect user to login page but remember their current page
function goToLogin() {
    sessionStorage.setItem('redirectAfterLogin', window.location.href);
    window.location.href = "login.html";
}

// Check if user is logged in when page loads
function checkLoginStatus() {
    const user = localStorage.getItem("loggedInUser");
    const logoutBtn = document.getElementById("logoutBtn");
    const loginBtn = document.getElementById("loginBtn");
    
    if (logoutBtn) {
        // Show logout button only if user is logged in
        if (user) {
            logoutBtn.style.display = "flex";
            if (loginBtn) loginBtn.style.display = "none";
        } else {
            logoutBtn.style.display = "none";
            if (loginBtn) loginBtn.style.display = "flex";
        }
    }
}

window.addEventListener('load', checkLoginStatus);
window.addEventListener('DOMContentLoaded', checkLoginStatus);

// ==========================================
// 2. AUTO HIDE NAVBAR ON SCROLL
// Files: ALL HTML Files
// ==========================================
let lastScrollTop = 0;
let navbarHidden = false;

window.addEventListener('scroll', function() {
    const mainNavbar = document.getElementById('mainNavbar') || document.querySelector('.navbar');
    const toggleBtn = document.getElementById('navbarToggleBtn') || document.querySelector('.navbar-toggle');
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
    
    if (currentScroll > lastScrollTop && currentScroll > 100) {
        // User is scrolling DOWN - hide navbars
        if (mainNavbar) mainNavbar.classList.add('hidden');
        if (toggleBtn) toggleBtn.classList.add('show');
        navbarHidden = true;
    } else {
        // User is scrolling UP - show navbars
        if (mainNavbar) mainNavbar.classList.remove('hidden');
        if (toggleBtn) toggleBtn.classList.remove('show');
        navbarHidden = false;
    }
    
    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
});

// ==========================================
// 3. MOBILE NAVBAR TOGGLE
// Files: ALL HTML Files (Mobile View)
// ==========================================
function toggleNavbar() {
    const mainNavbar = document.getElementById('mainNavbar') || document.querySelector('.navbar');
    const toggleBtn = document.getElementById('navbarToggleBtn') || document.querySelector('.navbar-toggle');
    
    if (mainNavbar) mainNavbar.classList.toggle('hidden');
    
    // Keep toggle button visible when navbars are hidden
    if (navbarHidden) {
        navbarHidden = false;
    } else {
        navbarHidden = true;
    }
}

// ==========================================
// 4. HERO SLIDER LOGIC
// Files: ONLY in index.html
// ==========================================
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function rotateSlider() {
    if(slides.length === 0) return;
    
    // Hide current slide
    slides[currentSlide].classList.remove('active');
    
    // Move to next slide
    currentSlide = (currentSlide + 1) % slides.length;
    
    // Show next slide
    slides[currentSlide].classList.add('active');
}
// Image changes every 3 seconds
setInterval(rotateSlider, 3000);

// ==========================================
// 5. SHOPPING CART LOGIC (Add to cart & Bill)
// Files: ALL HTML Files (Any Buy Now button)
// ==========================================
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let totalBill = parseFloat(localStorage.getItem('totalBill')) || 0;

window.addEventListener('DOMContentLoaded', () => {
    const cartCountElem = document.getElementById('cart-count');
    if (cartCountElem) cartCountElem.innerText = cart.length;
});

function addToCart(productName, price) {
    // Check if user has an account
    const user = localStorage.getItem("loggedInUser");

    // If no account, redirect to account page
    if (!user) {
            alert("Please log in first! An account is required to buy products.");
            goToLogin();
        return;
    }

    // If logged in, add item to cart
    // Add item to cart array
    cart.push({ name: productName, price: price });
    
    // Update total bill
    totalBill += price;
    
    // Save cart data permanently
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('totalBill', totalBill);

    // Update navbar cart count
    document.getElementById('cart-count').innerText = cart.length;
    
    // Ab alert ki jagah direct Bill (Receipt) ka form open ho jayega
    showReceipt();
}

// ==========================================
// 6. SEARCH & FILTER FUNCTIONALITY
// Files: ALL HTML Files (Sub-navbar search input)
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    const searchInputs = document.querySelectorAll('#productSearch');
    const searchBtns = document.querySelectorAll('.search-btn');

    // URL mein se search query check karein (Jab redirect hokar doosre page par aaye)
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');
    if (searchQuery) {
        searchInputs.forEach(input => input.value = searchQuery);
        filterLocal(searchQuery);
    }

    // Naye smart event listeners lagayein
    searchInputs.forEach(input => {
        input.removeAttribute('onkeyup'); // Purana function remove karein
        input.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                navigateSearch(this.value); // Enter press karne par redirect check karein
            } else {
                filterLocal(this.value); // Type karte waqt live filter karein
            }
        });
    });

    // Search button par click event
    searchBtns.forEach(btn => {
        btn.removeAttribute('onclick'); 
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const input = document.getElementById('productSearch');
            if (input) navigateSearch(input.value);
        });
    });
});

// Live filter function (hides/shows cards on same page)
function filterLocal(query) {
    let input = query.toLowerCase().trim();
    let cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        let name = card.getAttribute('data-name').toLowerCase();
        if (name.includes(input)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// Navigates user to the correct category page if product is not on current page
function navigateSearch(query) {
    query = query.toLowerCase().trim();
    if (!query) {
        filterLocal("");
        return;
    }

    filterLocal(query);

    let allCards = document.querySelectorAll('.card');
    let visibleCards = Array.from(allCards).filter(card => card.style.display !== 'none');

    // Agar is page par search kiya gaya product nahi mila, to sahi page par bhej dein
    if (visibleCards.length === 0 || allCards.length === 0) {
        const categoryMap = {
            'shoe': 'shoes.html', 'sneaker': 'shoes.html', 'boot': 'shoes.html', 'sandal': 'shoes.html', 'loafer': 'shoes.html', 'heel': 'shoes.html',
            'fan': 'fan.html',
            'clothe': 'clothe.html', 'shirt': 'clothe.html', 'pant': 'clothe.html', 'jean': 'clothe.html', 'jacket': 'clothe.html', 'sweater': 'clothe.html', 'hoodie': 'clothe.html', 'blazer': 'clothe.html', 'short': 'clothe.html', 'polo': 'clothe.html',
            'fruit': 'fruit.html', 'banana': 'fruit.html', 'orange': 'fruit.html', 'mango': 'fruit.html', 'grape': 'fruit.html', 'pineapple': 'fruit.html', 'watermelon': 'fruit.html', 'strawberr': 'fruit.html', 'papaya': 'fruit.html', 'kiwi': 'fruit.html', 'peach': 'fruit.html', 'cherri': 'fruit.html',
            'vegetable': 'vegetable.html', 'tomato': 'vegetable.html', 'potato': 'vegetable.html', 'onion': 'vegetable.html', 'carrot': 'vegetable.html', 'cabbage': 'vegetable.html', 'broccoli': 'vegetable.html', 'spinach': 'vegetable.html', 'pepper': 'vegetable.html', 'cucumber': 'vegetable.html', 'garlic': 'vegetable.html', 'ginger': 'vegetable.html', 'eggplant': 'vegetable.html',
            'offer': 'offer.html', 'discount': 'offer.html',
            'watch': 'index.html', 'earbud': 'index.html', 'phone': 'index.html', 'protector': 'index.html', 'stand': 'index.html', 'cable': 'index.html', 'power bank': 'index.html', 'speaker': 'index.html', 'tablet': 'index.html', 'laptop': 'index.html', 'webcam': 'index.html', 'tv': 'index.html', 'monitor': 'index.html', 'keyboard': 'index.html', 'mouse': 'index.html',
            'samsung': 'samsung.html', 'galaxy': 'samsung.html', 'mobile': 'samsung.html',
            'sony': 'sony.html', 'playstation': 'sony.html', 'ps5': 'sony.html',
            'canon': 'canon.html', 'camera': 'canon.html', 'lens': 'canon.html', 'eos': 'canon.html'
        };

        for (let key in categoryMap) {
            if (query.includes(key)) {
                let targetPage = categoryMap[key];
                let currentPage = window.location.pathname.split('/').pop();
                if (!currentPage || currentPage === '') currentPage = 'index.html';
                
                if (currentPage !== targetPage) {
                    // Target page par bhej kar link mein parameter set karega taake product filter ho jaye
                    window.location.href = targetPage + "?search=" + encodeURIComponent(query);
                    return;
                }
            }
        }
    }
}

// Fallback empty function to prevent HTML onkeyup errors
function searchProducts() {}

// ==========================================
// 7. RECEIPT (BILL) MODAL LOGIC
// Files: ALL HTML Files (Triggered via Cart icon)
// ==========================================
function showReceipt() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    
    const itemsDiv = document.getElementById('receipt-items');
    const totalDisplay = document.getElementById('total-price');
    
    // Clear old list
    itemsDiv.innerHTML = ""; 
    
    // Create new list
    cart.forEach((item, index) => {
        itemsDiv.innerHTML += `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; padding: 10px; background: #f5f5f5; border-radius: 5px;">
                <p style="margin: 0; flex: 1;">${index + 1}. ${item.name} - $${item.price}</p>
                    <button onclick="deleteFromCart(${index})" class="delete-btn"><i class="fas fa-trash-alt"></i> Delete</button>
            </div>
        `;
    });

    // Display total amount
    totalDisplay.innerText = totalBill;
    
    // Display modal
    document.getElementById('receiptModal').style.display = "block";
}

// Deletes a single item from the cart array
function deleteFromCart(index) {
    // Subtract item price from total bill
    totalBill -= cart[index].price;
    
    // Remove item from cart array
    cart.splice(index, 1);
    
    // Save updated cart data
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('totalBill', totalBill);

    // Update cart count
    document.getElementById('cart-count').innerText = cart.length;
    
    // If cart is empty, close modal
    if (cart.length === 0) {
        alert("Item deleted! Your cart is now empty.");
        closeModal();
        return;
    }
    
    // Refresh receipt
    showReceipt();
}

// Closes the receipt modal
function closeModal() {
    document.getElementById('receiptModal').style.display = "none";
}

// ==========================================
// 8. DELIVERY MODAL LOGIC
// Files: ALL HTML Files (Triggered from Receipt or Delivery Button)
// ==========================================
function openDeliveryForm() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    closeModal(); // Close the receipt modal
    const deliveryModal = document.getElementById('deliveryModal');
    if (deliveryModal) deliveryModal.style.display = "block";
}

function closeDeliveryForm() {
    const deliveryModal = document.getElementById('deliveryModal');
    if (deliveryModal) deliveryModal.style.display = "none";
}

function submitDelivery() {
    const name = document.getElementById('delName').value;
    const phone = document.getElementById('delPhone').value;

    const city = document.getElementById('delCity').value;
    const area = document.getElementById('delArea').value;
    const house = document.getElementById('delHouse').value;

    if (!name || !phone || !city || !area || !house) {
        alert("Please fill in all the delivery details!");
        return;
    }

    const fullAddress = `${house}, ${area}, ${city}`;
    alert(`Thank you ${name}!\nYour order of $${totalBill} has been placed successfully.\nIt will be delivered to: ${fullAddress}`);
    
    // Clear cart
    cart = [];
    totalBill = 0;
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('totalBill', totalBill);
    
    // Update UI
    const cartCountElem = document.getElementById('cart-count');
    if (cartCountElem) cartCountElem.innerText = 0;
    
    // Clear inputs
    document.getElementById('delName').value = "";
    document.getElementById('delPhone').value = "";
    document.getElementById('delCity').value = "";
    document.getElementById('delArea').value = "";
    document.getElementById('delHouse').value = "";

    closeDeliveryForm();
}

// ==========================================
// 9. LOGOUT LOGIC
// Files: ALL HTML Files (Logout button in Nav)
// ==========================================
function logout() {
    // Remove user from local storage
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("cart");
    localStorage.removeItem("totalBill");
    alert("Logged out successfully!");
    
    // Update button displays
    const loginBtn = document.getElementById("loginBtn");
    const logoutBtn = document.getElementById("logoutBtn");
    
    if (loginBtn && logoutBtn) {
        loginBtn.style.display = "flex";
        logoutBtn.style.display = "none";
    }
    
    location.reload(); // Refresh page
}

// ==========================================
// 10. SHOES SECTION SCROLL ANIMATION
// Files: ONLY in index.html
// ==========================================
window.addEventListener('scroll', function() {
    const shoesSection = document.getElementById('shoesSection');
    if (shoesSection) {
        const sectionPosition = shoesSection.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (sectionPosition < screenPosition) {
            shoesSection.classList.add('visible');
        }
    }
});

// ==========================================
// 11. IMAGE FALLBACK ERROR HANDLING
// Files: ALL HTML Files (If product image breaks)
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    // Add fade-in animation when page loads
    document.body.classList.add('page-loaded');
});

// ==========================================
// 12. CLOTHING SIZE SELECTION LOGIC
// Files: ONLY in clothe.html
// ==========================================
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('size-btn')) {
        const selector = e.target.closest('.size-selector');
        // Remove 'selected' class from all buttons in the same card
        selector.querySelectorAll('.size-btn').forEach(btn => btn.classList.remove('selected'));
        // Add 'selected' class to the clicked button
        e.target.classList.add('selected');
    }
});

function addClothingToCart(btnElement, productName, price) {
    const card = btnElement.closest('.card');
    const selectedSize = card.querySelector('.size-btn.selected');
    
    if (!selectedSize) {
        alert("Please select a size before buying!");
        return;
    }
    
    const finalProductName = `${productName} (Size: ${selectedSize.innerText})`;
    addToCart(finalProductName, price);
}

// ==========================================
// 13. PRODUCT DETAIL VIEW LOGIC
// Files: Triggered from ALL pages, displays in product.html
// ==========================================
document.addEventListener('click', function(e) {
    const card = e.target.closest('.card');
    
    // Agar buy button ya size button par click kiya hai, toh detail page par nahi jana
    if (e.target.closest('.buy-btn') || e.target.closest('.size-btn') || e.target.closest('.size-selector')) {
        return; 
    }

    if (card) {
        const name = card.getAttribute('data-name');
        const price = card.getAttribute('data-price');
        const imgElem = card.querySelector('img');
        const img = imgElem ? imgElem.src : '';
        const pElem = card.querySelector('p');
        const desc = pElem ? pElem.innerText : 'Premium quality product.';
        
        const oldPriceElem = card.querySelector('.old-price');
        const oldPrice = oldPriceElem ? oldPriceElem.innerText : '';

        // 1. Kapron (Clothes) ke liye sizes check karein
        const sizeSelector = card.querySelector('.size-selector');
        let sizes = [];
        if (sizeSelector) {
            const sizeBtns = sizeSelector.querySelectorAll('.size-btn');
            sizeBtns.forEach(btn => sizes.push(btn.innerText));
        }

        // 2. Fruits aur Vegetables ke liye Unit check karein
        let unit = 'Quantity';
        if (desc.toLowerCase().includes('(per kg)')) {
            unit = 'KG';
        } else if (desc.toLowerCase().includes('(per bunch)')) {
            unit = 'Bunch';
        }

        const productData = { name, price, img, desc, oldPrice, sizes, unit };
        sessionStorage.setItem('selectedProduct', JSON.stringify(productData));
        window.location.href = 'product.html';
    }
});

// Product Detail page populate karna (Page load hone par data lagana)
window.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('product.html')) {
        const productData = JSON.parse(sessionStorage.getItem('selectedProduct'));
        if (!productData) {
            window.location.href = 'index.html'; // Wapis bhej dein agar ghalti se page khola gaya hai
            return;
        }

        const container = document.getElementById('productDetail');
        if (container) {
            const priceHtml = productData.oldPrice 
                ? `<span style="text-decoration:line-through; color:#999; font-size:20px; margin-right:15px;">${productData.oldPrice}</span>$${productData.price}`
                : `$${productData.price}`;

            // Agar Sizes mojood hain toh Size Selector ka HTML banayein
            let sizesHtml = '';
            if (productData.sizes && productData.sizes.length > 0) {
                let sizeBtns = productData.sizes.map(size => `<button class="size-btn">${size}</button>`).join('');
                sizesHtml = `
                    <div class="pd-sizes" style="margin-bottom: 20px; display: flex; align-items: center; gap: 15px;">
                        <label style="font-size: 16px; font-weight: bold; color: #333;">Size: </label>
                        <div class="size-selector" id="pdSizeSelector" style="margin: 0;">
                            ${sizeBtns}
                        </div>
                    </div>
                `;
            }

            // Quantity ka text update karein (KG, Bunches, ya numbers)
            let unitLabel = 'Quantity';
            if (productData.unit === 'KG') {
                unitLabel = 'Quantity (in KG)';
            } else if (productData.unit === 'Bunch') {
                unitLabel = 'Quantity (in Bunches)';
            }

            container.innerHTML = `
                <div class="pd-left">
                    <img src="${productData.img}" alt="${productData.name}">
                </div>
                <div class="pd-right">
                    <h2>${productData.name}</h2>
                    <p class="pd-desc">${productData.desc} Discover premium features and best quality assurance with Z-MART's verified products.</p>
                    <div class="pd-rating">
                        <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star-half-alt"></i>
                        <span>(4.8/5 - 150 Reviews)</span>
                    </div>
                    <h3 class="pd-price" id="pdPriceContainer">${priceHtml}</h3>
                    <p class="pd-delivery"><i class="fas fa-truck" style="margin-right:8px;"></i> Delivery Charges: <strong>$5.00</strong> (Free delivery for orders over $50)</p>
                    
                    ${sizesHtml}

                    <div class="pd-quantity">
                        <label>${unitLabel}: </label>
                        <input type="number" id="pdQuantity" value="1" min="1" max="10" onchange="updateProductDetailPrice()" oninput="updateProductDetailPrice()">
                    </div>
                    
                    <div style="display: flex; gap: 15px; flex-wrap: wrap;">
                        <button class="pd-buy-btn" onclick="addDetailToCart('${productData.name}', ${productData.price}, false)">
                            <i class="fas fa-shopping-cart"></i> Add to Cart
                        </button>
                        <button class="pd-delivery-btn" onclick="addDetailToCart('${productData.name}', ${productData.price}, true)">
                            <i class="fas fa-truck"></i> Delivery
                        </button>
                    </div>
                </div>
            `;
        }
    }
});

// Quantity change hone par price update karne ka function
function updateProductDetailPrice() {
    const qtyInput = document.getElementById('pdQuantity');
    if (!qtyInput) return;
    let qty = parseInt(qtyInput.value) || 1;
    if (qty < 1) { qty = 1; qtyInput.value = 1; }
    
    const productData = JSON.parse(sessionStorage.getItem('selectedProduct'));
    if (!productData) return;

    const basePrice = parseFloat(productData.price);
    const total = basePrice * qty;
    
    let priceHtml = `$${total}`;

    if (productData.oldPrice) {
        const oldPriceNum = parseFloat(productData.oldPrice.replace(/[^0-9.]/g, ''));
        if (!isNaN(oldPriceNum)) {
            const oldTotal = oldPriceNum * qty;
            priceHtml = `<span style="text-decoration:line-through; color:#999; font-size:20px; margin-right:15px;">$${oldTotal}</span>$${total}`;
        } else {
            priceHtml = `<span style="text-decoration:line-through; color:#999; font-size:20px; margin-right:15px;">${productData.oldPrice}</span>$${total}`;
        }
    }

    const priceContainer = document.getElementById('pdPriceContainer');
    if (priceContainer) {
        priceContainer.innerHTML = priceHtml;
    }
}

// Quantity ke sath cart mein add karne ka function
function addDetailToCart(name, price, directDelivery = false) {
    const user = localStorage.getItem("loggedInUser");
    if (!user) {
        alert("Please log in first! An account is required to buy products.");
        goToLogin();
        return;
    }
    
    let finalName = name;
    
    // Agar product ke andar size ka option hai, toh ensure karein ke select kiya gaya ho
    const sizeSelector = document.getElementById('pdSizeSelector');
    if (sizeSelector) {
        const selectedSizeBtn = sizeSelector.querySelector('.size-btn.selected');
        if (!selectedSizeBtn) {
            alert("Please select a size before adding to cart!");
            return;
        }
        finalName = `${name} (Size: ${selectedSizeBtn.innerText})`;
    }

    const qty = parseInt(document.getElementById('pdQuantity').value) || 1;
    
    for(let i=0; i<qty; i++) {
        cart.push({ name: finalName, price: parseFloat(price) });
        totalBill += parseFloat(price);
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('totalBill', totalBill);
    
    const cartCountElem = document.getElementById('cart-count');
    if (cartCountElem) cartCountElem.innerText = cart.length;
    
    // Agar user ne Delivery dabaya hai toh seedha delivery form, warna receipt khulegi
    if (directDelivery) {
        openDeliveryForm();
    } else {
        showReceipt();
    }
}