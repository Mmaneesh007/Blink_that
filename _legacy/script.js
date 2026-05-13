/**
 * Blink_that v3.0 - Senior Engineering Architecture
 * Modular State Management, Detailed Views & High-Performance UI Logic
 */

const standardReturn = "Only replacement of the item is permitted, within 7 days of purchase, if it is found to be physically damaged, faulty or incorrect. The item must be unused and in original condition.";

const Store = {
    products: [
        { 
            id: 1, name: "Hammer Portable Bluetooth Speaker", price: 1199, mrp: 2999, category: "speakers", image: "Assets/product1.png",
            details: {
                description: "The Hammer Drop 5W bluetooth wireless speaker is a versatile and powerful audio device designed to enhance your listening experience. Its 5-watt output ensures clear and dynamic sound, making it ideal for various audio needs, from music playback to podcasts and audiobooks. The bluetooth speaker is equipped with a 1200 mAh battery.",
                specs: { "Box Contents": "Speaker x 1, Charging cable x 1, Manual", "Connectivity": "Bluetooth v5.3", "Charging Time": "3 Hrs", "Water Resistant Rating": "IPX4", "Bluetooth Range": "10 m", "Battery": "1200 mAh", "Runtime": "32.0 Hrs", "Wattage": "5 W" },
                returnPolicy: standardReturn, warranty: "6 Months Brand Warranty"
            }
        },
        { 
            id: 2, name: "Portronics 20W HD Speaker", price: 1499, mrp: 3499, category: "speakers", image: "Assets/product2.png",
            details: {
                description: "Experience thumping bass and crystal-clear highs with the Portronics 20W HD Speaker. Built for the outdoors, it features a rugged design and massive battery life to keep the party going.",
                specs: { "Box Contents": "Speaker, Type-C Cable, User Manual", "Output": "20W RMS", "Bluetooth": "v5.0", "Battery": "2000 mAh", "Playtime": "Up to 10 Hrs", "IP Rating": "IPX5 Water Resistant" },
                returnPolicy: standardReturn, warranty: "1 Year Manufacturer Warranty"
            }
        },
        { 
            id: 3, name: "Zebronics RGB Multimedia Speakers", price: 549, mrp: 999, category: "speakers", image: "Assets/product3.png",
            details: {
                description: "Upgrade your desktop setup with Zebronics 2.0 channel multimedia speakers. Featuring dynamic RGB lighting and USB power, they are the perfect companion for your PC or laptop.",
                specs: { "Type": "2.0 Channel", "Power": "USB Powered", "Lighting": "RGB LED", "Output Power": "3W x 2", "Frequency": "100Hz-18kHz", "Connection": "3.5mm Aux" },
                returnPolicy: standardReturn, warranty: "1 Year Brand Warranty"
            }
        },
        { 
            id: 4, name: "4-Port High-Speed USB Hub", price: 399, mrp: 799, category: "accessories", image: "Assets/product4.png",
            details: {
                description: "Expand your device connectivity instantly. This 4-port USB hub supports ultra-fast data transfer speeds up to 5Gbps, allowing you to connect multiple peripherals without lag.",
                specs: { "Ports": "4 x USB 3.0", "Transfer Speed": "Up to 5 Gbps", "Material": "Aluminum Alloy", "Compatibility": "Windows, Mac, Linux", "Cable Length": "15 cm" },
                returnPolicy: standardReturn, warranty: "6 Months Replacement Warranty"
            }
        },
        { 
            id: 5, name: "Classic Wired Optical Mouse", price: 249, mrp: 499, category: "peripherals", image: "Assets/product5.png",
            details: {
                description: "A reliable, ergonomic wired mouse perfect for everyday tasks. Features a high-precision optical sensor and a comfortable grip for long hours of use.",
                specs: { "Sensor": "Optical", "DPI": "1000 DPI", "Buttons": "3 (Left, Right, Scroll)", "Interface": "USB 2.0", "Cable Length": "1.2 Meters" },
                returnPolicy: standardReturn, warranty: "1 Year Brand Warranty"
            }
        },
        { 
            id: 6, name: "Bombay Shaving Co. Trimmer", price: 949, mrp: 1499, category: "gadgets", image: "Assets/product6.png",
            details: {
                description: "Achieve the perfect stubble or a clean trim with this premium grooming tool. Features self-sharpening stainless steel blades and multiple length settings for ultimate precision.",
                specs: { "Blade Material": "Stainless Steel", "Runtime": "90 Minutes", "Charging Time": "1.5 Hours", "Length Settings": "40 Settings (0.5mm to 20mm)", "Washable": "Yes (Blades only)" },
                returnPolicy: "Non-returnable due to hygiene reasons. Replacement only for dead-on-arrival.", warranty: "2 Years Brand Warranty"
            }
        },
        { 
            id: 7, name: "Noise Wireless Over-Ear Headphones", price: 1799, mrp: 3999, category: "gadgets", image: "Assets/product7.png",
            details: {
                description: "Immerse yourself in music with Noise Over-Ear Headphones. Boasting 40mm drivers for punchy bass and up to 50 hours of playtime, these are your ultimate travel companions.",
                specs: { "Driver Size": "40mm", "Playtime": "Up to 50 Hours", "Charging": "Type-C Fast Charge", "Bluetooth": "v5.2", "Mic": "Built-in HD Mic", "Weight": "220g" },
                returnPolicy: standardReturn, warranty: "1 Year Brand Warranty"
            }
        },
        { 
            id: 8, name: "Premium Square Dial Smartwatch", price: 1999, mrp: 4999, category: "gadgets", image: "Assets/product8.png",
            details: {
                description: "Stay connected and track your health with this sleek smartwatch. Features Bluetooth calling, heart rate monitoring, SpO2 tracking, and a stunning HD display.",
                specs: { "Display": "1.8 inch HD IPS", "Calling": "Bluetooth Calling", "Health Tracking": "Heart Rate, SpO2, Sleep", "Sports Modes": "100+ Modes", "Battery Life": "Up to 7 Days", "Water Resistance": "IP68" },
                returnPolicy: standardReturn, warranty: "1 Year Brand Warranty"
            }
        },
        { 
            id: 9, name: "EvoFox Gaming RGB Mouse", price: 699, mrp: 1299, category: "peripherals", image: "Assets/product9.png",
            details: {
                description: "Dominate your games with the EvoFox Gaming Mouse. Features customizable RGB lighting, on-the-fly DPI switching, and a braided cable for maximum durability.",
                specs: { "Sensor": "Gaming Grade Optical", "DPI": "Up to 7200 DPI (Adjustable)", "Buttons": "7 Programmable Buttons", "Lighting": "7-Color Breathing RGB", "Cable": "1.5m Braided USB" },
                returnPolicy: standardReturn, warranty: "1 Year Brand Warranty"
            }
        },
        { 
            id: 10, name: "Apple iPhone 15 (128GB, White)", price: 69900, mrp: 79900, category: "gadgets", image: "Assets/product10.png",
            details: {
                description: "The iPhone 15 brings you the Dynamic Island, a 48MP Main camera, and USB-C—all in a durable color-infused glass and aluminum design.",
                specs: { "Display": "6.1-inch Super Retina XDR", "Processor": "A16 Bionic chip", "Camera": "48MP Main + 12MP Ultra Wide", "Storage": "128GB", "OS": "iOS 17", "Connector": "USB-C" },
                returnPolicy: "7 Days Replacement for manufacturing defects only. Device must not be activated.", warranty: "1 Year Apple India Warranty"
            }
        },
        { 
            id: 11, name: "Fujifilm Instax Mini 12 (Purple)", price: 6499, mrp: 7499, category: "gadgets", image: "Assets/product11.png",
            details: {
                description: "Capture joy instantly with the Instax Mini 12. Features automatic exposure and a built-in selfie mirror so every shot comes out perfectly lit and framed.",
                specs: { "Film Type": "Instax Mini Film", "Lens": "2 components, 2 elements", "Exposure": "Automatic", "Flash": "Constant firing flash", "Power": "2x AA-size alkaline batteries" },
                returnPolicy: standardReturn, warranty: "1 Year Brand Warranty"
            }
        },
        { 
            id: 12, name: "Portable Tripod with Phone Holder", price: 799, mrp: 1499, category: "accessories", image: "Assets/product12.png",
            details: {
                description: "A lightweight, sturdy aluminum tripod perfect for smartphones and lightweight cameras. Includes a universal phone mount and a Bluetooth remote shutter.",
                specs: { "Material": "Aluminum Alloy", "Max Height": "50 Inches", "Folded Height": "15 Inches", "Weight Capacity": "2.5 KG", "Accessories": "Phone Holder, Bluetooth Remote" },
                returnPolicy: standardReturn, warranty: "6 Months Replacement Warranty"
            }
        },
        { 
            id: 13, name: "Duracell AA Batteries (10 Pack)", price: 420, mrp: 450, category: "accessories", image: "Assets/product13.png",
            details: {
                description: "Power your everyday devices with Duracell Alkaline batteries. Guaranteed to last longer and hold power for up to 10 years in storage.",
                specs: { "Type": "Alkaline AA", "Voltage": "1.5V", "Pack Size": "10 Batteries", "Shelf Life": "10 Years", "Leakage Protection": "Yes" },
                returnPolicy: "Non-returnable item.", warranty: "No Warranty"
            }
        },
        { 
            id: 14, name: "Laptop Cooling Pad (Dual Fan)", price: 1199, mrp: 1999, category: "accessories", image: "Assets/product14.png",
            details: {
                description: "Keep your laptop running at optimal temperatures during heavy workloads or gaming. Features dual ultra-quiet 140mm fans with blue LED lighting.",
                specs: { "Fans": "2 x 140mm fans", "Speed": "1200 RPM", "Lighting": "Blue LED", "Material": "Metal Mesh + Plastic", "Compatibility": "Up to 15.6 inch Laptops" },
                returnPolicy: standardReturn, warranty: "1 Year Brand Warranty"
            }
        },
        { 
            id: 15, name: "Dell Wireless Keyboard & Mouse", price: 1499, mrp: 2499, category: "peripherals", image: "Assets/product15.png",
            details: {
                description: "Enhance your productivity with this reliable Dell wireless combo. Features a full-size keyboard with chiclet keys and a precise optical mouse.",
                specs: { "Connectivity": "2.4GHz Wireless USB Receiver", "Keyboard Type": "Full-size, Chiclet", "Mouse DPI": "1000 DPI", "Battery Life": "Up to 36 Months (Keyboard), 18 Months (Mouse)" },
                returnPolicy: standardReturn, warranty: "1 Year Dell India Warranty"
            }
        },
        { 
            id: 16, name: "Dyazo Slim Laptop Sleeve (Grey)", price: 599, mrp: 999, category: "accessories", image: "Assets/product16.png",
            details: {
                description: "Protect your laptop in style. This slim, water-resistant sleeve features a plush velvet interior to prevent scratches and an external pocket for accessories.",
                specs: { "Material": "Water-resistant Nylon", "Interior": "Soft Velvet lining", "Fit": "Laptops up to 15.6 inches", "Closure": "Smooth Zipper", "Pockets": "1 Main, 1 Front Zipper" },
                returnPolicy: standardReturn, warranty: "6 Months Manufacturing Warranty"
            }
        },
        { 
            id: 17, name: "Lenovo 27\" 100Hz IPS Monitor", price: 10999, mrp: 15999, category: "peripherals", image: "Assets/product17.png",
            details: {
                description: "Experience stunning visuals with this ultrathin Lenovo monitor. The 100Hz refresh rate and IPS panel ensure smooth, color-accurate performance for work and play.",
                specs: { "Screen Size": "27 Inches", "Panel Type": "IPS", "Resolution": "1920 x 1080 (FHD)", "Refresh Rate": "100Hz", "Response Time": "4ms", "Ports": "HDMI, VGA" },
                returnPolicy: standardReturn, warranty: "3 Years Lenovo Onsite Warranty"
            }
        },
        { 
            id: 18, name: "Philips Essential Air Fryer", price: 7499, mrp: 9999, category: "appliances", image: "Assets/product18.png",
            details: {
                description: "Enjoy healthy food that's crispy on the outside and tender on the inside, thanks to Rapid Air Technology. Fry, bake, grill, roast, and even reheat!",
                specs: { "Capacity": "4.1 Liters", "Technology": "Rapid Air Technology", "Power": "1400 Watts", "Controls": "Time and Temp Control dial", "Dishwasher Safe": "Yes (Removable parts)" },
                returnPolicy: standardReturn, warranty: "2 Years Worldwide Guarantee"
            }
        },
        { 
            id: 19, name: "Prestige Induction Cooktop", price: 2799, mrp: 3999, category: "appliances", image: "Assets/product19.png",
            details: {
                description: "Cook faster and safer with the Prestige Induction Cooktop. It comes with pre-programmed Indian menu options and an aerodynamic cooling system.",
                specs: { "Power": "1900 Watts", "Control": "Push Button", "Presets": "Indian Menu Options", "Safety": "Automatic Voltage Regulator, Anti-Magnetic Wall" },
                returnPolicy: standardReturn, warranty: "1 Year Prestige Warranty"
            }
        },
        { 
            id: 20, name: "JBL Flip Bluetooth Speaker", price: 7999, mrp: 9999, category: "speakers", image: "Assets/product20.png",
            details: {
                description: "Take your tunes on the go with the powerful JBL Flip. Experience JBL Signature Sound in a rugged, IPX7 waterproof design that lasts up to 12 hours.",
                specs: { "Output Power": "20W RMS", "Playtime": "Up to 12 Hours", "Waterproof": "IPX7 Rating", "Bluetooth": "v4.2", "Features": "JBL PartyBoost compatible" },
                returnPolicy: standardReturn, warranty: "1 Year Manufacturer Warranty"
            }
        },
        { 
            id: 21, name: "Lenovo IdeaPad 2-in-1 Laptop", price: 65990, mrp: 85990, category: "gadgets", image: "Assets/product21.png",
            details: {
                description: "Boost your productivity with the new Lenovo IdeaPad. Featuring a 360-degree hinge, an Intel Core i5 processor, and an included stylus for ultimate creative freedom.",
                specs: { "Processor": "Intel Core i5 13420H", "Display": "14-inch FHD Touchscreen", "RAM/Storage": "16GB RAM / 512GB SSD", "Features": "Includes Active Pen, Eyesafe Certified", "Form Factor": "2-in-1 Convertible" },
                returnPolicy: "7 Days Replacement for dead-on-arrival or manufacturing defects.", warranty: "1 Year Onsite Warranty"
            }
        },
        { 
            id: 22, name: "ASUS ROG 31.5\" 4K OLED Monitor", price: 105999, mrp: 135999, category: "peripherals", image: "Assets/product22.png",
            details: {
                description: "Experience the pinnacle of gaming visuals with this massive 31.5-inch 4K OLED display. With an ultra-fast 240Hz refresh rate and 0.03ms response time, every frame is flawless.",
                specs: { "Resolution": "4K UHD (3840 x 2160)", "Panel Type": "OLED", "Refresh Rate": "240Hz", "Response Time": "0.03ms", "Features": "Custom Heatsink, 90W USB Type-C PD" },
                returnPolicy: "7 Days Replacement.", warranty: "3 Years Brand Warranty"
            }
        },
        { 
            id: 23, name: "Portable Wireless Juicer Cup", price: 999, mrp: 1999, category: "appliances", image: "Assets/product23.png",
            details: {
                description: "Blend your favorite smoothies on the go! This wireless, portable juicer features a powerful hexa-blade system and a high-capacity battery that can squeeze up to 8 cups per charge.",
                specs: { "Capacity": "400ml", "Blades": "6-Leaf Stainless Steel", "Battery": "Rechargeable via USB-C", "Yield": "Up to 8 cups per charge", "Portability": "Wireless & Lightweight" },
                returnPolicy: standardReturn, warranty: "6 Months Replacement Warranty"
            }
        },
        { 
            id: 24, name: "Glun Digital Luggage Scale", price: 349, mrp: 999, category: "accessories", image: "Assets/product24.png",
            details: {
                description: "Never pay overweight baggage fees again. This highly accurate digital luggage scale can weigh up to 50kg and features a strong steel hook for easy lifting.",
                specs: { "Max Capacity": "50 KG", "Accuracy": "10g precision", "Display": "LCD with Backlight", "Power": "CR2032 Battery", "Material": "ABS Plastic + Stainless Steel" },
                returnPolicy: standardReturn, warranty: "6 Months Brand Warranty"
            }
        },
        { 
            id: 25, name: "Destinio Universal Travel Adapter", price: 699, mrp: 1499, category: "accessories", image: "Assets/product25.png",
            details: {
                description: "Your perfect travel companion. This universal adapter supports outlets in over 150 countries, ensuring your devices stay powered up anywhere in the world.",
                specs: { "Compatibility": "US/EU/UK/AUS/Asia", "Voltage": "100-250V AC", "Max Load": "10A", "Features": "Built-in Surge Protector", "Material": "Fire-retardant PC" },
                returnPolicy: standardReturn, warranty: "1 Year Replacement Warranty"
            }
        },
        { 
            id: 26, name: "Milton 1500W Electric Kettle", price: 849, mrp: 1599, category: "appliances", image: "Assets/product26.png",
            details: {
                description: "Boil water in minutes with the Milton 1500W electric kettle. Designed with a premium stainless steel body and a cool-touch handle for maximum safety.",
                specs: { "Power": "1500 Watts", "Capacity": "1.5 Liters", "Material": "Stainless Steel", "Safety": "Auto Shut-off, Dry Boil Protection", "Handle": "Cool-Touch Ergonomic Handle" },
                returnPolicy: standardReturn, warranty: "1 Year Manufacturer Warranty"
            }
        },
        { 
            id: 27, name: "Cello Mixer Grinder (3 Jars)", price: 1899, mrp: 3499, category: "appliances", image: "Assets/product27.png",
            details: {
                description: "Grind, blend, and mix with ease using the Cello Mixer Grinder. It comes with 3 durable stainless steel jars and a powerful motor designed to handle tough ingredients.",
                specs: { "Motor": "500W High Torque", "Jars": "3 Stainless Steel Jars", "Speed Control": "3 Speeds + Pulse", "Blades": "Razor Sharp SS Blades", "Body Material": "Shock-proof ABS" },
                returnPolicy: standardReturn, warranty: "2 Years Motor Warranty"
            }
        },
        { 
            id: 28, name: "Bajaj Glide Steam Iron", price: 899, mrp: 1499, category: "appliances", image: "Assets/product28.png",
            details: {
                description: "Remove stubborn creases effortlessly with the Bajaj Glide Steam Iron. Featuring a non-stick soleplate and powerful steam bursts for crisp, wrinkle-free clothes.",
                specs: { "Power": "1250 Watts", "Soleplate": "Non-Stick Coated", "Steam Features": "Continuous Steam, Steam Burst, Spray", "Tank Capacity": "200ml", "Cord": "360-degree swivel" },
                returnPolicy: standardReturn, warranty: "2 Years Brand Warranty"
            }
        },
        { 
            id: 29, name: "LG Side-by-Side Refrigerator", price: 84990, mrp: 119990, category: "appliances", image: "Assets/product29.png",
            details: {
                description: "Upgrade your kitchen with this premium LG Side-by-Side Refrigerator. Experience superior cooling with Multi Air Flow technology and a Smart Inverter Compressor.",
                specs: { "Capacity": "655 Liters", "Compressor": "Smart Inverter Compressor", "Features": "Express Freezing, Multi Digital Sensors", "Cooling": "Multi Air Flow System", "Defrost": "Frost Free" },
                returnPolicy: "Replacement within 7 days for manufacturing defects.", warranty: "10 Years Compressor Warranty"
            }
        }
    ],
    cart: JSON.parse(localStorage.getItem('blink_cart')) || [],
    whatsappNumber: "917044436272",
    currentFilter: "all"
};

const App = {
    init() {
        this.renderProducts();
        this.updateCartUI();
        this.setupEventListeners();
    },

    setupEventListeners() {
        // Debounced Search
        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('input', this.debounce(() => {
            this.renderProducts(searchInput.value);
        }, 300));

        // Category Filtering
        document.querySelectorAll('.tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
                e.target.classList.add('active');
                Store.currentFilter = e.target.dataset.category;
                this.renderProducts(searchInput.value);
            });
        });

        // Close Modal on Esc key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.closeProductDetails();
        });
    },

    // --- Core Logic ---

    renderProducts(searchTerm = "") {
        const container = document.getElementById('productGrid');
        let filtered = Store.products;

        if (Store.currentFilter !== "all") {
            filtered = filtered.filter(p => p.category === Store.currentFilter);
        }

        if (searchTerm) {
            filtered = filtered.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
        }

        if (filtered.length === 0) {
            container.innerHTML = `<div class="empty-state">No products found for this criteria.</div>`;
            return;
        }

        container.innerHTML = filtered.map(product => {
            const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
            return `
            <div class="product-card">
                <div class="product-badge">10 MINS</div>
                <div class="product-discount">-${discount}%</div>
                <div class="product-image-container" onclick="App.openProductDetails(${product.id})" style="cursor:pointer;">
                    <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
                </div>
                <div class="product-name" onclick="App.openProductDetails(${product.id})" style="cursor:pointer;">${product.name}</div>
                <div class="price-tag">
                    <div class="price-box">
                        <div class="current">₹${product.price.toLocaleString('en-IN')}</div>
                        <div class="old">₹${product.mrp.toLocaleString('en-IN')}</div>
                    </div>
                    <button class="add-btn" onclick="App.handleAddToCart(event, ${product.id})">ADD</button>
                </div>
            </div>
            `;
        }).join('');
    },

    // --- Product Details Modal Logic ---

    openProductDetails(id) {
        const product = Store.products.find(p => p.id === id);
        if (!product) return;

        const discountPercent = Math.round(((product.mrp - product.price) / product.mrp) * 100);

        const specsHtml = Object.entries(product.details.specs).map(([key, value]) => `
            <tr>
                <td>${key}</td>
                <td>${value}</td>
            </tr>
        `).join('');

        const modalContent = `
            <div class="modal-header">
                <button class="back-btn" onclick="App.closeProductDetails()">
                    <i class="fa-solid fa-arrow-left"></i> Back
                </button>
            </div>
            
            <img src="${product.image}" alt="${product.name}" class="modal-hero-img">
            
            <div class="modal-body">
                <h2 class="modal-product-title">${product.name}</h2>
                
                <div class="modal-price-row">
                    <span class="current">₹${product.price.toLocaleString('en-IN')}</span>
                    <span class="old">₹${product.mrp.toLocaleString('en-IN')}</span>
                    <span class="discount">${discountPercent}% OFF</span>
                </div>

                <div class="section-heading">Description</div>
                <p style="color: var(--text-muted); line-height: 1.6; font-size: 0.95rem;">${product.details.description}</p>

                <div class="section-heading">Specifications</div>
                <table class="spec-table">
                    <tbody>${specsHtml}</tbody>
                </table>

                <div class="section-heading">Warranty & Support</div>
                
                <div class="policy-card">
                    <i class="fa-solid fa-shield-halved"></i>
                    <div class="policy-text">
                        <h4>Brand Warranty</h4>
                        <p>${product.details.warranty}</p>
                    </div>
                </div>

                <div class="policy-card">
                    <i class="fa-solid fa-rotate-left"></i>
                    <div class="policy-text">
                        <h4>Return Policy</h4>
                        <p>${product.details.returnPolicy}</p>
                    </div>
                </div>
                <!-- Extra space for sticky footer -->
                <div style="height: 40px;"></div> 
            </div>

            <div class="modal-footer">
                <button class="modal-add-btn" onclick="App.handleAddToCart(event, ${product.id}); App.closeProductDetails();">
                    Add to Cart - ₹${product.price.toLocaleString('en-IN')}
                </button>
            </div>
        `;

        const modalOverlay = document.getElementById('productModalOverlay');
        const modalContentEl = document.getElementById('productModalContent');
        
        modalContentEl.innerHTML = modalContent;
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    },

    closeProductDetails(event) {
        // If event is passed, check if we clicked outside the content box
        if (event && event.target !== document.getElementById('productModalOverlay')) return;
        
        document.getElementById('productModalOverlay').classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    },

    // --- Cart & Actions ---

    handleAddToCart(event, productId) {
        event.stopPropagation(); // Prevent modal from opening if ADD clicked
        const product = Store.products.find(p => p.id === productId);
        const existing = Store.cart.find(item => item.id === productId);

        if (existing) {
            existing.quantity += 1;
        } else {
            Store.cart.push({ ...product, quantity: 1 });
        }

        localStorage.setItem('blink_cart', JSON.stringify(Store.cart));
        this.updateCartUI();
        this.showToast(`${product.name} added to cart!`);
        
        // Only fly if it's not from the modal (modal covers the cart icon)
        if (!document.getElementById('productModalOverlay').classList.contains('active')) {
             this.animateToCart(event.target);
        }
    },

    updateCartUI() {
        const countEl = document.getElementById('cartCount');
        const listEl = document.getElementById('cartItemsList');
        const totalEl = document.getElementById('grandTotal');

        const totalItems = Store.cart.reduce((sum, item) => sum + item.quantity, 0);
        countEl.innerText = totalItems;

        if (Store.cart.length === 0) {
            listEl.innerHTML = `<div style="text-align:center; padding:2rem; color:#94a3b8;">Your selection is empty</div>`;
            totalEl.innerText = "₹0";
            return;
        }

        listEl.innerHTML = Store.cart.map(item => `
            <div class="cart-item">
                <div style="display:flex; gap:12px; align-items:center;">
                    <img src="${item.image}" style="width:50px; height:50px; object-fit:contain;">
                    <div style="flex:1">
                        <div style="font-weight:700; font-size:0.85rem">${item.name}</div>
                        <div style="font-size:0.8rem; color:#64748b">₹${item.price} x ${item.quantity}</div>
                    </div>
                    <div style="font-weight:800">₹${item.price * item.quantity}</div>
                    <button onclick="App.removeItem(${item.id})" style="border:none; background:none; color:#ef4444; cursor:pointer;">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            </div>
        `).join('');

        const grandTotal = Store.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        totalEl.innerText = `₹${grandTotal.toLocaleString('en-IN')}`;
    },

    removeItem(id) {
        Store.cart = Store.cart.filter(item => item.id !== id);
        localStorage.setItem('blink_cart', JSON.stringify(Store.cart));
        this.updateCartUI();
    },

    animateToCart(button) {
        const cartIcon = document.querySelector('.cart-icon');
        const btnRect = button.getBoundingClientRect();
        const cartRect = cartIcon.getBoundingClientRect();

        const flyer = document.createElement('div');
        flyer.className = 'fly-item';
        flyer.style.top = `${btnRect.top}px`;
        flyer.style.left = `${btnRect.left}px`;
        flyer.style.backgroundColor = 'var(--brand-secondary)';
        document.body.appendChild(flyer);

        setTimeout(() => {
            flyer.style.top = `${cartRect.top}px`;
            flyer.style.left = `${cartRect.left}px`;
            flyer.style.width = '10px';
            flyer.style.height = '10px';
            flyer.style.opacity = '0';
        }, 50);

        setTimeout(() => flyer.remove(), 800);
    },

    showToast(message) {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<i class="fa-solid fa-check-circle" style="color:#22c55e"></i> <span>${message}</span>`;
        container.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    },

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    toggleCart() {
        document.getElementById('cartDrawer').classList.toggle('active');
    },

    checkout() {
        if (Store.cart.length === 0) return;

        const itemsStr = Store.cart.map(item => `• ${item.name} (x${item.quantity}) - ₹${item.price * item.quantity}`).join('\n');
        const total = Store.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        const message = `Hello Blink_that! 👋\n\nI'd like to place a new order:\n\n${itemsStr}\n\n*Total Amount: ₹${total.toLocaleString('en-IN')}*\n\nPlease confirm availability.`;
        const url = `https://wa.me/${Store.whatsappNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    }
};

// Start the engine
document.addEventListener('DOMContentLoaded', () => App.init());
