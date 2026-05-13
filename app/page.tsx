import Link from "next/link";
import Image from "next/image";

export default function LandingPage() {
  return (
    <>
      <header>
        <div className="logo" style={{ cursor: "pointer" }}>Blink<span>_that</span></div>
        <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
          <Link href="/store" style={{ textDecoration: "none", fontWeight: "600", color: "var(--text-main)" }}>Store</Link>
          <a href="https://wa.me/917044436272" style={{ textDecoration: "none", fontWeight: "600", color: "var(--text-secondary)" }}>Support</a>
          <Link href="/store" style={{ background: "var(--brand-secondary)", color: "white", padding: "8px 16px", borderRadius: "100px", textDecoration: "none", fontWeight: "bold" }}>
            Shop Now
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="landing-hero">
        <div className="hero-container">
          <div className="hero-text-content">
            <h1 className="animate-fade-up">Tech Delivered.<br /><span className="gradient-text">Before You Blink.</span></h1>
            <p className="animate-fade-up delay-100">
              Skip the wait. Get the latest premium gadgets, laptops, and smart appliances delivered to your doorstep in 10 minutes flat.
            </p>
            <Link href="/store" className="cta-button animate-fade-up delay-200">
              Start Shopping Now <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>
          <div className="hero-visuals animate-fade-up delay-300">
            {/* These paths assume you have these images in your public folder */}
            <img src="/Assets/product1.png" alt="Premium Headphone" className="float-img-bg1 glass-card" style={{ borderRadius: '24px', padding: '10px' }} />
            <img src="/Assets/product24.png" alt="Smartphone" className="float-img-main" />
            <img src="/Assets/product21.png" alt="Smartwatch" className="float-img-bg2 glass-card" style={{ borderRadius: '24px', padding: '10px' }} />
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="stats-banner">
        <div className="stats-container">
          <div className="stat-item animate-fade-up delay-100">
            <h4>10m</h4>
            <p>Average Delivery Time</p>
          </div>
          <div className="stat-item animate-fade-up delay-200">
            <h4>15k+</h4>
            <p>Happy Customers</p>
          </div>
          <div className="stat-item animate-fade-up delay-300">
            <h4>100%</h4>
            <p>Genuine Products</p>
          </div>
          <div className="stat-item animate-fade-up delay-400">
            <h4>4.9/5</h4>
            <p>App Store Rating</p>
          </div>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section className="bento-section">
        <div className="section-header">
          <h2 className="animate-fade-up">Why choose Blink_that?</h2>
        </div>
        <div className="bento-grid">
          <div className="bento-card animate-fade-up delay-100">
            <i className="fa-solid fa-bolt bento-icon"></i>
            <h3>Lightning Fast</h3>
            <p>Our micro-fulfillment centers ensure your tech arrives while your coffee is still hot. 10 minutes, guaranteed.</p>
          </div>
          <div className="bento-card animate-fade-up delay-200" style={{ background: "linear-gradient(135deg, var(--brand-secondary) 0%, #22c55e 100%)", color: "white" }}>
            <i className="fa-solid fa-shield-halved bento-icon" style={{ color: "white" }}></i>
            <h3 style={{ color: "white" }}>100% Genuine</h3>
            <p style={{ color: "rgba(255,255,255,0.9)" }}>Direct partnerships with top brands. Every product is sealed and comes with an official manufacturer warranty.</p>
          </div>
          <div className="bento-card animate-fade-up delay-300">
            <i className="fa-solid fa-rotate-left bento-icon"></i>
            <h3>No-Hassle Returns</h3>
            <p>Didn't like it? Tap a button and our rider will pick it up in 10 minutes. Instant refund to your source account.</p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta">
        <h2 className="animate-fade-up">Ready to experience the future?</h2>
        <Link href="/store" className="cta-button" style={{ opacity: 1, marginTop: "20px" }}>
          Explore the Store <i className="fa-solid fa-cart-shopping"></i>
        </Link>
      </section>

      {/* Footer */}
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
    </>
  );
}
