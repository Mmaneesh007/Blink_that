"use client";

import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { products as localProducts } from "@/lib/products";
import Link from "next/link";

export default function Store() {
  const [products, setProducts] = useState<any[]>([]);
  const [cart, setCart] = useState<any[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    async function loadProducts() {
      try {
        const querySnapshot = await getDocs(collection(db, "products"));
        const items = querySnapshot.docs.map(doc => doc.data());
        if (items.length > 0) {
          setProducts(items);
        } else {
          setProducts(localProducts);
        }
      } catch (e) {
        console.error("Firebase unavailable, using local data:", e);
        setProducts(localProducts);
      }
    }
    loadProducts();

    const savedCart = localStorage.getItem('blink_cart');
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  const filteredProducts = products.filter(p => {
    if (filter !== "all" && p.category !== filter) return false;
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 2500);
  };

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      let newCart;
      if (existing) {
        newCart = prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      } else {
        newCart = [...prev, { ...product, quantity: 1 }];
      }
      localStorage.setItem('blink_cart', JSON.stringify(newCart));
      return newCart;
    });
    showToast(`${product.name} added to cart!`);
  };

  const updateQuantity = (id, change) => {
    setCart(prev => {
      const newCart = prev.map(item => {
        if (item.id === id) {
          const newQ = item.quantity + change;
          return newQ > 0 ? { ...item, quantity: newQ } : item;
        }
        return item;
      }).filter(item => item.quantity > 0);
      localStorage.setItem('blink_cart', JSON.stringify(newCart));
      return newCart;
    });
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <header>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <div className="logo">Blink<span>_that</span></div>
        </Link>
        <div className="search-container">
          <i className="fa-solid fa-magnifying-glass"></i>
          <input 
            type="text" 
            placeholder="Search gadgets, accessories..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="cart-icon" onClick={() => setIsCartOpen(true)}>
          <i className="fa-solid fa-cart-shopping"></i>
          <div className="cart-count">{cartCount}</div>
        </div>
      </header>

      <section className="hero-banner">
        <div className="hero-content">
          <h1>10-Minute Tech Delivery</h1>
          <p>Premium Gadgets & Appliances. Arriving before your coffee gets cold.</p>
          <div className="hero-badges">
            <span><i className="fa-solid fa-bolt"></i> Lightning Fast</span>
            <span><i className="fa-solid fa-shield-halved"></i> 100% Genuine</span>
          </div>
        </div>
      </section>

      <nav className="category-tabs">
        {[
          { id: "all", icon: "fa-border-all", label: "All Items" },
          { id: "speakers", icon: "fa-volume-high", label: "Speakers" },
          { id: "accessories", icon: "fa-headphones", label: "Accessories" },
          { id: "peripherals", icon: "fa-desktop", label: "Peripherals" },
          { id: "gadgets", icon: "fa-laptop", label: "Gadgets" },
          { id: "appliances", icon: "fa-blender", label: "Appliances" }
        ].map(tab => (
          <button 
            key={tab.id}
            className={`tab ${filter === tab.id ? "active" : ""}`}
            onClick={() => setFilter(tab.id)}
          >
            <i className={`fa-solid ${tab.icon}`}></i> {tab.label}
          </button>
        ))}
      </nav>

      <main>
        <section className="store-layout">
          <div className="product-grid">
            {filteredProducts.map(product => {
              const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
              return (
                <div className="product-card" key={product.id}>
                  <div className="product-badge">10 MINS</div>
                  <div className="product-discount">-{discount}%</div>
                  <div className="product-image-container" onClick={() => setSelectedProduct(product)} style={{ cursor: "pointer" }}>
                    <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
                  </div>
                  <div className="product-name" onClick={() => setSelectedProduct(product)} style={{ cursor: "pointer" }}>{product.name}</div>
                  <div className="price-tag">
                    <div className="price-box">
                      <div className="current">₹{product.price.toLocaleString('en-IN')}</div>
                      <div className="old">₹{product.mrp.toLocaleString('en-IN')}</div>
                    </div>
                    <button className="add-btn" onClick={() => addToCart(product)}>ADD</button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h2>Blink<span>_that</span></h2>
            <p>10-Minute Tech Delivery at your doorstep.</p>
          </div>
          <div className="footer-contact">
            <h3>Contact Us</h3>
            <p><i className="fa-solid fa-envelope"></i> <a href="mailto:maneeshsau2002@gmail.com">maneeshsau2002@gmail.com</a></p>
            <p><i className="fa-solid fa-phone"></i> <a href="tel:+917044436272">+91-7044436272</a></p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Blink_that. All rights reserved.</p>
        </div>
      </footer>

      <a href="https://wa.me/917044436272?text=I'd like to inquire about an order." className="whatsapp-float" target="_blank" rel="noreferrer">
        <i className="fa-brands fa-whatsapp"></i>
      </a>

      {/* Toast Notification */}
      {toast && (
        <div id="toast-container">
          <div className="toast">
            <i className="fa-solid fa-check-circle" style={{ color: "#22c55e" }}></i>
            <span>{toast}</span>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      <div className={`cart-drawer ${isCartOpen ? 'active' : ''}`}>
        <div className="cart-header">
          <h3>Your Selection</h3>
          <button className="close-btn" onClick={() => setIsCartOpen(false)} style={{ background: "none", border: "none", cursor: "pointer" }}>
            <i className="fa-solid fa-xmark" style={{ fontSize: "1.5rem" }}></i>
          </button>
        </div>
        <div className="cart-items">
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "2rem", color: "#94a3b8" }}>Your selection is empty</div>
          ) : (
            cart.map(item => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} style={{ width: "50px", height: "50px", objectFit: "contain" }} />
                <div className="cart-item-details" style={{ flex: 1 }}>
                  <h4 style={{ fontWeight: 700, fontSize: "0.85rem" }}>{item.name}</h4>
                  <div className="cart-item-price" style={{ fontSize: "0.8rem", color: "#64748b" }}>₹{item.price} x {item.quantity}</div>
                </div>
                <div style={{ fontWeight: 800 }}>₹{(item.price * item.quantity).toLocaleString('en-IN')}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#f1f5f9', borderRadius: '4px', padding: '4px 8px' }}>
                  <button onClick={() => updateQuantity(item.id, -1)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem', color: '#64748b' }}>-</button>
                  <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem', color: 'var(--brand-secondary)' }}>+</button>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="cart-footer">
          <div className="total-row">
            <span>Estimated Total</span>
            <span>₹{cartTotal.toLocaleString('en-IN')}</span>
          </div>
          <button className="checkout-btn" onClick={() => {
            if (cart.length === 0) return;
            const itemsStr = cart.map(i => `• ${i.name} (x${i.quantity}) - ₹${i.price * i.quantity}`).join('\n');
            const message = `Hello Blink_that! 👋\n\nI'd like to place a new order:\n\n${itemsStr}\n\n*Total Amount: ₹${cartTotal.toLocaleString('en-IN')}*\n\nPlease confirm availability.`;
            window.open(`https://wa.me/917044436272?text=${encodeURIComponent(message)}`, '_blank');
          }}>Finalize Order</button>
        </div>
      </div>

      {/* Product Details Modal */}
      {selectedProduct && (
        <div className="product-modal-overlay active" onClick={() => setSelectedProduct(null)}>
          <div className="product-modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <button className="back-btn" onClick={() => setSelectedProduct(null)}>
                <i className="fa-solid fa-arrow-left"></i> Back
              </button>
            </div>
            <img src={selectedProduct.image} alt={selectedProduct.name} className="modal-hero-img" />
            <div className="modal-body">
              <h2 className="modal-product-title">{selectedProduct.name}</h2>
              <div className="modal-price-row">
                <span className="current">₹{selectedProduct.price.toLocaleString('en-IN')}</span>
                <span className="old">₹{selectedProduct.mrp.toLocaleString('en-IN')}</span>
                <span className="discount">{Math.round(((selectedProduct.mrp - selectedProduct.price) / selectedProduct.mrp) * 100)}% OFF</span>
              </div>
              <div className="section-heading">Description</div>
              <p style={{ color: "var(--text-muted)", lineHeight: 1.6, fontSize: "0.95rem" }}>{selectedProduct.details.description}</p>
              
              <div className="section-heading">Specifications</div>
              <table className="specs-table">
                <tbody>
                  {Object.entries(selectedProduct.details.specs).map(([key, value]) => (
                    <tr key={key}>
                      <td>{key}</td>
                      <td>{String(value)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="section-heading">Policies</div>
              <div className="policy-grid">
                <div className="policy-card">
                  <i className="fa-solid fa-rotate-left"></i>
                  <div className="policy-text">
                    <h4>Return Policy</h4>
                    <p>{selectedProduct.details.returnPolicy}</p>
                  </div>
                </div>
                <div className="policy-card">
                  <i className="fa-solid fa-shield-halved"></i>
                  <div className="policy-text">
                    <h4>Warranty</h4>
                    <p>{selectedProduct.details.warranty}</p>
                  </div>
                </div>
              </div>
              <div style={{ height: "40px" }}></div>
            </div>
            <div className="modal-footer">
              <button className="modal-add-btn" onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }}>
                Add to Cart - ₹{selectedProduct.price.toLocaleString('en-IN')}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
