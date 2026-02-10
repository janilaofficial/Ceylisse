/**
 * Ceylisse Lanka - Storage Manager
 * Handles data persistence using localStorage
 */

const SAMPLE_PRODUCTS = [
    {
        id: 'p1',
        name: 'Velvet Matte Lipstick - Ruby Red',
        price: 4500,
        qty: 50,
        category: 'Lips',
        image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=2030&auto=format&fit=crop',
        description: 'Luxurious matte finish with intense color payoff.'
    },
    {
        id: 'p2',
        name: 'Gold Radiance Foundation',
        price: 8500,
        qty: 30,
        category: 'Face',
        image: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=1888&auto=format&fit=crop',
        description: 'Infused with gold particles for a radiant glow.'
    },
    {
        id: 'p3',
        name: 'Midnight Repair Serum',
        price: 12000,
        qty: 20,
        category: 'Skincare',
        image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1887&auto=format&fit=crop',
        description: 'Advanced night repair for youthful skin.'
    },
    {
        id: 'p4',
        name: 'Lash Luxury Mascara',
        price: 3800,
        qty: 100,
        category: 'Eyes',
        image: 'https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?q=80&w=2072&auto=format&fit=crop',
        description: 'Volumizing mascara for dramatic lashes.'
    }
];

const DEFAULT_ADMIN = {
    id: 'admin_001',
    name: 'Dilu',
    email: 'admin@ceylisse.lk',
    password: 'admin', // In real app, hash this!
    role: 'admin'
};

const POPULAR_CATEGORIES = [
    { id: 'c1', name: 'Lips', image: 'https://images.unsplash.com/photo-1571781565036-d3f7595ca314?q=80&w=2070&auto=format&fit=crop' },
    { id: 'c2', name: 'Face', image: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=1888&auto=format&fit=crop' },
    { id: 'c3', name: 'Skincare', image: 'https://images.unsplash.com/photo-1556228720-19875c7b941c?q=80&w=1887&auto=format&fit=crop' }
];

const DEFAULT_SETTINGS = {
    siteTitle: 'Ceylisse Lanka',
    logo: 'assets/logo.png',
    hero: {
        title: 'Luxury in Every Touch',
        subtitle: 'Experience the pinnacle of beauty with our exclusive collection.',
        buttonText: 'Shop Collection',
        image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=2832&auto=format&fit=crop'
    },
    contact: {
        phone: '+94 77 000 0000',
        whatsapp: '+94 77 000 0000',
        email: 'info@ceylisse.lk',
        address: 'Colombo, Sri Lanka'
    },
    socials: {
        facebook: '#',
        instagram: '#',
        tiktok: '#'
    },
    welcomeNote: 'Welcome to Ceylisse Lanka, where elegance meets nature.',
    visitorCount: 0
};

class StorageManager {
    constructor() {
        this.init();
    }

    init() {
        if (!localStorage.getItem('ceylisse_products')) {
            localStorage.setItem('ceylisse_products', JSON.stringify(SAMPLE_PRODUCTS));
        }
        if (!localStorage.getItem('ceylisse_users')) {
            localStorage.setItem('ceylisse_users', JSON.stringify([DEFAULT_ADMIN]));
        }
        if (!localStorage.getItem('ceylisse_categories')) {
            localStorage.setItem('ceylisse_categories', JSON.stringify(POPULAR_CATEGORIES));
        }
        if (!localStorage.getItem('ceylisse_orders')) {
            localStorage.setItem('ceylisse_orders', JSON.stringify([]));
        }
        if (!localStorage.getItem('ceylisse_cart')) {
            localStorage.setItem('ceylisse_cart', JSON.stringify([]));
        }
        if (!localStorage.getItem('ceylisse_settings')) {
            localStorage.setItem('ceylisse_settings', JSON.stringify(DEFAULT_SETTINGS));
        }
    }

    // --- Settings ---
    getSettings() {
        return JSON.parse(localStorage.getItem('ceylisse_settings'));
    }

    saveSettings(settings) {
        localStorage.setItem('ceylisse_settings', JSON.stringify(settings));
    }

    incrementVisitorCount() {
        const settings = this.getSettings();
        settings.visitorCount = (settings.visitorCount || 0) + 1;
        this.saveSettings(settings);
        return settings.visitorCount;
    }

    // --- Products ---
    getProducts() {
        return JSON.parse(localStorage.getItem('ceylisse_products'));
    }

    getProduct(id) {
        const products = this.getProducts();
        return products.find(p => p.id === id);
    }

    saveProduct(product) {
        const products = this.getProducts();
        const index = products.findIndex(p => p.id === product.id);
        if (index >= 0) {
            products[index] = product;
        } else {
            product.id = 'p' + Date.now();
            products.push(product);
        }
        localStorage.setItem('ceylisse_products', JSON.stringify(products));
    }

    deleteProduct(id) {
        const products = this.getProducts().filter(p => p.id !== id);
        localStorage.setItem('ceylisse_products', JSON.stringify(products));
    }

    // --- Categories ---
    getCategories() {
        return JSON.parse(localStorage.getItem('ceylisse_categories'));
    }

    saveCategories(categories) {
        localStorage.setItem('ceylisse_categories', JSON.stringify(categories));
    }

    // --- Cart ---
    getCart() {
        return JSON.parse(localStorage.getItem('ceylisse_cart')) || [];
    }

    addToCart(product, qty = 1) {
        let cart = this.getCart();
        const existing = cart.find(item => item.productId === product.id);
        if (existing) {
            existing.qty += qty;
        } else {
            cart.push({ productId: product.id, name: product.name, price: product.price, image: product.image, qty });
        }
        this.saveCart(cart);
    }

    removeFromCart(productId) {
        let cart = this.getCart().filter(item => item.productId !== productId);
        this.saveCart(cart);
    }

    updateCartQty(productId, qty) {
        let cart = this.getCart();
        const item = cart.find(i => i.productId === productId);
        if (item) {
            item.qty = qty;
            if (item.qty <= 0) cart = cart.filter(i => i.productId !== productId);
        }
        this.saveCart(cart);
    }

    saveCart(cart) {
        localStorage.setItem('ceylisse_cart', JSON.stringify(cart));
        // Dispatch event for UI update
        window.dispatchEvent(new Event('cart-updated'));
    }

    clearCart() {
        this.saveCart([]);
    }

    // --- Orders ---
    placeOrder(customerDetails) {
        const cart = this.getCart();
        if (cart.length === 0) return null;

        const order = {
            id: 'ord_' + Date.now(),
            date: new Date().toISOString(),
            items: cart,
            customer: customerDetails,
            total: cart.reduce((sum, item) => sum + (item.price * item.qty), 0),
            status: 'Pending'
        };

        const orders = this.getOrders();
        orders.push(order);
        localStorage.setItem('ceylisse_orders', JSON.stringify(orders));

        // Update product stock
        const products = this.getProducts();
        cart.forEach(item => {
            const p = products.find(prod => prod.id === item.productId);
            if (p) {
                p.qty -= item.qty;
            }
        });
        localStorage.setItem('ceylisse_products', JSON.stringify(products));

        this.clearCart();
        return order;
    }

    getOrders() {
        return JSON.parse(localStorage.getItem('ceylisse_orders')) || [];
    }

    // --- Auth ---
    getUsers() {
        return JSON.parse(localStorage.getItem('ceylisse_users'));
    }

    registerUser(name, email, password) {
        const users = this.getUsers();
        if (users.find(u => u.email === email)) {
            throw new Error('Email already registered');
        }
        const newUser = {
            id: 'u' + Date.now(),
            name,
            email,
            password, // Plain text as requested for "no node backend" simulation
            role: 'customer'
        };
        users.push(newUser);
        localStorage.setItem('ceylisse_users', JSON.stringify(users));
        return newUser;
    }

    login(email, password) {
        const users = this.getUsers();
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            sessionStorage.setItem('ceylisse_current_user', JSON.stringify(user));
            return user;
        }
        throw new Error('Invalid credentials');
    }

    logout() {
        sessionStorage.removeItem('ceylisse_current_user');
        window.location.reload();
    }

    getCurrentUser() {
        return JSON.parse(sessionStorage.getItem('ceylisse_current_user'));
    }

    // Admin Management
    addAdmin(name, email, password) {
        const users = this.getUsers();
        if (users.find(u => u.email === email)) {
            throw new Error('Email already registered');
        }
        const newUser = {
            id: 'admin_' + Date.now(),
            name,
            email,
            password,
            role: 'admin'
        };
        users.push(newUser);
        localStorage.setItem('ceylisse_users', JSON.stringify(users));
    }

    deleteAdmin(id) {
        let users = this.getUsers();
        // Prevent deleting self (simple check, ideally check current session)
        const currentUser = this.getCurrentUser();
        if (currentUser && currentUser.id === id) {
            throw new Error('Cannot delete yourself.');
        }
        users = users.filter(u => u.id !== id);
        localStorage.setItem('ceylisse_users', JSON.stringify(users));
    }

    updateAdmin(id, name, email, password) {
        let users = this.getUsers();
        const index = users.findIndex(u => u.id === id);
        if (index >= 0) {
            users[index].name = name;
            users[index].email = email;
            if (password) users[index].password = password; // Only update if provided
            localStorage.setItem('ceylisse_users', JSON.stringify(users));
        }
    }
}

const store = new StorageManager();
