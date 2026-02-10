/**
 * Ceylisse Lanka - UI Manager
 * Handles all DOM manipulation and rendering
 */

class UIManager {
    constructor() {
        this.app = document.getElementById('app');
        this.header = document.getElementById('header');
        this.footer = document.getElementById('footer');
        this.cartSidebar = document.getElementById('cart-sidebar');
        this.cartOverlay = document.getElementById('cart-overlay');
    }

    formatCurrency(amount) {
        return 'LKR ' + amount.toLocaleString('en-LK');
    }

    // --- Helper for File Reading ---
    readFile(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    renderHeader() {
        const user = store.getCurrentUser();
        const cart = store.getCart();
        const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
        const settings = store.getSettings();

        this.header.innerHTML = `
            <div class="container mx-auto px-6 py-4 flex justify-between items-center">
                <!-- Logo -->
                <a href="#" class="text-3xl font-bold brand-font text-dark-900 tracking-wider flex items-center gap-2" onclick="app.navigate('home')">
                   ${settings.logo ? `<img src="${settings.logo}" alt="Logo" class="h-12 w-auto object-contain">` : ''} 
                   <span class="hidden md:block">${settings.siteTitle}</span>
                </a>

                <!-- Nav -->
                <nav class="hidden md:flex space-x-8 text-sm font-medium tracking-widest uppercase">
                    <a href="#" class="hover:text-gold-500 transition-colors" onclick="app.navigate('home')">Home</a>
                    <a href="#" class="hover:text-gold-500 transition-colors" onclick="app.navigate('shop')">Shop</a>
                    ${user && user.role === 'admin' ?
                `<a href="#" class="text-gold-600 hover:text-gold-500 transition-colors" onclick="app.navigate('admin')">Dashboard</a>` :
                `<a href="#contact" class="hover:text-gold-500 transition-colors">Contact</a>`
            }
                </nav>

                <!-- Icons -->
                <div class="flex items-center space-x-6">
                    <button class="hover:text-gold-500 transition-colors" onclick="ui.toggleSearch()">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </button>
                    
                    <button class="hover:text-gold-500 transition-colors relative" onclick="ui.toggleCart()">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                        ${cartCount > 0 ? `<span class="absolute -top-2 -right-2 bg-gold-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">${cartCount}</span>` : ''}
                    </button>

                    ${user ?
                `<div class="relative group">
                            <button class="flex items-center gap-2 hover:text-gold-500 transition-colors">
                                <span class="text-sm font-bold uppercase tracking-wide">${user.name}</span>
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
                            </button>
                            <div class="absolute right-0 mt-2 w-48 bg-white shadow-lg py-2 hidden group-hover:block border border-gray-100 animate-fade-in-down z-50">
                                <a href="#" onclick="store.logout()" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gold-100 hover:text-gold-900">Sign Out</a>
                            </div>
                        </div>` :
                `<a href="#" onclick="app.navigate('login')" class="text-sm font-bold uppercase tracking-wide hover:text-gold-500 transition-colors">Sign In</a>`
            }
                </div>
            </div>
        `;
    }

    renderFooter() {
        const settings = store.getSettings();
        this.footer.innerHTML = `
            <div class="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
                <div>
                    <h3 class="text-2xl brand-font text-gold-500 mb-6">${settings.siteTitle}</h3>
                    <p class="text-gray-400 text-sm leading-relaxed mb-6">Luxury cosmetics crafted for elegance. Discover your true radiance with our premium collection.</p>
                     <div class="flex space-x-4">
                        ${settings.socials.facebook ? `<a href="${settings.socials.facebook}" class="text-gray-400 hover:text-gold-500 transition-colors"><svg fill="currentColor" class="w-5 h-5" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>` : ''}
                        ${settings.socials.instagram ? `<a href="${settings.socials.instagram}" class="text-gray-400 hover:text-gold-500 transition-colors"><svg fill="currentColor" class="w-5 h-5" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg></a>` : ''}
                        ${settings.socials.tiktok ? `<a href="${settings.socials.tiktok}" class="text-gray-400 hover:text-gold-500 transition-colors"><svg fill="currentColor" class="w-5 h-5" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.63 2.58-4.9 2.05-1.78 5.2-1.81 7.35-.07.64.53 1.07 1.19 1.44 2.02l-.12.05v4.55c-.21-.48-.53-.9-.94-1.22-.84-.66-1.97-.75-2.89-.28-1.03.51-1.49 1.61-1.19 2.7.29 1.08 1.34 1.8 2.37 1.68 1.18-.13 2.12-1.07 2.22-2.28.05-.72.01-1.44.01-2.15V.02zm-2.01 19.34c-.65.01-1.28.27-1.74.72-.46.45-.72 1.08-.73 1.73-.01.65.25 1.29.71 1.75.46.46 1.09.72 1.74.72.65-.01 1.29-.27 1.75-.73.45-.46.71-1.09.72-1.74.01-.65-.25-1.28-.72-1.74-.46-.46-1.09-.72-1.73-.71z"/></svg></a>` : ''}
                     </div>
                </div>
                <div>
                    <h4 class="text-white font-bold uppercase tracking-widest text-sm mb-6">Shop</h4>
                    <ul class="space-y-3 text-sm text-gray-400">
                        <li><a href="#" class="hover:text-gold-500 transition-colors">New Arrivals</a></li>
                        <li><a href="#" class="hover:text-gold-500 transition-colors">Best Sellers</a></li>
                        <li><a href="#" class="hover:text-gold-500 transition-colors">Lips</a></li>
                        <li><a href="#" class="hover:text-gold-500 transition-colors">Face</a></li>
                    </ul>
                </div>
                <div>
                    <h4 class="text-white font-bold uppercase tracking-widest text-sm mb-6">Support</h4>
                    <ul class="space-y-3 text-sm text-gray-400">
                        <li><a href="#" class="hover:text-gold-500 transition-colors">Contact Us</a></li>
                        <li><a href="#" class="hover:text-gold-500 transition-colors">Shipping Policy</a></li>
                        <li><a href="#" class="hover:text-gold-500 transition-colors">Returns</a></li>
                        <li><a href="#" class="hover:text-gold-500 transition-colors">Privacy Policy</a></li>
                    </ul>
                </div>
                <div id="contact">
                    <h4 class="text-white font-bold uppercase tracking-widest text-sm mb-6">Contact Us</h4>
                    <ul class="space-y-4 text-sm text-gray-400">
                        <li class="flex items-center gap-3">
                             <svg class="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                             <span>${settings.contact.address}</span>
                        </li>
                         <li class="flex items-center gap-3">
                            <svg class="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                            <a href="https://wa.me/${settings.contact.whatsapp.replace(/\D/g, '')}" target="_blank" class="hover:text-white transition-colors">Whatsapp</a>
                        </li>
                        <li class="flex items-center gap-3">
                            <svg class="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                            <a href="mailto:${settings.contact.email}" class="hover:text-white transition-colors">${settings.contact.email}</a>
                        </li>
                    </ul>
                </div>
            </div>
            <div class="border-t border-gray-800 mt-12 pt-8 text-center">
                <p class="text-gray-500 text-xs uppercase tracking-widest">&copy; 2024 ${settings.siteTitle}. All Rights Reserved.</p>
            </div>
        `;
    }

    renderHome() {
        const settings = store.getSettings();

        this.app.innerHTML = `
            <!-- Hero Section -->
            <section class="relative h-[80vh] flex items-center justify-center bg-dark-900 text-white overflow-hidden">
                <div class="absolute inset-0 bg-cover bg-center opacity-60 transition-all duration-1000" style="background-image: url('${settings.hero.image}')"></div>
                <div class="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent"></div>
                
                <div class="relative z-10 text-center px-6 animate-fade-in-up">
                    <p class="text-gold-400 tracking-[0.3em] uppercase text-sm font-bold mb-4">Established 2024</p>
                    <h1 class="text-5xl md:text-7xl lg:text-8xl brand-font font-medium mb-6 leading-tight">${settings.hero.title}</h1>
                    <p class="text-gray-300 max-w-lg mx-auto mb-10 text-lg font-light">${settings.hero.subtitle}</p>
                    <button onclick="app.navigate('shop')" class="bg-gold-500 text-dark-900 px-10 py-4 uppercase tracking-widest font-bold hover:bg-white hover:text-dark-900 transition-all duration-300 shadow-lg hover:shadow-gold-500/20">${settings.hero.buttonText}</button>
                </div>
            </section>

             <!-- Welcome Note (New) -->
            ${settings.welcomeNote ? `
            <section class="py-16 bg-white border-b border-gray-100">
                <div class="container mx-auto px-6 text-center max-w-3xl">
                    <p class="text-2xl brand-font italic text-gray-700">"${settings.welcomeNote}"</p>
                </div>
            </section>` : ''}

            <!-- Popular Categories -->
            <section class="py-20 bg-white">
                <div class="container mx-auto px-6">
                    <h2 class="text-3xl brand-font text-center mb-16 text-dark-900"><span class="italic text-gold-600">Curated</span> Categories</h2>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8" id="home-categories">
                        <!-- Loaded via JS -->
                    </div>
                </div>
            </section>

            <!-- Best Sellers Teaser -->
            <section class="py-20 bg-cream">
                 <div class="container mx-auto px-6">
                    <div class="flex justify-between items-end mb-12">
                        <div>
                             <h4 class="text-gold-600 uppercase tracking-widest text-sm font-bold mb-2">Our Favorites</h4>
                             <h2 class="text-3xl brand-font text-dark-900">Best Sellers</h2>
                        </div>
                        <a href="#" onclick="app.navigate('shop')" class="text-dark-800 border-b border-gold-500 pb-1 hover:text-gold-600 transition-colors uppercase text-xs tracking-widest font-bold">View All</a>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-8" id="home-products">
                        <!-- Loaded via JS -->
                    </div>
                </div>
            </section>
        `;

        this.renderHomeCategories();
        this.renderHomeProducts();
    }

    renderHomeCategories() {
        const categories = store.getCategories();
        const container = document.getElementById('home-categories');
        container.innerHTML = categories.map(cat => `
            <div class="group relative h-96 overflow-hidden cursor-pointer" onclick="app.navigate('shop', '${cat.name}')">
                <img src="${cat.image}" alt="${cat.name}" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                <div class="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
                <div class="absolute bottom-8 left-8 text-white">
                    <h3 class="text-2xl brand-font italic">${cat.name}</h3>
                    <p class="text-xs uppercase tracking-widest mt-2 border-b border-gold-500 inline-block pb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">Explore</p>
                </div>
            </div>
        `).join('');
    }

    renderHomeProducts() {
        const products = store.getProducts().slice(0, 4);
        const container = document.getElementById('home-products');
        container.innerHTML = products.map(p => this.createProductCard(p)).join('');
    }

    createProductCard(product) {
        return `
            <div class="group bg-white p-4 shadow-sm hover:shadow-xl transition-shadow duration-300 cursor-pointer" onclick="app.navigate('product', '${product.id}')">
                <div class="relative h-64 mb-4 overflow-hidden bg-gray-100">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
                    
                    <button onclick="event.stopPropagation(); store.addToCart(store.getProduct('${product.id}'))" class="absolute bottom-4 right-4 bg-white text-dark-900 w-10 h-10 flex items-center justify-center rounded-full shadow-lg transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-gold-500 hover:text-white">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                    </button>
                    ${product.qty === 0 ? `<div class="absolute inset-0 bg-white/50 flex items-center justify-center"><span class="bg-dark-900 text-white text-xs uppercase px-3 py-1 tracking-widest">Sold Out</span></div>` : ''}
                </div>
                <div class="text-center">
                    <p class="text-xs text-gray-500 uppercase tracking-widest mb-1">${product.category}</p>
                    <h3 class="text-lg font-medium text-dark-900 mb-2 truncate font-serif">${product.name}</h3>
                    <p class="text-gold-600 font-bold">${this.formatCurrency(product.price)}</p>
                </div>
            </div>
        `;
    }

    // --- Single Product View ---
    renderProductDetail(id) {
        const product = store.getProduct(id);
        if (!product) {
            this.renderShop();
            return;
        }

        this.app.innerHTML = `
            <div class="container mx-auto px-6 py-20 min-h-screen">
                <button onclick="app.navigate('shop')" class="text-gray-500 uppercase text-xs tracking-widest mb-8 hover:text-dark-900">&larr; Back to Shop</button>
                <div class="flex flex-col md:flex-row gap-12">
                    <!-- Image -->
                    <div class="flex-1">
                        <div class="h-[500px] bg-gray-100 overflow-hidden shadow-lg">
                            <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover">
                        </div>
                    </div>
                    <!-- Details -->
                    <div class="flex-1 flex flex-col justify-center">
                        <p class="text-gold-600 uppercase tracking-widest text-sm font-bold mb-2">${product.category}</p>
                        <h1 class="text-4xl lg:text-5xl brand-font text-dark-900 mb-6">${product.name}</h1>
                        <p class="text-2xl text-dark-900 font-bold mb-8">${this.formatCurrency(product.price)}</p>
                        
                        <p class="text-gray-500 leading-relaxed mb-8">${product.description || 'No description available for this luxury item.'}</p>
                        
                        <div class="flex items-center gap-4 mb-8">
                           ${product.qty > 0 ? `
                                <button onclick="store.addToCart(store.getProduct('${product.id}')); ui.toggleCart()" class="flex-1 bg-dark-900 text-white py-4 uppercase tracking-widest font-bold hover:bg-gold-500 transition-colors shadow-lg">Add to Cart</button>
                           ` : `
                                <button disabled class="flex-1 bg-gray-300 text-gray-500 py-4 uppercase tracking-widest font-bold cursor-not-allowed">Sold Out</button>
                           `}
                        </div>
                        <p class="text-xs text-gray-400 uppercase tracking-widest">
                            Stock: ${product.qty > 0 ? `${product.qty} Available` : 'Out of Stock'}
                        </p>
                    </div>
                </div>
            </div>
        `;
    }


    renderShop(categoryFilter = null, searchTerm = null) {
        const products = store.getProducts();
        let filtered = products;

        if (categoryFilter) {
            filtered = filtered.filter(p => p.category === categoryFilter);
        }
        if (searchTerm) {
            filtered = filtered.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
        }

        this.app.innerHTML = `
            <div class="bg-cream pt-12 pb-24 min-h-screen">
                <div class="container mx-auto px-6">
                    <div class="text-center mb-16">
                        <p class="text-gold-600 uppercase tracking-widest text-xs font-bold mb-3">Shop All</p>
                        <h1 class="text-4xl brand-font text-dark-900">${categoryFilter || (searchTerm ? `Search: "${searchTerm}"` : 'Our Collection')}</h1>
                    </div>

                    <!-- Filters & Search -->
                    <div class="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
                        <div class="flex gap-4 overflow-x-auto pb-2 w-full md:w-auto">
                            <button onclick="app.navigate('shop')" class="px-6 py-2 border ${!categoryFilter ? 'bg-dark-900 text-white border-dark-900' : 'bg-transparent text-dark-600 border-gray-300 hover:border-dark-900'} text-xs uppercase tracking-widest transition-colors whitespace-nowrap">All</button>
                            ${['Lips', 'Face', 'Eyes', 'Skincare'].map(cat => `
                                <button onclick="app.navigate('shop', '${cat}')" class="px-6 py-2 border ${categoryFilter === cat ? 'bg-dark-900 text-white border-dark-900' : 'bg-transparent text-dark-600 border-gray-300 hover:border-dark-900'} text-xs uppercase tracking-widest transition-colors whitespace-nowrap">${cat}</button>
                            `).join('')}
                        </div>
                        <div class="relative w-full md:w-64">
                            <input type="text" placeholder="Search products..." class="w-full bg-white border border-gray-200 px-4 py-2 text-sm focus:outline-none focus:border-gold-500" onkeyup="if(event.key === 'Enter') app.navigate('shop', null, this.value)">
                            <button class="absolute right-3 top-2.5 text-gray-400 hover:text-gold-500">
                                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                            </button>
                        </div>
                    </div>

                    <!-- Grid -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        ${filtered.length > 0 ? filtered.map(p => this.createProductCard(p)).join('') : '<p class="text-center text-gray-500 col-span-full py-12">No products found.</p>'}
                    </div>
                </div>
            </div>
        `;
    }

    // --- Cart & Checkout ---
    toggleCart() {
        const isOpen = !this.cartSidebar.classList.contains('translate-x-full');
        if (isOpen) {
            this.cartSidebar.classList.add('translate-x-full');
            this.cartOverlay.classList.remove('opacity-100');
            setTimeout(() => this.cartOverlay.classList.add('hidden'), 300);
        } else {
            this.cartOverlay.classList.remove('hidden');
            setTimeout(() => this.cartOverlay.classList.add('opacity-100'), 10);
            this.cartSidebar.classList.remove('translate-x-full');
            this.renderCartItems();
        }
    }

    renderCartItems() {
        const cart = store.getCart();
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

        this.cartSidebar.innerHTML = `
            <div class="flex flex-col h-full">
                <div class="p-6 border-b border-gray-100 flex justify-between items-center bg-cream">
                    <h2 class="text-xl brand-font text-dark-900">Your Cart</h2>
                    <button onclick="ui.toggleCart()" class="text-gray-400 hover:text-dark-900">
                        <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                    </button>
                </div>
                
                <div class="flex-1 overflow-y-auto p-6 space-y-6">
                    ${cart.length === 0 ? `
                        <div class="text-center py-10">
                            <p class="text-gray-400 mb-4">Your bag is empty.</p>
                            <button onclick="ui.toggleCart(); app.navigate('shop')" class="text-gold-600 border-b border-gold-600 pb-1 text-sm font-bold uppercase tracking-widest">Start Shopping</button>
                        </div>
                    ` : cart.map(item => `
                        <div class="flex gap-4">
                            <img src="${item.image}" class="w-20 h-24 object-cover bg-gray-50">
                            <div class="flex-1">
                                <h4 class="text-sm font-bold text-dark-900 transition-colors hover:text-gold-600 cursor-pointer brand-font">${item.name}</h4>
                                <p class="text-xs text-gold-600 mb-2 font-bold">${this.formatCurrency(item.price)}</p>
                                <div class="flex items-center gap-2 border border-gray-200 w-max px-2 py-1">
                                    <button onclick="store.updateCartQty('${item.productId}', ${item.qty - 1})" class="text-gray-400 hover:text-dark-900">-</button>
                                    <span class="text-xs w-4 text-center">${item.qty}</span>
                                    <button onclick="store.updateCartQty('${item.productId}', ${item.qty + 1})" class="text-gray-400 hover:text-dark-900">+</button>
                                </div>
                            </div>
                            <button onclick="store.removeFromCart('${item.productId}')" class="text-gray-300 hover:text-red-500 self-start">
                                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                            </button>
                        </div>
                    `).join('')}
                </div>

                ${cart.length > 0 ? `
                <div class="p-6 bg-gray-50 border-t border-gray-200">
                    <div class="flex justify-between items-center mb-4">
                        <span class="text-sm uppercase tracking-widest text-gray-500">Subtotal</span>
                        <span class="text-lg font-bold brand-font text-dark-900">${this.formatCurrency(subtotal)}</span>
                    </div>
                    <button onclick="ui.renderCheckout()" class="w-full bg-dark-900 text-white py-4 uppercase tracking-widest text-sm font-bold hover:bg-gold-500 transition-colors">Checkout</button>
                    <p class="text-center text-xs text-gray-400 mt-4">Shipping calculated at checkout</p>
                </div>
                ` : ''}
            </div>
        `;
    }

    renderCheckout() {
        this.toggleCart();
        const cart = store.getCart();
        const total = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);

        this.app.innerHTML = `
            <div class="bg-gray-50 min-h-screen py-12">
                <div class="container mx-auto px-6 max-w-4xl">
                    <h1 class="text-3xl brand-font text-center mb-10">Checkout</h1>
                    <div class="flex flex-col md:flex-row gap-8">
                        <!-- Form -->
                        <div class="flex-1 bg-white p-8 shadow-sm">
                            <h3 class="text-lg font-bold uppercase tracking-widest mb-6 border-b pb-4">Contact Information</h3>
                            <form onsubmit="app.handleCheckout(event)" class="space-y-6">
                                <div class="grid grid-cols-2 gap-4">
                                    <div>
                                        <label class="block text-xs uppercase text-gray-400 mb-1">First Name</label>
                                        <input type="text" required name="firstName" class="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-gold-500 transition-colors">
                                    </div>
                                    <div>
                                        <label class="block text-xs uppercase text-gray-400 mb-1">Last Name</label>
                                        <input type="text" required name="lastName" class="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-gold-500 transition-colors">
                                    </div>
                                </div>
                                 <div class="grid grid-cols-2 gap-4">
                                    <div>
                                        <label class="block text-xs uppercase text-gray-400 mb-1">Phone Number</label>
                                        <input type="tel" required name="phone" placeholder="07xxxxxxxx" class="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-gold-500 transition-colors">
                                    </div>
                                    <div>
                                        <label class="block text-xs uppercase text-gray-400 mb-1">WhatsApp Number</label>
                                        <input type="tel" required name="whatsapp" placeholder="07xxxxxxxx" class="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-gold-500 transition-colors">
                                    </div>
                                </div>
                                <div>
                                    <label class="block text-xs uppercase text-gray-400 mb-1">Shipping Address</label>
                                    <input type="text" required name="address" class="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-gold-500 transition-colors">
                                </div>
                                
                                <button type="submit" class="w-full bg-dark-900 text-white py-4 mt-8 uppercase tracking-widest font-bold hover:bg-gold-500 transition-colors">Place Order</button>
                            </form>
                        </div>
                        
                        <!-- Order Summary -->
                        <div class="w-full md:w-80 bg-white p-8 shadow-sm h-fit">
                            <h3 class="text-sm font-bold uppercase tracking-widest mb-6">Order Summary</h3>
                            <div class="space-y-4 mb-6 border-b border-gray-100 pb-6">
                                ${cart.map(item => `
                                    <div class="flex justify-between text-sm">
                                        <span class="text-gray-500">${item.name} (x${item.qty})</span>
                                        <span class="font-medium">${this.formatCurrency(item.price * item.qty)}</span>
                                    </div>
                                `).join('')}
                            </div>
                            <div class="flex justify-between items-center text-lg font-bold brand-font">
                                <span>Total</span>
                                <span class="text-gold-600">${this.formatCurrency(total)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // --- Authentication (Existing) ---
    renderAuth(mode = 'login') {
        this.app.innerHTML = `
            <div class="min-h-[80vh] flex items-center justify-center bg-cover bg-center" style="background-image: url('https://images.unsplash.com/photo-1596462502278-27bfdd403348?q=80&w=2070&auto=format&fit=crop')">
                <div class="absolute inset-0 bg-white/90 backdrop-blur-sm"></div>
                <div class="relative z-10 w-full max-w-md bg-white p-10 shadow-2xl luxury-shadow mx-4">
                    <div class="text-center mb-8">
                        <img src="assets/logo.png" alt="Logo" class="h-12 w-auto mx-auto mb-4">
                        <h2 class="text-3xl brand-font text-dark-900">${mode === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
                        <p class="text-gray-400 text-sm mt-2">${mode === 'login' ? 'Sign in to access your exclusive offers.' : 'Join the world of Ceylisse luxury.'}</p>
                    </div>

                    <form onsubmit="app.handleAuth(event, '${mode}')" class="space-y-6">
                        ${mode === 'register' ? `
                            <div>
                                <label class="block text-xs uppercase text-gray-500 mb-1 font-bold tracking-wider">Full Name</label>
                                <input type="text" name="name" required class="w-full bg-gray-50 border border-gray-200 px-4 py-3 focus:outline-none focus:border-gold-500 transition-colors">
                            </div>
                        ` : ''}
                        <div>
                            <label class="block text-xs uppercase text-gray-500 mb-1 font-bold tracking-wider">Email Address</label>
                            <input type="email" name="email" required class="w-full bg-gray-50 border border-gray-200 px-4 py-3 focus:outline-none focus:border-gold-500 transition-colors">
                        </div>
                        <div>
                           <label class="block text-xs uppercase text-gray-500 mb-1 font-bold tracking-wider">Password</label>
                           <input type="password" name="password" required class="w-full bg-gray-50 border border-gray-200 px-4 py-3 focus:outline-none focus:border-gold-500 transition-colors">
                        </div>
                        
                        <button type="submit" class="w-full bg-gold-500 text-white py-3 uppercase tracking-widest font-bold hover:bg-dark-900 transition-colors shadow-lg shadow-gold-100">${mode === 'login' ? 'Sign In' : 'Sign Up'}</button>
                    </form>

                    <div class="mt-6 text-center text-sm text-gray-500">
                        ${mode === 'login' ?
                `New to Ceylisse? <a href="#" onclick="app.navigate('register')" class="text-gold-600 font-bold hover:underline">Create an account</a>` :
                `Already have an account? <a href="#" onclick="app.navigate('login')" class="text-gold-600 font-bold hover:underline">Sign In</a>`
            }
                    </div>
                </div>
            </div>
        `;
    }

    // --- Admin Dashboard ---
    renderAdminDashboard() {
        const products = store.getProducts();
        const categories = store.getCategories();
        const orders = store.getOrders();
        const settings = store.getSettings();

        const stats = this.getDashboardStats();

        this.app.innerHTML = `
            <div class="flex min-h-screen bg-gray-100">
                <!-- Sidebar -->
                <aside class="w-64 bg-dark-900 text-white flex-shrink-0">
                    <div class="p-6 text-center border-b border-gray-800">
                         <h3 class="text-2xl brand-font text-gold-500">Admin Panel</h3>
                         <p class="text-xs text-gray-500 mt-2">Welcome, admin</p>
                    </div>
                    <nav class="mt-8">
                        <a href="#" class="block px-6 py-4 border-l-4 border-gold-500 bg-gray-900 hover:bg-gray-800 transition-colors">Dashboard Overview</a>
                        <a href="#" class="block px-6 py-4 border-l-4 border-transparent hover:border-gold-500 hover:bg-gray-800 transition-colors text-gray-400 hover:text-white" onclick="ui.renderProductManagement()">Products Management</a>
                        <a href="#" class="block px-6 py-4 border-l-4 border-transparent hover:border-gold-500 hover:bg-gray-800 transition-colors text-gray-400 hover:text-white" onclick="ui.renderCategoryManagement()">Category Management</a>
                        <a href="#" class="block px-6 py-4 border-l-4 border-transparent hover:border-gold-500 hover:bg-gray-800 transition-colors text-gray-400 hover:text-white" onclick="ui.renderAdminManagement()">Admin Management</a>
                        <a href="#" class="block px-6 py-4 border-l-4 border-transparent hover:border-gold-500 hover:bg-gray-800 transition-colors text-gray-400 hover:text-white" onclick="ui.renderSettingsManagement()">Site Settings (CMS)</a>
                    </nav>
                </aside>

                <!-- Content -->
                <main class="flex-1 p-10 overflow-y-auto">
                    <h1 class="text-3xl brand-font text-dark-900 mb-10">Sales Overview</h1>
                    
                    <!-- Stats Grid -->
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
                        <div class="bg-white p-6 shadow-sm border-l-4 border-gold-500">
                            <p class="text-gray-400 text-xs uppercase tracking-widest mb-2">Daily Sales</p>
                            <h3 class="text-3xl font-bold text-dark-900">${this.formatCurrency(stats.daily.total)}</h3>
                            <p class="text-sm text-green-500 mt-2">+${stats.daily.count} orders today</p>
                        </div>
                        <div class="bg-white p-6 shadow-sm border-l-4 border-green-500">
                            <p class="text-gray-400 text-xs uppercase tracking-widest mb-2">Monthly Sales</p>
                            <h3 class="text-3xl font-bold text-dark-900">${this.formatCurrency(stats.monthly.total)}</h3>
                            <p class="text-sm text-gray-500 mt-2">${stats.monthly.count} orders this month</p>
                        </div>
                        <div class="bg-white p-6 shadow-sm border-l-4 border-blue-500">
                            <p class="text-gray-400 text-xs uppercase tracking-widest mb-2">Top Product</p>
                            <h3 class="text-xl font-bold text-dark-900 truncate">${stats.topProduct ? stats.topProduct.name : 'N/A'}</h3>
                            <p class="text-sm text-gray-500 mt-2">${stats.topProduct ? stats.topProduct.sales + ' sold' : '-'}</p>
                        </div>
                        <div class="bg-white p-6 shadow-sm border-l-4 border-purple-500">
                            <p class="text-gray-400 text-xs uppercase tracking-widest mb-2">Total Visitors</p>
                            <h3 class="text-3xl font-bold text-dark-900">${settings.visitorCount || 0}</h3>
                            <p class="text-sm text-gray-500 mt-2">All time views</p>
                        </div>
                    </div>

                    <!-- Recent Orders -->
                    <div class="bg-white shadow-sm p-8">
                         <h3 class="text-lg font-bold uppercase tracking-widest mb-6">Recent Orders</h3>
                         <div class="overflow-x-auto">
                            <table class="w-full text-left">
                                <thead class="border-b border-gray-100">
                                    <tr>
                                        <th class="pb-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Order ID</th>
                                        <th class="pb-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Customer</th>
                                        <th class="pb-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Contact</th>
                                        <th class="pb-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Items</th>
                                        <th class="pb-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Total</th>
                                        <th class="pb-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Date</th>
                                    </tr>
                                </thead>
                                <tbody class="text-sm text-gray-600">
                                    ${stats.recentOrders.length > 0 ? stats.recentOrders.map(o => `
                                        <tr class="border-b border-gray-50 hover:bg-gray-50">
                                            <td class="py-4 font-mono text-xs">${o.id}</td>
                                            <td class="py-4">${o.customer.firstName} ${o.customer.lastName}</td>
                                            <td class="py-4">Phone: ${o.customer.phone}<br/>WA: ${o.customer.whatsapp}</td>
                                            <td class="py-4">${o.items.map(i => i.name).join(', ')}</td>
                                            <td class="py-4 font-bold text-dark-900">${this.formatCurrency(o.total)}</td>
                                            <td class="py-4 text-xs text-gray-400">${new Date(o.date).toLocaleDateString()}</td>
                                        </tr>
                                    `).join('') : '<tr><td colspan="6" class="py-8 text-center text-gray-400">No orders yet.</td></tr>'}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </main>
            </div>
        `;
    }

    renderProductManagement() {
        const products = store.getProducts();
        this.app.innerHTML = `
             <div class="container mx-auto px-6 py-12">
                <div class="flex justify-between items-center mb-10">
                    <h1 class="text-3xl brand-font">Manage Products</h1>
                    <button onclick="app.navigate('admin')" class="text-gray-500 hover:text-dark-900 underline">Back to Dashboard</button>
                    <button onclick="ui.renderProductForm()" class="bg-gold-500 text-white px-6 py-2 uppercase text-xs font-bold tracking-widest hover:bg-dark-900 transition-colors">Add New Product</button>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    ${products.map(p => `
                        <div class="bg-white p-4 shadow-sm border border-gray-100 flex gap-4">
                            <img src="${p.image}" class="w-20 h-20 object-cover bg-gray-50">
                            <div class="flex-1">
                                <h4 class="font-bold text-dark-900">${p.name}</h4>
                                <p class="text-xs text-gray-500 mb-2">Qty: ${p.qty} | ${this.formatCurrency(p.price)}</p>
                                <div class="flex gap-2">
                                    <button onclick="ui.renderProductForm('${p.id}')" class="text-xs text-blue-500 hover:underline">Edit</button>
                                    <button onclick="store.deleteProduct('${p.id}'); ui.renderProductManagement()" class="text-xs text-red-500 hover:underline">Delete</button>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
             </div>
        `;
    }

    renderProductForm(productId = null) {
        const product = productId ? store.getProduct(productId) : {};
        this.app.innerHTML = `
            <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12">
                 <div class="bg-white p-10 shadow-lg max-w-2xl w-full">
                    <h2 class="text-2xl brand-font mb-6">${productId ? 'Edit Product' : 'Add New Product'}</h2>
                    <form onsubmit="app.handleProductSave(event, '${productId || ''}')" class="space-y-4">
                        <div class="grid grid-cols-2 gap-4">
                             <div>
                                <label class="block text-xs uppercase font-bold text-gray-500 mb-1">Product Name</label>
                                <input type="text" name="name" value="${product.name || ''}" required class="w-full border p-2">
                             </div>
                             <div>
                                <label class="block text-xs uppercase font-bold text-gray-500 mb-1">Category</label>
                                <select name="category" class="w-full border p-2">
                                    <option value="Lips" ${product.category === 'Lips' ? 'selected' : ''}>Lips</option>
                                    <option value="Face" ${product.category === 'Face' ? 'selected' : ''}>Face</option>
                                    <option value="Eyes" ${product.category === 'Eyes' ? 'selected' : ''}>Eyes</option>
                                    <option value="Skincare" ${product.category === 'Skincare' ? 'selected' : ''}>Skincare</option>
                                </select>
                             </div>
                        </div>
                        <div class="grid grid-cols-3 gap-4">
                             <div>
                                <label class="block text-xs uppercase font-bold text-gray-500 mb-1">Price (LKR)</label>
                                <input type="number" name="price" value="${product.price || ''}" required class="w-full border p-2">
                             </div>
                             <div>
                                <label class="block text-xs uppercase font-bold text-gray-500 mb-1">Quantity</label>
                                <input type="number" name="qty" value="${product.qty || ''}" required class="w-full border p-2">
                             </div>
                             <div>
                                <label class="block text-xs uppercase font-bold text-gray-500 mb-1">Image (Upload or URL)</label>
                                <div class="flex flex-col gap-2">
                                    <input type="text" name="image" placeholder="Image URL" value="${product.image || ''}" class="w-full border p-2 text-xs">
                                    <span class="text-xs text-center text-gray-400">- OR -</span>
                                    <input type="file" accept="image/*" class="w-full text-xs" onchange="app.handleFileUpload(this, 'product-image-preview')">
                                    <input type="hidden" id="product-image-preview">
                                </div>
                             </div>
                        </div>
                        <div>
                             <label class="block text-xs uppercase font-bold text-gray-500 mb-1">Description</label>
                             <textarea name="description" rows="3" class="w-full border p-2">${product.description || ''}</textarea>
                        </div>
                        <div class="flex justify-end gap-4 mt-6">
                            <button type="button" onclick="ui.renderProductManagement()" class="text-gray-500 uppercase text-xs font-bold tracking-widest px-6 py-2">Cancel</button>
                            <button type="submit" class="bg-gold-500 text-white px-8 py-2 uppercase text-xs font-bold tracking-widest hover:bg-dark-900 transition-colors">Save Product</button>
                        </div>
                    </form>
                 </div>
            </div>
        `;
    }

    renderCategoryManagement() {
        const categories = store.getCategories();
        this.app.innerHTML = `
             <div class="container mx-auto px-6 py-12">
                <div class="flex justify-between items-center mb-10">
                    <h1 class="text-3xl brand-font">Manage Categories</h1>
                    <button onclick="app.navigate('admin')" class="text-gray-500 hover:text-dark-900 underline">Back to Dashboard</button>
                    <button onclick="ui.renderCategoryForm()" class="bg-gold-500 text-white px-6 py-2 uppercase text-xs font-bold tracking-widest hover:bg-dark-900 transition-colors">Add Category</button>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    ${categories.map(c => `
                        <div class="relative h-64 group overflow-hidden shadow-lg">
                            <img src="${c.image}" class="w-full h-full object-cover">
                            <div class="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white">
                                <h3 class="text-2xl brand-font italic">${c.name}</h3>
                                <div class="mt-4 flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onclick="ui.renderCategoryForm('${c.id}')" class="bg-white text-dark-900 text-xs px-3 py-1 uppercase font-bold">Edit</button>
                                    <button onclick="if(confirm('Delete category?')) { const n = store.getCategories().filter(x=>x.id!=='${c.id}'); store.saveCategories(n); ui.renderCategoryManagement(); }" class="bg-red-500 text-white text-xs px-3 py-1 uppercase font-bold">Delete</button>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
             </div>
        `;
    }

    renderCategoryForm(catId = null) {
        const category = catId ? store.getCategories().find(c => c.id === catId) : {};
        this.app.innerHTML = `
            <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12">
                 <div class="bg-white p-10 shadow-lg max-w-md w-full">
                    <h2 class="text-2xl brand-font mb-6">${catId ? 'Edit Category' : 'Add Category'}</h2>
                    <form onsubmit="app.handleCategorySave(event, '${catId || ''}')" class="space-y-4">
                        <div>
                             <label class="block text-xs uppercase font-bold text-gray-500 mb-1">Category Name</label>
                             <input type="text" name="name" value="${category.name || ''}" required class="w-full border p-2">
                        </div>
                        <div>
                             <label class="block text-xs uppercase font-bold text-gray-500 mb-1">Image (Upload or URL)</label>
                             <div class="flex flex-col gap-2">
                                <input type="text" name="image" value="${category.image || ''}" placeholder="Image URL" class="w-full border p-2 text-xs">
                                <span class="text-xs text-center text-gray-400">- OR -</span>
                                <input type="file" accept="image/*" class="w-full text-xs" onchange="app.handleFileUpload(this, 'cat-image-preview')">
                                <input type="hidden" id="cat-image-preview">
                             </div>
                        </div>
                        <div class="flex justify-end gap-4 mt-6">
                            <button type="button" onclick="ui.renderCategoryManagement()" class="text-gray-500 uppercase text-xs font-bold tracking-widest px-6 py-2">Cancel</button>
                            <button type="submit" class="bg-gold-500 text-white px-8 py-2 uppercase text-xs font-bold tracking-widest hover:bg-dark-900 transition-colors">Save</button>
                        </div>
                    </form>
                 </div>
            </div>
        `;
    }

    renderAdminManagement() {
        const users = store.getUsers().filter(u => u.role === 'admin');
        this.app.innerHTML = `
             <div class="container mx-auto px-6 py-12">
                <div class="flex justify-between items-center mb-10">
                    <h1 class="text-3xl brand-font">Manage Admins</h1>
                    <button onclick="app.navigate('admin')" class="text-gray-500 hover:text-dark-900 underline">Back to Dashboard</button>
                    <button onclick="ui.renderAdminForm()" class="bg-gold-500 text-white px-6 py-2 uppercase text-xs font-bold tracking-widest hover:bg-dark-900 transition-colors">Add Admin</button>
                </div>
                 <div class="bg-white shadow-sm overflow-hidden">
                    <table class="w-full text-left">
                        <thead class="bg-gray-50 border-b border-gray-200">
                             <tr>
                                <th class="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Name</th>
                                <th class="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Email</th>
                                <th class="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100">
                            ${users.map(u => `
                                <tr class="hover:bg-gray-50">
                                    <td class="px-6 py-4">${u.name}</td>
                                    <td class="px-6 py-4 text-gray-500">${u.email}</td>
                                    <td class="px-6 py-4 flex gap-4">
                                        <button onclick="ui.renderAdminForm('${u.id}')" class="text-blue-500 text-xs font-bold uppercase hover:underline">Edit</button>
                                        ${u.id === store.getCurrentUser().id ?
                `<span class="text-gray-400 text-xs uppercase">(You)</span>` :
                `<button onclick="store.deleteAdmin('${u.id}'); ui.renderAdminManagement()" class="text-red-500 text-xs font-bold uppercase hover:underline">Delete</button>`
            }
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                 </div>
             </div>
        `;
    }

    renderAdminForm(adminId = null) {
        let admin = {};
        if (adminId) {
            admin = store.getUsers().find(u => u.id === adminId) || {};
        }

        this.app.innerHTML = `
            <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12">
                 <div class="bg-white p-10 shadow-lg max-w-md w-full">
                    <h2 class="text-2xl brand-font mb-6">${adminId ? 'Edit Admin' : 'Add New Admin'}</h2>
                    <form onsubmit="app.handleAdminSave(event, '${adminId || ''}')" class="space-y-4">
                        <div>
                             <label class="block text-xs uppercase font-bold text-gray-500 mb-1">Name</label>
                             <input type="text" name="name" value="${admin.name || ''}" required class="w-full border p-2">
                        </div>
                        <div>
                             <label class="block text-xs uppercase font-bold text-gray-500 mb-1">Email</label>
                             <input type="email" name="email" value="${admin.email || ''}" required class="w-full border p-2">
                        </div>
                        <div>
                             <label class="block text-xs uppercase font-bold text-gray-500 mb-1">Password ${adminId ? '(Leave blank to keep current)' : ''}</label>
                             <input type="password" name="password" ${!adminId ? 'required' : ''} class="w-full border p-2">
                        </div>
                        <div class="flex justify-end gap-4 mt-6">
                            <button type="button" onclick="ui.renderAdminManagement()" class="text-gray-500 uppercase text-xs font-bold tracking-widest px-6 py-2">Cancel</button>
                            <button type="submit" class="bg-gold-500 text-white px-8 py-2 uppercase text-xs font-bold tracking-widest hover:bg-dark-900 transition-colors">Save</button>
                        </div>
                    </form>
                 </div>
            </div>
        `;
    }

    renderSettingsManagement() {
        const settings = store.getSettings();
        this.app.innerHTML = `
             <div class="container mx-auto px-6 py-12">
                <div class="flex justify-between items-center mb-10">
                    <h1 class="text-3xl brand-font">Site Settings (CMS)</h1>
                    <button onclick="app.navigate('admin')" class="text-gray-500 hover:text-dark-900 underline">Back to Dashboard</button>
                </div>
                
                <form onsubmit="app.handleSettingsSave(event)" class="bg-white shadow-sm p-8 max-w-4xl mx-auto space-y-8">
                    
                    <!-- General Settings -->
                    <div>
                        <h3 class="text-lg font-bold uppercase tracking-widest mb-4 border-b pb-2">General</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label class="block text-xs uppercase font-bold text-gray-500 mb-1">Site Title</label>
                                <input type="text" name="siteTitle" value="${settings.siteTitle}" required class="w-full border p-2">
                            </div>
                            <div>
                                <label class="block text-xs uppercase font-bold text-gray-500 mb-1">Logo (Upload or URL)</label>
                                <div class="flex flex-col gap-2">
                                    <input type="text" name="logo" value="${settings.logo}" placeholder="Logo URL" class="w-full border p-2 text-xs">
                                    <span class="text-xs text-center text-gray-400">- OR -</span>
                                    <input type="file" accept="image/*" class="w-full text-xs" onchange="app.handleFileUpload(this, 'logo-preview')">
                                    <input type="hidden" id="logo-preview">
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Hero Section -->
                    <div>
                        <h3 class="text-lg font-bold uppercase tracking-widest mb-4 border-b pb-2">Hero Section</h3>
                        <div class="space-y-4">
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label class="block text-xs uppercase font-bold text-gray-500 mb-1">Main Heading</label>
                                    <input type="text" name="heroTitle" value="${settings.hero.title}" class="w-full border p-2">
                                </div>
                                <div>
                                    <label class="block text-xs uppercase font-bold text-gray-500 mb-1">Button Text</label>
                                    <input type="text" name="heroButtonText" value="${settings.hero.buttonText}" class="w-full border p-2">
                                </div>
                            </div>
                            <div>
                                <label class="block text-xs uppercase font-bold text-gray-500 mb-1">Subtitle</label>
                                <input type="text" name="heroSubtitle" value="${settings.hero.subtitle}" class="w-full border p-2">
                            </div>
                            <div>
                                <label class="block text-xs uppercase font-bold text-gray-500 mb-1">Hero Image (Upload or URL)</label>
                                <div class="flex flex-col gap-2">
                                    <input type="text" name="heroImage" value="${settings.hero.image}" placeholder="Image URL" class="w-full border p-2 text-xs">
                                     <span class="text-xs text-center text-gray-400">- OR -</span>
                                    <input type="file" accept="image/*" class="w-full text-xs" onchange="app.handleFileUpload(this, 'hero-image-preview')">
                                    <input type="hidden" id="hero-image-preview">
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Welcome Note -->
                    <div>
                         <h3 class="text-lg font-bold uppercase tracking-widest mb-4 border-b pb-2">Welcome Note</h3>
                         <div>
                            <label class="block text-xs uppercase font-bold text-gray-500 mb-1">Homepage Note</label>
                            <textarea name="welcomeNote" rows="2" class="w-full border p-2">${settings.welcomeNote || ''}</textarea>
                        </div>
                    </div>

                    <!-- Contact & Socials -->
                    <div>
                        <h3 class="text-lg font-bold uppercase tracking-widest mb-4 border-b pb-2">Contact & Socials</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                             <div>
                                <label class="block text-xs uppercase font-bold text-gray-500 mb-1">Phone</label>
                                <input type="text" name="contactPhone" value="${settings.contact.phone}" class="w-full border p-2">
                            </div>
                             <div>
                                <label class="block text-xs uppercase font-bold text-gray-500 mb-1">WhatsApp</label>
                                <input type="text" name="contactWhatsapp" value="${settings.contact.whatsapp}" class="w-full border p-2">
                            </div>
                             <div>
                                <label class="block text-xs uppercase font-bold text-gray-500 mb-1">Email</label>
                                <input type="text" name="contactEmail" value="${settings.contact.email}" class="w-full border p-2">
                            </div>
                             <div>
                                <label class="block text-xs uppercase font-bold text-gray-500 mb-1">Address</label>
                                <input type="text" name="contactAddress" value="${settings.contact.address}" class="w-full border p-2">
                            </div>
                        </div>
                        
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                             <div>
                                <label class="block text-xs uppercase font-bold text-gray-500 mb-1">Facebook URL</label>
                                <input type="text" name="socialFacebook" value="${settings.socials.facebook}" class="w-full border p-2">
                            </div>
                             <div>
                                <label class="block text-xs uppercase font-bold text-gray-500 mb-1">Instagram URL</label>
                                <input type="text" name="socialInstagram" value="${settings.socials.instagram}" class="w-full border p-2">
                            </div>
                             <div>
                                <label class="block text-xs uppercase font-bold text-gray-500 mb-1">TikTok URL</label>
                                <input type="text" name="socialTiktok" value="${settings.socials.tiktok}" class="w-full border p-2">
                            </div>
                        </div>
                    </div>

                    <button type="submit" class="w-full bg-gold-500 text-white py-4 uppercase tracking-widest font-bold hover:bg-dark-900 transition-colors">Save Settings</button>
                </form>
             </div>
        `;
    }

    getDashboardStats() {
        const orders = store.getOrders();
        const today = new Date().toDateString();
        const thisMonth = new Date().getMonth();

        const dailyOrders = orders.filter(o => new Date(o.date).toDateString() === today);
        const monthlyOrders = orders.filter(o => new Date(o.date).getMonth() === thisMonth);

        // Calculate top product
        const productSales = {};
        orders.forEach(o => {
            o.items.forEach(i => {
                productSales[i.name] = (productSales[i.name] || 0) + i.qty;
            });
        });
        let topProduct = null;
        let maxSales = 0;
        for (const [name, sales] of Object.entries(productSales)) {
            if (sales > maxSales) {
                maxSales = sales;
                topProduct = { name, sales };
            }
        }

        return {
            daily: {
                count: dailyOrders.length,
                total: dailyOrders.reduce((sum, o) => sum + o.total, 0)
            },
            monthly: {
                count: monthlyOrders.length,
                total: monthlyOrders.reduce((sum, o) => sum + o.total, 0)
            },
            topProduct,
            recentOrders: orders.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5)
        };
    }
}

const ui = new UIManager();
