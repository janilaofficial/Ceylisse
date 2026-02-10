/**
 * Ceylisse Lanka - Main Application Logic
 * Controller bridging Store and UI
 */

class App {
    constructor() {
        this.currentView = 'home';
        this.init();
    }

    init() {
        // Initial Render
        this.navigate('home');
        ui.renderHeader(); // Initial header state
        ui.renderFooter();

        // Listen for cart updates to refresh header count
        window.addEventListener('cart-updated', () => {
            ui.renderHeader();
            // If cart sidebar is open, refresh it too
            if (!ui.cartSidebar.classList.contains('translate-x-full')) {
                ui.renderCartItems();
            }
        });
    }

    navigate(view, param = null, param2 = null) {
        this.currentView = view;
        window.scrollTo(0, 0);

        switch (view) {
            case 'home':
                ui.renderHome();
                break;
            case 'shop':
                ui.renderShop(param, param2); // param = category, param2 = search
                break;
            case 'product':
                ui.renderProductDetail(param); // param = product id
                break;
            case 'login':
                ui.renderAuth('login');
                break;
            case 'register':
                ui.renderAuth('register');
                break;
            case 'admin':
                ui.renderAdminDashboard();
                break;
            default:
                ui.renderHome();
        }
        ui.renderHeader(); // Re-render header to update active states or auth status
    }

    // --- Actions ---

    handleAuth(e, mode) {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;

        try {
            if (mode === 'login') {
                const user = store.login(email, password);
                if (user.role === 'admin') {
                    this.navigate('admin');
                } else {
                    this.navigate('home');
                }
            } else {
                const name = form.name.value;
                store.registerUser(name, email, password);
                store.login(email, password); // Auto login
                this.navigate('home');
            }
        } catch (err) {
            alert(err.message);
        }
    }

    handleCheckout(e) {
        e.preventDefault();
        const form = e.target;
        const customer = {
            firstName: form.firstName.value,
            lastName: form.lastName.value,
            phone: form.phone.value,
            whatsapp: form.whatsapp.value,
            address: form.address.value
        };

        const order = store.placeOrder(customer);
        if (order) {
            alert(`Order Placed Successfully! Order ID: ${order.id}`);
            this.navigate('home');
        } else {
            alert('Cart is empty!');
        }
    }

    // --- File Upload ---
    handleFileUpload(input, previewId) {
        const file = input.files[0];
        if (file) {
            ui.readFile(file).then(dataUrl => {
                document.getElementById(previewId).value = dataUrl;
                // Optional: Show a visual preview if you wanted to add an <img> tag for it
            }).catch(err => {
                console.error("Error reading file:", err);
                alert("Error uploading image");
            });
        }
    }

    handleProductSave(e, id) {
        e.preventDefault();
        const form = e.target;
        // Prioritize uploaded image (base64) over URL if present
        const image = document.getElementById('product-image-preview').value || form.image.value;

        const product = {
            id: id || null,
            name: form.name.value,
            category: form.category.value,
            price: parseFloat(form.price.value),
            qty: parseInt(form.qty.value),
            image: image,
            description: form.description.value
        };

        store.saveProduct(product);
        alert('Product Saved!');
        ui.renderProductManagement();
    }

    handleCategorySave(e, id) {
        e.preventDefault();
        const form = e.target;
        const cats = store.getCategories();
        const image = document.getElementById('cat-image-preview').value || form.image.value;

        const newCat = {
            id: id || 'c' + Date.now(),
            name: form.name.value,
            image: image
        };

        if (id) {
            const index = cats.findIndex(c => c.id === id);
            if (index >= 0) cats[index] = newCat;
        } else {
            cats.push(newCat);
        }

        store.saveCategories(cats);
        alert('Category Saved!');
        ui.renderCategoryManagement();
    }

    handleAdminSave(e, id) {
        e.preventDefault();
        const form = e.target;
        try {
            if (id) {
                store.updateAdmin(id, form.name.value, form.email.value, form.password.value);
                alert('Admin updated successfully');
            } else {
                store.addAdmin(form.name.value, form.email.value, form.password.value);
                alert('New Admin added successfully');
            }
            ui.renderAdminManagement();
        } catch (err) {
            alert(err.message);
        }
    }

    handleSettingsSave(e) {
        e.preventDefault();
        const form = e.target;
        const currentSettings = store.getSettings();

        // Helper to get value or keep existing
        const getValue = (name) => form[name].value;

        const newSettings = {
            ...currentSettings,
            siteTitle: getValue('siteTitle'),
            logo: document.getElementById('logo-preview').value || getValue('logo') || currentSettings.logo,
            hero: {
                title: getValue('heroTitle'),
                subtitle: getValue('heroSubtitle'),
                buttonText: getValue('heroButtonText'),
                image: document.getElementById('hero-image-preview').value || getValue('heroImage') || currentSettings.hero.image
            },
            contact: {
                phone: getValue('contactPhone'),
                whatsapp: getValue('contactWhatsapp'),
                email: getValue('contactEmail'),
                address: getValue('contactAddress')
            },
            socials: {
                facebook: getValue('socialFacebook'),
                instagram: getValue('socialInstagram'),
                tiktok: getValue('socialTiktok')
            },
            welcomeNote: getValue('welcomeNote')
        };

        store.saveSettings(newSettings);
        alert('Settings saved successfully!');
        location.reload();
    }
}

// Initialize App
const app = new App();

document.addEventListener('DOMContentLoaded', () => {
    // Visitor Tracking
    if (!sessionStorage.getItem('visited')) {
        store.incrementVisitorCount();
        sessionStorage.setItem('visited', 'true');
    }
});
