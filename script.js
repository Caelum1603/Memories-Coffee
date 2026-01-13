// Data produk (100 produk)
const products = {
    coffee: generateCoffeeProducts(35),
    nonCoffee: generateNonCoffeeProducts(30),
    pastries: generatePastryProducts(35)
};

// Data outlet
const outlets = [
    { id: 1, name: "Memories Coffee Ahmad Yani Makassar", address: "Ruko Cendrawasih Makassar, Jl. Cendrawasih, sambung jawa, kec mamajang, Kota Makassar, Sulawesi Selatan", hours: "07:00 - 22:00", phone: " 0817-6562-112" },
    { id: 2, name: "Memories Coffee Mongingsidi", address: "Ruko Mongingsidi Makassar, Jl. Mongingsidi No.40, Maricaya Baru, Kec. Makassar, Kota Makassar , Sulawesi Selatan", hours: "07:00 - 23:00", phone: "0817-0739-110" },
    { id: 3, name: "Memories Coffee Panakukkang Mall", address: "Panakukkang mall, Lantai Dasarm Gedung B, Jl. Boulevard No 1, Masale, Kec Panakukkang", hours: "08:00 - 22:00", phone: "0817-0739-110" },
    { id: 4, name: "Memories Coffee Pettarani", address: "Pettarani Makassar, Jl. A.P.Pettarani No, 04, Mannuruki, Kec tamalate. Kota Makassar", hours: "07:00 - 23:00", phone: "0817-0739-110" },
    { id: 5, name: "Memories Coffee Transtudio Mall", address: "Trans studio mall makassar, LGA No 15 & 15A, Kl Metro tj.bunga, maccini sombala", hours: "08:00 - 00:00", phone: "0817-0739-110" },
    { id: 6, name: "Memories Coffee Bawakaraeng", address: "Ruko Bawakaraaeng Makassar, jl. G.bawakaraeng , maccini, gusung, kota Makassar", hours: "07:00 - 22:00", phone: "0817-6562-108" },
    { id: 7, name: "Memories Coffee Alauddin", address: "Komplek Ruko Clariti, Ruko Alauddin Jl. Sultan Alauddin, Gn. Sari, Kec. Rappocini, Kota Makassar, Sulawesi Selatan 90221", hours: "07:00 - 22:00", phone: "0817-0739-082" },
    { id: 8, name: "Memories Coffee Sultan Hasanuddin", address: "Jl. Sultan Hasanuddin, Baru, Kec. Ujung Pandang, Kota Makassar, Sulawesi Selatan 90112", hours: "08:00 - 22:00", phone: "0819-4421-8578" },
    { id: 9, name: "Memories Coffee Rappocini", address: "Jl. Rappocini Raya No.40, Maricaya Sel., Kec. Mamajang, Kota Makassar, Sulawesi Selatan 90222", hours: "07:00 - 23:00", phone: "0817-0739-110" },
    { id: 10, name: "Memories Coffee Cendrawasih", address: "Jl. Opu Daeng Risadju, Sambung Jawa, Kec. Mamajang, Kota Makassar, Sulawesi Selatan 90126", hours: "08:00 - 22:00", phone: "0817-6562-112" }
];

// Opsi kustomisasi
const sizeOptions = [
    { label: "Small", priceMultiplier: 1, description: "12oz" },
    { label: "Medium", priceMultiplier: 1.3, description: "16oz" },
    { label: "Large", priceMultiplier: 1.6, description: "20oz" }
];

const iceOptions = [
    { label: "No Ice", description: "Tanpa es" },
    { label: "Less Ice", description: "Sedikit es" },
    { label: "Normal Ice", description: "Es normal" },
    { label: "Extra Ice", description: "Banyak es" }
];

const sugarOptions = [
    { label: "0%", description: "Tanpa gula" },
    { label: "25%", description: "Sedikit manis" },
    { label: "50%", description: "Setengah manis" },
    { label: "75%", description: "Manis" },
    { label: "100%", description: "Sangat manis" }
];

// State aplikasi
let cart = [];
let currentProduct = null;
let selectedOutlet = outlets[0];
let currentQuantity = 1;

// DOM Elements
const navLinks = document.querySelectorAll('.nav-links a');
const menuToggle = document.querySelector('.menu-toggle');
const navLinksContainer = document.querySelector('.nav-links');
const pages = document.querySelectorAll('.page');
const cartCount = document.getElementById('cart-count');
const quickCartCount = document.getElementById('quick-cart-count');
const productModal = document.getElementById('product-modal');
const closeModals = document.querySelectorAll('.close-modal');
const addToCartBtn = document.getElementById('add-to-cart-btn');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');
const cartList = document.getElementById('cart-list');
const itemCount = document.getElementById('item-count');
const subtotalElement = document.getElementById('subtotal');
const taxElement = document.getElementById('tax');
const totalElement = document.getElementById('total');
const confirmOrderBtn = document.getElementById('confirm-order-btn');
const clearCartBtn = document.getElementById('clear-cart-btn');
const outletSelect = document.getElementById('outlet-select');
const selectedOutletDisplay = document.getElementById('selected-outlet');
const outletsModal = document.getElementById('outlets-modal');
const outletsList = document.getElementById('outlets-list');
const orderNowBtn = document.getElementById('order-now-btn');
const viewLocationsBtn = document.getElementById('view-locations-btn');
const quickOrderBtn = document.getElementById('quick-order-btn');
const checkoutOutletName = document.getElementById('checkout-outlet-name');
const checkoutOutletAddress = document.getElementById('checkout-outlet-address');
const changeOutletBtn = document.getElementById('change-outlet-btn');
const paymentOptions = document.querySelectorAll('input[name="payment"]');
const paymentInstructions = document.querySelectorAll('.instruction');
const quantityElement = document.getElementById('quantity');
const decreaseQtyBtn = document.getElementById('decrease-qty');
const increaseQtyBtn = document.getElementById('increase-qty');
const totalPriceModal = document.getElementById('total-price-modal');
const orderCode = document.getElementById('order-code');

// Fungsi generate produk
function generateCoffeeProducts(count) {
    const names = [
        "Espresso", "Americano", "Cappuccino", "Latte", "Mocha", "Macchiato",
        "Flat White", "Cold Brew", "Affogato", "Irish Coffee", "Vienna Coffee",
        "Turkish Coffee", "Vietnamese Coffee", "Cortado", "Ristretto", "Lungo",
        "Red Eye", "Black Eye", "Café au Lait", "Breve", "Café Cubano",
        "Café con Leche", "Café Bombón", "Café Touba", "Café de Olla",
        "Hazelnut Coffee", "Caramel Macchiato", "Vanilla Latte", "Coconut Coffee",
        "Salt Coffee", "Butter Coffee", "Ginger Coffee", "Cinnamon Coffee",
        "Orange Coffee", "Mint Coffee"
    ];
    
    const icons = ["fa-mug-hot", "fa-coffee", "fa-mug-saucer", "fa-beer-mug-empty", "fa-whiskey-glass"];
    const descriptions = [
        "Kopi pekat yang dibuat dari biji kopi pilihan yang digiling halus dan diekstraksi menggunakan tekanan tinggi air panas tanpa tambahan bahan lain.",
        "Espresso yang dicampur dengan air panas, menghasilkan rasa kopi yang lebih ringan namun tetap aromatik.",
        "Perpaduan seimbang antara espresso, susu panas, dan busa susu yang lembut.",
        "Minuman kopi berbahan espresso dengan tambahan susu steamed yang lebih banyak dan sedikit busa susu di atasnya.",
        "Kombinasi espresso, susu, dan cokelat yang memberikan rasa kopi dengan sentuhan manis dan creamy.",
        "Espresso yang diberi sedikit busa susu, menonjolkan rasa kopi yang kuat dengan sentuhan lembut susu.",
        "Espresso dengan susu steamed halus tanpa busa tebal, menghasilkan tekstur lembut dan rasa kopi yang dominan.",
        "Kopi yang diseduh menggunakan air dingin selama waktu panjang, menghasilkan rasa lebih halus dan rendah asam.",
        "Perpaduan espresso panas yang disiramkan di atas es krim vanila.",
        "Kopi panas yang dicampur dengan whiskey Irlandia, gula, dan krim kental di atasnya.",
        "Espresso yang disajikan dengan krim kocok di atasnya tanpa susu cair.",
        "Kopi bubuk sangat halus yang dimasak langsung dengan air dan gula (opsional) tanpa disaring..",
        "Kopi robusta yang diseduh menggunakan filter phin, disajikan dengan susu kental manis.",
        "Perpaduan espresso dan susu panas dengan perbandingan seimbang tanpa busa tebal.",
        "Ekstraksi espresso dengan air lebih sedikit, menghasilkan rasa lebih pekat dan intens.",
        "Espresso yang diekstraksi dengan air lebih banyak, menghasilkan rasa lebih ringan dan pahit.",
        "Kombinasi kopi hitam dengan tambahan espresso shot.",
        "Kopi hitam yang diperkaya dengan dua shot espresso untuk rasa ekstra kuat.",
        "Kopi seduh yang dicampur dengan susu panas dalam jumlah seimbang.",
        "Espresso yang dicampur dengan half-and-half (susu + krim) untuk tekstur lebih creamy.",
        "Espresso dengan gula yang dikocok bersama ekstraksi kopi, menghasilkan crema manis.",
        "Espresso yang dicampur dengan susu panas, populer di Spanyol dan Amerika Latin.",
        "Perpaduan espresso dan susu kental manis dengan lapisan warna yang khas.",
        "Kopi khas Afrika yang diseduh dengan biji kopi dan lada Guinea.",
        "Kopi tradisional Meksiko yang dimasak dengan gula aren dan kayu manis.",
    ];
    
    const products = [];
    for (let i = 1; i <= count; i++) {
        products.push({
            id: i,
            name: `${names[(i-1) % names.length]} ${i % 5 === 0 ? "Special" : i % 3 === 0 ? "Premium" : ""}`.trim(),
            price: 18000 + Math.floor(Math.random() * 20) * 1000,
            description: descriptions[Math.floor(Math.random() * descriptions.length)],
            icon: icons[Math.floor(Math.random() * icons.length)],
            rating: (4 + Math.random() * 1).toFixed(1),
            category: "coffee",
            tags: i % 4 === 0 ? ["hot"] : i % 4 === 1 ? ["cold"] : i % 4 === 2 ? ["special"] : ["hot", "special"]
        });
    }
    return products;
}

function generateNonCoffeeProducts(count) {
    const names = [
        "Matcha Latte", "Chocolate Velvet", "Red Velvet Latte", "Thai Tea",
        "Taro Latte", "Strawberry Milk", "Vanilla Milkshake", "Caramel Frappe",
        "Mango Smoothie", "Green Tea Latte", "Hazelnut Hot Chocolate",
        "White Chocolate Mocha", "Berry Blast", "Lychee Tea", "Peach Ice Tea",
        "Lemon Honey Tea", "Ginger Tea", "Chamomile Tea", "Earl Grey Latte",
        "Rose Milk Tea", "Brown Sugar Milk", "Avocado Smoothie", "Pina Colada",
        "Virgin Mojito", "Watermelon Juice", "Orange Juice", "Apple Cider",
        "Hot Chocolate", "Milkshake Coklat", "Smoothie Berry"
    ];
    
    const icons = ["fa-glass-water", "fa-wine-glass", "fa-champagne-glasses", "fa-martini-glass", "fa-beer-mug-empty"];
    const descriptions = [
        "Minuman creamy dari bubuk matcha premium Jepang yang dipadukan dengan susu segar, menghasilkan rasa earthy yang lembut dan menenangkan.",
        "Cokelat kental dengan tekstur halus dan rasa cokelat yang kaya, cocok untuk pecinta minuman manis dan creamy.",
        "Perpaduan rasa red velvet khas dengan susu hangat yang lembut, memberikan sensasi manis elegan dan aroma yang menggoda.",
        "Teh hitam khas Thailand dengan aroma rempah yang kuat, disajikan dengan susu sehingga rasanya manis, creamy, dan segar..",
        "Minuman berbahan taro pilihan dengan rasa manis alami dan tekstur lembut, cocok untuk kamu yang suka rasa unik dan ringan.",
        "Susu segar yang dipadukan dengan sirup stroberi manis dan sedikit asam, menyegarkan dan disukai semua usia.",
        "Milkshake dingin dengan rasa vanila yang lembut, creamy, dan menyegarkan, cocok dinikmati kapan saja.",
        "Dengan topping yang bisa disesuaikan seleraMinuman blended dengan karamel manis, susu, dan es, menghasilkan rasa legit dan tekstur dingin yang menyegarkan.",
        "Smoothie dari buah mangga segar yang manis alami, lembut, dan kaya rasa tropis.",
        "Teh hijau berkualitas tinggi yang dipadukan dengan susu, memberikan rasa ringan, creamy, dan menenangkan.",
        "Perpaduan cokelat putih yang manis dan susu creamy, menghasilkan rasa lembut dan mewah di setiap tegukanPerpaduan cokelat putih yang manis dan susu creamy, menghasilkan rasa lembut dan mewah di setiap tegukan..",
        "Teh ringan dengan aroma dan rasa leci yang manis dan segar, cocok untuk pelepas dahaga.",
        "Teh dingin dengan rasa buah peach yang harum dan manis, memberikan sensasi segar yang menyenangkan.",
        "Perpaduan teh hangat, lemon segar, dan madu alami yang menyegarkan sekaligus menenangkan tenggorokan.",
        "Teh jahe hangat dengan rasa pedas ringan yang menghangatkan tubuh dan memberikan sensasi nyaman.",
        "Teh herbal dari bunga chamomile yang menenangkan, ringan, dan cocok untuk relaksasi.",
        "Teh Earl Grey beraroma bergamot yang dipadukan dengan susu, menghasilkan rasa lembut dan aroma khas.",
        "Teh susu dengan aroma mawar yang lembut dan elegan, memberikan sensasi unik dan menenangkan.",
        "Susu segar dengan sirup gula aren yang manis dan karamel, menghasilkan rasa legit dan creamy.",
        "Smoothie alpukat creamy dengan rasa gurih alami dan tekstur lembut yang mengenyangkan.",
        "Minuman tropis tanpa alkohol dengan perpaduan nanas dan kelapa yang manis dan menyegarkan.",
        "Minuman segar dari lemon, daun mint, dan soda yang memberikan sensasi dingin dan menyegarkan.",
        "Jus semangka segar dengan rasa manis alami dan sangat menyegarkan.",
        "Jus jeruk segar yang kaya vitamin C dengan rasa asam-manis yang alami.",
        "Minuman apel dengan rasa manis alami dan aroma buah yang segar.",
        "Cokelat panas klasik dengan rasa cokelat yang kaya dan tekstur lembut.",
        "Milkshake cokelat dingin yang creamy dan manis, cocok untuk pencinta cokelat sejati.",
        "Smoothie dari campuran berbagai buah beri dengan rasa segar, asam-manis, dan penuh nutrisi.",
    ];
    
    const products = [];
    for (let i = 1; i <= count; i++) {
        products.push({
            id: i + 35,
            name: `${names[(i-1) % names.length]} ${i % 6 === 0 ? "Deluxe" : i % 4 === 0 ? "Special" : ""}`.trim(),
            price: 15000 + Math.floor(Math.random() * 18) * 1000,
            description: descriptions[Math.floor(Math.random() * descriptions.length)],
            icon: icons[Math.floor(Math.random() * icons.length)],
            rating: (4 + Math.random() * 1).toFixed(1),
            category: "nonCoffee",
            tags: i % 4 === 0 ? ["tea"] : i % 4 === 1 ? ["chocolate"] : i % 4 === 2 ? ["smoothie"] : ["tea", "special"]
        });
    }
    return products;
}

function generatePastryProducts(count) {
    const names = [
        "Croissant", "Chocolate Chip Cookies", "Banana Bread", "Almond Danish",
        "Blueberry Muffin", "Cinnamon Roll", "Cheesecake", "Tiramisu",
        "Chocolate Brownie", "Red Velvet Cake", "Carrot Cake", "Lemon Tart",
        "Apple Pie", "Pecan Pie", "Éclair", "Macarons", "Donut", "Bagel",
        "Scone", "Palmier", "Puff Pastry", "Fruit Tart", "Opera Cake",
        "Mille Feuille", "Baklava", "Canelé", "Madeleine", "Financier",
        "Pound Cake", "Shortbread", "Gingerbread", "Stollen", "Panettone",
        "Brioche", "Pretzel", "Cream Puff", "Profiterole", "Strudel",
        "Kouign Amann", "Panna Cotta"
    ];
    
    const icons = ["fa-bread-slice", "fa-cookie", "fa-cake", "fa-pie", "fa-cupcake"];
    const descriptions = [
        "Pastry klasik Prancis dengan lapisan renyah bermentega di luar dan tekstur lembut di dalam.",
        "Cookies renyah di luar dan lembut di dalam dengan potongan cokelat yang melimpah.",
        "Roti pisang lembut dengan aroma pisang matang dan rasa manis alami.",
        "Pastry berlapis dengan isian krim almond yang gurih dan manis.",
        "Muffin lembut dengan isian blueberry yang manis dan sedikit asam.",
        "Roti gulung lembut dengan aroma kayu manis dan lapisan gula manis di atasnya.",
        "Kue keju creamy dengan tekstur lembut dan rasa gurih-manis yang seimbang.",
        "Dessert Italia berlapis dengan kopi, krim mascarpone, dan taburan kakao.",
        "Brownie cokelat pekat dengan tekstur fudgy dan rasa cokelat yang intens.",
        "Kue lembut berwarna merah dengan rasa khas dan lapisan krim keju creamy.",
        "Kue wortel lembut dengan sentuhan rempah ringan dan krim keju di atasnya.",
        "Tart dengan isian lemon segar yang asam-manis dan kulit pastry renyah.",
        "Pai apel klasik dengan isian apel manis dan aroma kayu manis.",
        "Pai manis dengan isian kacang pecan yang legit dan karamel.",
        "Pastry panjang berisi krim lembut dengan lapisan cokelat di bagian atas.",
        "Kue kecil khas Prancis dengan tekstur renyah di luar dan lembut di dalam.",
        "Donat lembut dengan berbagai pilihan topping manis.",
        "Roti berbentuk cincin dengan tekstur kenyal dan rasa gurih.",
        "Pastry ringan dengan tekstur rapuh dan rasa mentega yang lembut.",
        "Pastry renyah berbentuk hati dengan rasa manis karamel.",
        "Pastry berlapis yang renyah dan ringan, cocok dipadukan dengan kopi.",
        "Tart dengan isian buah segar dan krim lembut yang menyegarkan.",
        "Kue berlapis khas Prancis dengan perpaduan cokelat, kopi, dan krim.",
        "Pastry berlapis tipis dengan krim lembut di antara setiap lapisannya.",
        "Pastry Timur Tengah dengan lapisan filo dan isian kacang manis.",
        "Kue kecil Prancis dengan bagian luar karamel dan bagian dalam lembut.",
        "Kue kecil lembut berbentuk kerang dengan rasa mentega yang ringan.",
        "Kue almond kecil dengan tekstur lembut dan rasa gurih-manis.",
        "Kue klasik dengan tekstur padat, lembut, dan rasa mentega yang kaya.",
        "Kue kering renyah dengan rasa mentega yang ringan dan tidak terlalu manis.",
        "Kue rempah dengan aroma jahe dan kayu manis yang hangat.",
        "Roti khas Eropa dengan buah kering dan taburan gula halus.",
        "Roti manis khas Italia dengan tekstur lembut dan aroma mentega.",
        "Roti manis Prancis dengan tekstur empuk dan rasa mentega yang kaya.",
        "Roti gurih dengan kulit kecokelatan dan tekstur kenyal.",
        "Pastry bulat berisi krim lembut dengan kulit tipis yang ringan.",
        "Pastry kecil berisi krim yang lembut dan disajikan dalam bentuk bundar.",
        "Pastry gulung dengan isian buah dan lapisan renyah.",
        "Pastry berlapis khas Bretagne dengan rasa mentega dan karamel yang kuat.",
        "Dessert Italia berbasis krim dengan tekstur lembut dan rasa manis ringan."

    ];
    
    const products = [];
    for (let i = 1; i <= count; i++) {
        products.push({
            id: i + 65,
            name: `${names[(i-1) % names.length]} ${i % 7 === 0 ? "Premium" : i % 5 === 0 ? "Special" : ""}`.trim(),
            price: 12000 + Math.floor(Math.random() * 15) * 1000,
            description: descriptions[Math.floor(Math.random() * descriptions.length)],
            icon: icons[Math.floor(Math.random() * icons.length)],
            rating: (4 + Math.random() * 1).toFixed(1),
            category: "pastries",
            tags: i % 4 === 0 ? ["sweet"] : i % 4 === 1 ? ["savory"] : i % 4 === 2 ? ["cake"] : ["sweet", "cake"]
        });
    }
    return products;
}

// Initialize aplikasi
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    // Load produk
    loadProducts('coffee', document.getElementById('coffee-products'));
    loadProducts('nonCoffee', document.getElementById('non-coffee-products'));
    loadProducts('pastries', document.getElementById('pastries-products'));
    
    // Setup outlet selector
    setupOutletSelector();
    
    // Generate order code
    generateOrderCode();
    
    // Setup event listeners
    setupEventListeners();
    
    // Update cart display
    updateCartDisplay();
    
    // Update checkout outlet info
    updateCheckoutOutletInfo();
}

function setupOutletSelector() {
    // Populate outlet select dropdown
    outletSelect.innerHTML = '<option value="">-- Pilih Outlet Terdekat --</option>';
    outlets.forEach(outlet => {
        const option = document.createElement('option');
        option.value = outlet.id;
        option.textContent = outlet.name;
        if (outlet.id === selectedOutlet.id) {
            option.selected = true;
        }
        outletSelect.appendChild(option);
    });
    
    // Update selected outlet display
    selectedOutletDisplay.innerHTML = `
        <i class="fas fa-store"></i>
        <span>Outlet aktif: <strong>${selectedOutlet.name}</strong></span>
    `;
}

function generateOrderCode() {
    const code = Math.floor(100000 + Math.random() * 900000);
    orderCode.textContent = code;
}

function setupEventListeners() {
    // Navigation
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            showPage(page);
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Close mobile menu
            navLinksContainer.classList.remove('active');
        });
    });
    
    // Mobile menu toggle
    menuToggle.addEventListener('click', function() {
        navLinksContainer.classList.toggle('active');
    });
    
    // Close modals
    closeModals.forEach(btn => {
        btn.addEventListener('click', function() {
            productModal.classList.remove('active');
            outletsModal.classList.remove('active');
        });
    });
    
    // Close modal jika klik di luar
    window.addEventListener('click', function(e) {
        if (e.target === productModal) productModal.classList.remove('active');
        if (e.target === outletsModal) outletsModal.classList.remove('active');
    });
    
    // Add to cart dari modal
    addToCartBtn.addEventListener('click', addToCartFromModal);
    
    // Product grid buttons
    document.addEventListener('click', function(e) {
        // Add to cart buttons
        if (e.target.classList.contains('add-to-cart') || e.target.closest('.add-to-cart')) {
            const button = e.target.classList.contains('add-to-cart') ? e.target : e.target.closest('.add-to-cart');
            handleAddToCart(button);
        }
        
        // Remove item dari cart
        if (e.target.classList.contains('remove-item') || e.target.closest('.remove-item')) {
            const button = e.target.classList.contains('remove-item') ? e.target : e.target.closest('.remove-item');
            const itemId = parseInt(button.getAttribute('data-id'));
            removeFromCart(itemId);
        }
        
        // Filter buttons
        if (e.target.classList.contains('filter-btn')) {
            const filter = e.target.getAttribute('data-filter');
            const category = e.target.closest('.page').id.replace('-page', '');
            filterProducts(category, filter, e.target);
        }
        
        // Buttons dengan data-page
        if (e.target.hasAttribute('data-page') || e.target.closest('[data-page]')) {
            const button = e.target.hasAttribute('data-page') ? e.target : e.target.closest('[data-page]');
            const page = button.getAttribute('data-page');
            showPage(page);
            
            // Update nav links
            navLinks.forEach(l => l.classList.remove('active'));
            document.querySelector(`.nav-links a[data-page="${page}"]`).classList.add('active');
        }
    });
    
    // Outlet selection
    outletSelect.addEventListener('change', function() {
        const outletId = parseInt(this.value);
        const outlet = outlets.find(o => o.id === outletId);
        if (outlet) {
            selectedOutlet = outlet;
            selectedOutletDisplay.innerHTML = `
                <i class="fas fa-store"></i>
                <span>Outlet aktif: <strong>${outlet.name}</strong></span>
            `;
            updateCheckoutOutletInfo();
            showToast(`Outlet berhasil diubah ke ${outlet.name}`);
        }
    });
    
    // Order Now button
    orderNowBtn.addEventListener('click', function() {
        if (!outletSelect.value) {
            showToast('Silakan pilih outlet terlebih dahulu', 'warning');
            return;
        }
        showPage('coffee');
        navLinks.forEach(l => l.classList.remove('active'));
        document.querySelector('.nav-links a[data-page="coffee"]').classList.add('active');
    });
    
    // View locations button
    viewLocationsBtn.addEventListener('click', showOutletsModal);
    
    // Quick order button
    quickOrderBtn.addEventListener('click', function() {
        if (cart.length === 0) {
            showPage('coffee');
            showToast('Silakan pilih produk terlebih dahulu');
        } else {
            showPage('checkout');
            navLinks.forEach(l => l.classList.remove('active'));
            document.querySelector('.nav-links a[data-page="checkout"]').classList.add('active');
        }
    });
    
    // Change outlet button di checkout
    changeOutletBtn.addEventListener('click', function() {
        showPage('home');
        navLinks.forEach(l => l.classList.remove('active'));
        document.querySelector('.nav-links a[data-page="home"]').classList.add('active');
    });
    
    // Clear cart button
    clearCartBtn.addEventListener('click', clearCart);
    
    // Confirm order button
    confirmOrderBtn.addEventListener('click', confirmOrder);
    
    // Payment method selection
    paymentOptions.forEach(option => {
        option.addEventListener('change', function() {
            const method = this.value;
            showPaymentInstruction(method);
        });
    });
    
    // Quantity controls
    decreaseQtyBtn.addEventListener('click', function() {
        if (currentQuantity > 1) {
            currentQuantity--;
            updateQuantity();
        }
    });
    
    increaseQtyBtn.addEventListener('click', function() {
        if (currentQuantity < 10) {
            currentQuantity++;
            updateQuantity();
        }
    });
}

function loadProducts(category, container) {
    const productList = products[category];
    container.innerHTML = '';
    
    productList.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.setAttribute('data-tags', product.tags.join(' '));
        
        // Generate star rating display
        const rating = parseFloat(product.rating);
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        
        let stars = '';
        for (let i = 0; i < fullStars; i++) stars += '<i class="fas fa-star"></i>';
        if (hasHalfStar) stars += '<i class="fas fa-star-half-alt"></i>';
        for (let i = 0; i < emptyStars; i++) stars += '<i class="far fa-star"></i>';
        
        productCard.innerHTML = `
            <div class="product-image">
                <i class="fas ${product.icon}"></i>
                <div class="product-rating">
                    ${stars}
                    <span>${product.rating}</span>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">Rp ${product.price.toLocaleString()}</span>
                    <button class="btn-primary add-to-cart" 
                            data-id="${product.id}" 
                            data-category="${category}"
                            data-name="${product.name}"
                            data-price="${product.price}"
                            data-desc="${product.description}"
                            data-rating="${product.rating}">
                        ${category === 'pastries' ? '<i class="fas fa-cart-plus"></i> Tambah' : '<i class="fas fa-mug-hot"></i> Pesan'}
                    </button>
                </div>
            </div>
        `;
        
        container.appendChild(productCard);
    });
}

function filterProducts(category, filter, button) {
    const container = document.getElementById(`${category}-products`);
    const productCards = container.querySelectorAll('.product-card');
    const filterButtons = button.parentElement.querySelectorAll('.filter-btn');
    
    // Update active filter button
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    
    // Filter products
    productCards.forEach(card => {
        if (filter === 'all') {
            card.style.display = 'block';
        } else {
            const tags = card.getAttribute('data-tags');
            if (tags.includes(filter)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        }
    });
}

function handleAddToCart(button) {
    const product = {
        id: parseInt(button.getAttribute('data-id')),
        name: button.getAttribute('data-name'),
        price: parseInt(button.getAttribute('data-price')),
        description: button.getAttribute('data-desc'),
        category: button.getAttribute('data-category'),
        rating: button.getAttribute('data-rating')
    };
    
    if (product.category === 'pastries') {
        // Langsung tambah ke cart untuk pastries
        addToCart(product);
    } else {
        // Tampilkan modal untuk kustomisasi
        showCustomizationModal(product);
    }
}

function showCustomizationModal(product) {
    currentProduct = product;
    currentQuantity = 1;
    
    // Update modal content
    document.getElementById('modal-product-name').textContent = product.name;
    document.getElementById('modal-product-desc').textContent = product.description;
    document.getElementById('modal-product-rating').textContent = product.rating;
    document.getElementById('modal-product-category').textContent = 
        product.category === 'coffee' ? 'Coffee' : 'Non Coffee';
    
    const basePrice = product.price;
    document.getElementById('modal-product-price').textContent = `Rp ${basePrice.toLocaleString()}`;
    
    // Generate size options
    const sizeContainer = document.getElementById('size-options');
    sizeContainer.innerHTML = '';
    
    sizeOptions.forEach((size, index) => {
        const option = document.createElement('div');
        option.className = 'radio-option';
        const price = Math.round(basePrice * size.priceMultiplier);
        option.innerHTML = `
            <input type="radio" id="size-${index}" name="size" value="${size.label}" 
                   data-multiplier="${size.priceMultiplier}" ${index === 1 ? 'checked' : ''}>
            <label for="size-${index}">
                ${size.label}<br>
                <small>${size.description}</small><br>
                <strong>Rp ${price.toLocaleString()}</strong>
            </label>
        `;
        sizeContainer.appendChild(option);
    });
    
    // Generate ice options
    const iceContainer = document.getElementById('ice-options');
    iceContainer.innerHTML = '';
    
    iceOptions.forEach((ice, index) => {
        const option = document.createElement('div');
        option.className = 'radio-option';
        option.innerHTML = `
            <input type="radio" id="ice-${index}" name="ice" value="${ice.label}" ${index === 2 ? 'checked' : ''}>
            <label for="ice-${index}">
                ${ice.label}<br>
                <small>${ice.description}</small>
            </label>
        `;
        iceContainer.appendChild(option);
    });
    
    // Generate sugar options
    const sugarContainer = document.getElementById('sugar-options');
    sugarContainer.innerHTML = '';
    
    sugarOptions.forEach((sugar, index) => {
        const option = document.createElement('div');
        option.className = 'radio-option';
        option.innerHTML = `
            <input type="radio" id="sugar-${index}" name="sugar" value="${sugar.label}" ${index === 2 ? 'checked' : ''}>
            <label for="sugar-${index}">
                ${sugar.label}<br>
                <small>${sugar.description}</small>
            </label>
        `;
        sugarContainer.appendChild(option);
    });
    
    // Update quantity display
    updateQuantity();
    
    // Tampilkan modal
    productModal.classList.add('active');
}

function updateQuantity() {
    quantityElement.textContent = currentQuantity;
    updateModalTotalPrice();
}

function updateModalTotalPrice() {
    if (!currentProduct) return;
    
    const selectedSize = document.querySelector('input[name="size"]:checked');
    if (!selectedSize) return;
    
    const sizeMultiplier = parseFloat(selectedSize.getAttribute('data-multiplier'));
    const basePrice = currentProduct.price;
    const itemPrice = Math.round(basePrice * sizeMultiplier);
    const totalPrice = itemPrice * currentQuantity;
    
    totalPriceModal.textContent = `Rp ${totalPrice.toLocaleString()}`;
}

function addToCartFromModal() {
    // Validasi pilihan
    const selectedSize = document.querySelector('input[name="size"]:checked');
    const selectedIce = document.querySelector('input[name="ice"]:checked');
    const selectedSugar = document.querySelector('input[name="sugar"]:checked');
    
    if (!selectedSize || !selectedIce || !selectedSugar) {
        showToast('Harap pilih semua opsi kustomisasi', 'warning');
        return;
    }
    
    // Hitung harga
    const sizeMultiplier = parseFloat(selectedSize.getAttribute('data-multiplier'));
    const basePrice = currentProduct.price;
    const itemPrice = Math.round(basePrice * sizeMultiplier);
    const totalPrice = itemPrice * currentQuantity;
    
    // Buat item cart
    const cartItem = {
        id: Date.now(),
        productId: currentProduct.id,
        name: currentProduct.name,
        basePrice: basePrice,
        price: totalPrice,
        quantity: currentQuantity,
        size: selectedSize.value,
        ice: selectedIce.value,
        sugar: selectedSugar.value,
        category: currentProduct.category,
        outlet: selectedOutlet.name,
        outletId: selectedOutlet.id
    };
    
    // Tambah ke cart
    addToCart(cartItem);
    
    // Tutup modal
    productModal.classList.remove('active');
    currentQuantity = 1;
}

function addToCart(item) {
    cart.push(item);
    updateCartDisplay();
    
    const message = item.quantity > 1 ? 
        `${item.quantity}x ${item.name} ditambahkan ke keranjang` :
        `${item.name} ditambahkan ke keranjang`;
    
    showToast(message);
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartDisplay();
    showToast('Item dihapus dari keranjang');
}

function clearCart() {
    if (cart.length === 0) {
        showToast('Keranjang sudah kosong', 'warning');
        return;
    }
    
    if (confirm('Apakah Anda yakin ingin mengosongkan keranjang?')) {
        cart = [];
        updateCartDisplay();
        showToast('Keranjang berhasil dikosongkan');
    }
}

function updateCartDisplay() {
    // Update cart counts
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = `(${totalItems})`;
    quickCartCount.textContent = totalItems;
    
    // Update cart list
    if (cartList) {
        if (cart.length === 0) {
            cartList.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <p>Keranjang Anda masih kosong</p>
                    <button class="btn-secondary" data-page="coffee">Mulai Pesan</button>
                </div>
            `;
        } else {
            cartList.innerHTML = '';
            
            cart.forEach(item => {
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                
                // Format detail berdasarkan kategori
                let details = '';
                if (item.category === 'pastries') {
                    details = `Pastry • ${item.quantity}x`;
                } else {
                    details = `${item.size} • ${item.ice} • ${item.sugar} Sugar • ${item.quantity}x`;
                }
                
                cartItem.innerHTML = `
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p class="cart-item-details">${details}</p>
                        <span class="cart-item-outlet">
                            <i class="fas fa-store"></i> ${item.outlet}
                        </span>
                    </div>
                    <div class="cart-item-right">
                        <span class="cart-item-price">Rp ${item.price.toLocaleString()}</span>
                        <button class="remove-item" data-id="${item.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                `;
                
                cartList.appendChild(cartItem);
            });
        }
    }
    
    // Update item count
    if (itemCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        itemCount.textContent = `(${totalItems} item${totalItems !== 1 ? 's' : ''})`;
    }
    
    // Update total harga
    updateCartTotal();
}

function updateCartTotal() {
    const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
    const tax = Math.round(subtotal * 0.1);
    const total = subtotal + tax;
    
    if (subtotalElement) subtotalElement.textContent = `Rp ${subtotal.toLocaleString()}`;
    if (taxElement) taxElement.textContent = `Rp ${tax.toLocaleString()}`;
    if (totalElement) totalElement.textContent = `Rp ${total.toLocaleString()}`;
}

function updateCheckoutOutletInfo() {
    if (checkoutOutletName && checkoutOutletAddress) {
        checkoutOutletName.textContent = selectedOutlet.name;
        checkoutOutletAddress.textContent = `${selectedOutlet.address} • ${selectedOutlet.hours}`;
    }
}

function showOutletsModal() {
    outletsList.innerHTML = '';
    
    outlets.forEach(outlet => {
        const outletCard = document.createElement('div');
        outletCard.className = `outlet-card ${outlet.id === selectedOutlet.id ? 'selected' : ''}`;
        outletCard.innerHTML = `
            <h4>${outlet.name}</h4>
            <p class="outlet-address">${outlet.address}</p>
            <p class="outlet-hours">
                <i class="fas fa-clock"></i> ${outlet.hours}
            </p>
            <p class="outlet-phone">
                <i class="fas fa-phone"></i> ${outlet.phone}
            </p>
        `;
        
        outletCard.addEventListener('click', function() {
            selectedOutlet = outlet;
            outletSelect.value = outlet.id;
            selectedOutletDisplay.innerHTML = `
                <i class="fas fa-store"></i>
                <span>Outlet aktif: <strong>${outlet.name}</strong></span>
            `;
            updateCheckoutOutletInfo();
            outletsModal.classList.remove('active');
            showToast(`Outlet berhasil dipilih: ${outlet.name}`);
        });
        
        outletsList.appendChild(outletCard);
    });
    
    outletsModal.classList.add('active');
}

function showPaymentInstruction(method) {
    paymentInstructions.forEach(instruction => {
        instruction.classList.remove('active');
    });
    
    document.getElementById(`${method}-instruction`).classList.add('active');
}

function confirmOrder() {
    if (cart.length === 0) {
        showToast('Keranjang Anda masih kosong', 'warning');
        return;
    }
    
    if (!outletSelect.value) {
        showToast('Silakan pilih outlet terlebih dahulu', 'warning');
        showPage('home');
        return;
    }
    
    const selectedPayment = document.querySelector('input[name="payment"]:checked').value;
    const paymentMethods = {
        qris: 'QRIS',
        bank: 'Transfer Bank',
        cash: 'Cash di Outlet'
    };
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);
    const tax = Math.round(totalPrice * 0.1);
    const grandTotal = totalPrice + tax;
    
    const orderSummary = `
Pesanan berhasil dikonfirmasi!

📦 Ringkasan Pesanan:
• ${totalItems} item dari ${selectedOutlet.name}
• Subtotal: Rp ${totalPrice.toLocaleString()}
• Pajak (10%): Rp ${tax.toLocaleString()}
• Total: Rp ${grandTotal.toLocaleString()}

💰 Metode Pembayaran: ${paymentMethods[selectedPayment]}
📱 Kode Pesanan: KT-${orderCode.textContent}

Terima kasih telah berbelanja di Memories Coffee!
Pesanan akan siap dalam 10-15 menit.
    `.trim();
    
    alert(orderSummary);
    
    // Reset cart dan generate kode pesanan baru
    cart = [];
    updateCartDisplay();
    generateOrderCode();
    showPage('home');
    navLinks.forEach(l => l.classList.remove('active'));
    document.querySelector('.nav-links a[data-page="home"]').classList.add('active');
    
    showToast('Pesanan berhasil dikonfirmasi!', 'success');
}

function showPage(pageName) {
    // Sembunyikan semua halaman
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Tampilkan halaman yang dipilih
    document.getElementById(`${pageName}-page`).classList.add('active');
    
    // Scroll ke atas
    window.scrollTo(0, 0);
    
    // Update cart display jika di halaman checkout
    if (pageName === 'checkout') {
        updateCartDisplay();
        updateCheckoutOutletInfo();
    }
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    const toastIcon = document.querySelector('.toast-icon');
    
    // Set message dan icon berdasarkan type
    toastMessage.textContent = message;
    
    if (type === 'warning') {
        toast.style.backgroundColor = 'var(--warning)';
        toastIcon.className = 'fas fa-exclamation-triangle toast-icon';
    } else if (type === 'error') {
        toast.style.backgroundColor = 'var(--danger)';
        toastIcon.className = 'fas fa-times-circle toast-icon';
    } else {
        toast.style.backgroundColor = 'var(--success)';
        toastIcon.className = 'fas fa-check-circle toast-icon';
    }
    
    // Show toast
    toast.classList.add('show');
    
    // Hide toast setelah 3 detik
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Update modal total price ketika size berubah
document.addEventListener('change', function(e) {
    if (e.target.name === 'size') {
        updateModalTotalPrice();
    }
});