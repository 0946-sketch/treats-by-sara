import { useState, useEffect } from 'react'
import './App.css'
import cinnamon1 from './assets/cinnamon-1.png'
import cinnamon2 from './assets/cinnamon-2.png'
import cinnamon3 from './assets/cinnamon-3.png'
import brownie1 from './assets/brownie-1.png'
import brownie2 from './assets/brownie-2.png'
import brownie3 from './assets/brownie-3.png'

function Carousel({ images, badge }) {
  const [current, setCurrent] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % images.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [images.length])
  return (
    <div className="carousel-wrap">
      <img src={images[current]} alt="product" className="carousel-img" />
      <div className="menu-badge">{badge}</div>
      <div className="carousel-dots">
        {images.map((_, i) => (
          <span key={i} className={`dot ${i === current ? 'active' : ''}`} onClick={() => setCurrent(i)} />
        ))}
      </div>
    </div>
  )
}

function App() {
  return (
    <>
      <nav>
        <div className="nav-logo">Treats by Sara</div>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#menu">Menu</a></li>
          <li><a href="#reviews">Reviews</a></li>
          <li><a href="#contact">Order Now</a></li>
        </ul>
      </nav>

      <section className="hero">
        <div className="hero-badge">✦ Homemade with love in Hyderabad</div>
        <h1>Every bite is a<br /><em>little celebration</em></h1>
        <p>Freshly baked cinnamon rolls & brownies — made to order with premium ingredients. Place your order one day in advance for fresh delivery.</p>
        <div className="btns">
          <a href="#contact" className="btn">Order via Instagram</a>
          <a href="#menu" className="btn btn-outline">See Menu</a>
        </div>
        <div className="hero-imgs">
          <div className="hero-img-card"><img src={cinnamon1} alt="Cinnamon Rolls" /></div>
          <div className="hero-img-card"><img src={brownie1} alt="Brownies" /></div>
        </div>
      </section>

      <section id="about">
        <div className="container">
          <div className="about-grid">
            <div>
              <div className="about-img-box" style={{padding:0, overflow:'hidden', background:'linear-gradient(160deg,#FDE8EE 0%,#FDF6F0 60%,#FFF5E4 100%)'}}>
                <svg viewBox="0 0 320 380" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" style={{display:'block'}}>
                  <ellipse cx="160" cy="340" rx="110" ry="38" fill="#f2a7b830"/>
                  <path d="M105 230 Q100 310 108 355 L212 355 Q220 310 215 230 Z" fill="#fff5f7" stroke="#f2a7b8" strokeWidth="1.2"/>
                  <rect x="130" y="190" width="60" height="62" rx="8" fill="#fff5f7" stroke="#f2a7b8" strokeWidth="1.2"/>
                  <path d="M130 198 Q160 182 190 198" fill="none" stroke="#f2a7b8" strokeWidth="1.4"/>
                  <path d="M105 240 Q80 245 72 265" fill="none" stroke="#f2a7b8" strokeWidth="1.4" strokeLinecap="round"/>
                  <path d="M215 240 Q240 245 248 265" fill="none" stroke="#f2a7b8" strokeWidth="1.4" strokeLinecap="round"/>
                  <rect x="138" y="275" width="44" height="34" rx="6" fill="none" stroke="#f2a7b8" strokeWidth="1"/>
                  <path d="M148 288 L172 288 M160 282 L160 306" fill="none" stroke="#f2a7b840" strokeWidth="1"/>
                  <path d="M105 230 Q90 225 82 215 L78 355 L108 355 Z" fill="#C0586E22"/>
                  <path d="M215 230 Q230 225 238 215 L242 355 L212 355 Z" fill="#C0586E22"/>
                  <rect x="148" y="158" width="24" height="36" rx="10" fill="#f5c5a3"/>
                  <ellipse cx="160" cy="140" rx="46" ry="50" fill="#f5c5a3"/>
                  <ellipse cx="160" cy="128" rx="49" ry="52" fill="#3B1F1F"/>
                  <ellipse cx="160" cy="140" rx="43" ry="47" fill="#f5c5a3"/>
                  <ellipse cx="160" cy="94" rx="22" ry="18" fill="#3B1F1F"/>
                  <ellipse cx="160" cy="94" rx="16" ry="12" fill="#5a2d2d"/>
                  <path d="M148 90 Q160 82 172 90" fill="none" stroke="#3B1F1F" strokeWidth="1.5"/>
                  <path d="M117 130 Q112 110 122 95 Q130 88 140 92" fill="#3B1F1F"/>
                  <path d="M203 130 Q208 110 198 95 Q190 88 180 92" fill="#3B1F1F"/>
                  <ellipse cx="117" cy="142" rx="8" ry="10" fill="#f5c5a3"/>
                  <ellipse cx="203" cy="142" rx="8" ry="10" fill="#f5c5a3"/>
                  <ellipse cx="145" cy="138" rx="6" ry="7" fill="white"/>
                  <ellipse cx="175" cy="138" rx="6" ry="7" fill="white"/>
                  <ellipse cx="146" cy="139" rx="4" ry="4.5" fill="#3B1F1F"/>
                  <ellipse cx="176" cy="139" rx="4" ry="4.5" fill="#3B1F1F"/>
                  <circle cx="148" cy="137" r="1.2" fill="white"/>
                  <circle cx="178" cy="137" r="1.2" fill="white"/>
                  <path d="M138 128 Q145 124 152 127" fill="none" stroke="#3B1F1F" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M168 127 Q175 124 182 128" fill="none" stroke="#3B1F1F" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M157 148 Q160 155 163 148" fill="none" stroke="#e8a882" strokeWidth="1.2" strokeLinecap="round"/>
                  <path d="M147 160 Q160 170 173 160" fill="none" stroke="#C0586E" strokeWidth="1.8" strokeLinecap="round"/>
                  <ellipse cx="133" cy="155" rx="10" ry="6" fill="#f2a7b850"/>
                  <ellipse cx="187" cy="155" rx="10" ry="6" fill="#f2a7b850"/>
                  <rect x="128" y="70" width="64" height="28" rx="5" fill="white" stroke="#f2d0d8" strokeWidth="1"/>
                  <rect x="120" y="95" width="80" height="10" rx="3" fill="white" stroke="#f2d0d8" strokeWidth="1"/>
                  <ellipse cx="160" cy="68" rx="30" ry="20" fill="white" stroke="#f2d0d8" strokeWidth="1"/>
                  <path d="M132 82 L188 82" stroke="#f2d0d8" strokeWidth="0.8"/>
                  <path d="M105 215 Q72 230 62 275 Q60 295 78 300 Q92 304 98 285 Q104 265 115 250" fill="#f5c5a3" stroke="#e8a882" strokeWidth="0.8"/>
                  <ellipse cx="62" cy="302" rx="26" ry="10" fill="#FDE8EE" stroke="#f2a7b8" strokeWidth="1.2"/>
                  <path d="M36 302 Q38 328 62 332 Q86 328 88 302" fill="#FDE8EE" stroke="#f2a7b8" strokeWidth="1.2"/>
                  <path d="M52 308 Q62 304 72 308 Q65 315 55 313 Q58 308 62 307" fill="none" stroke="#C0586E" strokeWidth="1" strokeLinecap="round"/>
                  <path d="M215 215 Q248 230 258 270 Q262 290 246 296 Q232 300 226 282 Q220 262 209 248" fill="#f5c5a3" stroke="#e8a882" strokeWidth="0.8"/>
                  <path d="M258 270 L272 240" fill="none" stroke="#C0586E" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M272 240 Q278 228 276 220 Q271 228 272 240" fill="none" stroke="#C0586E" strokeWidth="1.2" strokeLinecap="round"/>
                  <path d="M272 240 Q268 226 264 220 Q266 229 272 240" fill="none" stroke="#C0586E" strokeWidth="1.2" strokeLinecap="round"/>
                  <path d="M272 240 Q280 232 282 224 Q276 231 272 240" fill="none" stroke="#C0586E" strokeWidth="1.2" strokeLinecap="round"/>
                  <path d="M82 175 Q84 170 88 175 Q92 170 94 175 Q94 180 88 186 Q82 180 82 175Z" fill="#f2a7b8" opacity="0.7"/>
                  <path d="M230 160 Q231 157 234 160 Q237 157 238 160 Q238 164 234 168 Q230 164 230 160Z" fill="#f2a7b8" opacity="0.5"/>
                  <path d="M268 195 Q269 193 271 195 Q273 193 274 195 Q274 198 271 201 Q268 198 268 195Z" fill="#C0586E" opacity="0.4"/>
                  <path d="M244 148 L245 142 L246 148 L252 149 L246 150 L245 156 L244 150 L238 149 Z" fill="#f2a7b8" opacity="0.6"/>
                  <path d="M72 210 L73 206 L74 210 L78 211 L74 212 L73 216 L72 212 L68 211 Z" fill="#C0586E" opacity="0.5"/>
                </svg>
              </div>
              <div className="about-tag"><em>Sara</em><span>Baker & Founder</span></div>
            </div>
            <div>
              <p className="section-label">Our Story</p>
              <h2 className="section-title">Baked fresh, made with heart</h2>
              <p className="section-sub">What started as a passion for baking in a home kitchen grew into something truly special. Sara believes every treat should taste like it was made just for you — because it was.</p>
              <p className="section-sub" style={{marginTop:'1rem'}}>From gooey Nutella brownies to pillowy cinnamon rolls dripping with cream cheese frosting — every order is made fresh from scratch with premium ingredients. Based in Hyderabad, delivering happiness city-wide.</p>
              <div className="about-stats">
                <div className="stat"><div className="stat-num">200+</div><div className="stat-label">Happy Customers</div></div>
                <div className="stat"><div className="stat-num">100%</div><div className="stat-label">Homemade</div></div>
                <div className="stat"><div className="stat-num">5★</div><div className="stat-label">Rated</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="menu-section">
        <div className="container">
          <p className="section-label">What We Make</p>
          <h2 className="section-title">Two things, done perfectly</h2>
          <p className="section-sub">Made fresh to order. Place your order at least one day in advance for next-day delivery.</p>
          <div className="menu-grid">
            <div className="menu-card">
              <Carousel images={[cinnamon1, cinnamon2, cinnamon3]} badge="Fan Favourite" />
             
              <div className="menu-body">
                <div className="menu-desc">Pillowy, pull-apart rolls swirled with warm cinnamon sugar and generously topped with a dreamy cream cheese glaze.</div>
                <div className="price-section-title">Pricing</div>
                <table className="price-table">
                  <tbody>
                    <tr><td>Box of 2</td><td>₹250</td></tr>
                    <tr><td>Box of 4</td><td>₹420</td></tr>
                    <tr><td>Box of 6</td><td>₹550</td></tr>
                    <tr className="addon-row"><td>+ Extra cream cheese frosting</td><td>₹45</td></tr>
                  </tbody>
                </table>
                <div className="note-pill">🕐 Order one day prior for fresh delivery</div>
              </div>
            </div>
            <div className="menu-card">
              <Carousel images={[brownie1, brownie2, brownie3]} badge="Bestseller" />
              
              <div className="menu-body">
                <div className="menu-desc">Rich, gooey & freshly baked with premium ingredients. Choose your favourite or go for the Assorted Box — perfect for gifting!</div>
                <div className="price-section-title">Fudge Brownies</div>
                <table className="price-table">
                  <tbody>
                    <tr><td>6 pieces</td><td>₹450</td></tr>
                    <tr><td>9 pieces</td><td>₹550</td></tr>
                  </tbody>
                </table>
                <hr className="price-divider"/>
                <div className="price-section-title">Nutella Brownies</div>
                <table className="price-table">
                  <tbody>
                    <tr><td>6 pieces</td><td>₹500</td></tr>
                    <tr><td>9 pieces</td><td>₹620</td></tr>
                  </tbody>
                </table>
                <hr className="price-divider"/>
                <div className="price-section-title">Assorted Box</div>
                <table className="price-table">
                  <tbody>
                    <tr><td>3 each: Fudge, Nutella & Oreo</td><td>₹850</td></tr>
                  </tbody>
                </table>
                <div className="note-pill">🎁 Perfect for gifting</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="reviews" className="testimonials-section">
        <div className="container">
          <p className="section-label">Love from Customers</p>
          <h2 className="section-title">What people are saying</h2>
          <div className="testi-grid">
            <div className="testi-card">
              <div className="testi-quote">"</div>
              <p className="testi-text">Sara's cinnamon rolls are out of this world. Warm, gooey and that cream cheese glaze — I could eat a whole box by myself. Already on my third order!</p>
              <div className="testi-author"><div className="testi-avatar">FA</div><div><div className="testi-name">Fatima A.</div><div className="testi-stars">★★★★★</div></div></div>
            </div>
            <div className="testi-card">
              <div className="testi-quote">"</div>
              <p className="testi-text">The Nutella brownies are absolutely sinful. So rich and fudgy — my entire office finished the box in minutes. Will definitely order the assorted box next!</p>
              <div className="testi-author"><div className="testi-avatar">ZK</div><div><div className="testi-name">Zara K.</div><div className="testi-stars">★★★★★</div></div></div>
            </div>
            <div className="testi-card">
              <div className="testi-quote">"</div>
              <p className="testi-text">Ordered the assorted brownie box as a gift and the whole family loved it. Packaged so beautifully. Sara is incredibly sweet and professional!</p>
              <div className="testi-author"><div className="testi-avatar">MR</div><div><div className="testi-name">Mehnaz R.</div><div className="testi-stars">★★★★★</div></div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="container">
          <div className="contact-center">
            <p className="section-label">Place Your Order</p>
            <h2 className="section-title">Order via Instagram DM</h2>
            <p className="section-sub">All orders are placed through Instagram. Simply send Sara a DM with your order details and she'll get back to you!</p>
            <div className="dm-card">
              <div className="dm-icon">📩</div>
              <div className="dm-title">Slide into Sara's DMs</div>
              <div className="dm-sub">Send a message on Instagram with your order — what you want, quantity, and delivery date. Sara responds promptly!</div>
              <a href="https://instagram.com/treatsby_.sara" className="dm-handle">@treatsby_.sara</a>
            </div>
            <div className="how-to">
              <div className="how-step"><div className="how-num">01</div><div className="how-title">Browse the menu</div><div className="how-desc">Choose from Cinnamon Rolls or Brownies and pick your size & flavour.</div></div>
              <div className="how-step"><div className="how-num">02</div><div className="how-title">Send a DM</div><div className="how-desc">Message @treatsby_.sara on Instagram with your order details and preferred delivery date.</div></div>
              <div className="how-step"><div className="how-num">03</div><div className="how-title">Get fresh treats!</div><div className="how-desc">Sara confirms your order and bakes it fresh. Delivered anywhere in Hyderabad!</div></div>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-logo">Treats by Sara</div>
        <div className="footer-tagline">Freshly baked with love · Hyderabad</div>
        <ul className="footer-links">
          <li><a href="#about">About</a></li>
          <li><a href="#menu">Menu</a></li>
          <li><a href="#reviews">Reviews</a></li>
          <li><a href="#contact">Order</a></li>
          <li><a href="https://instagram.com/treatsby_.sara">Instagram</a></li>
        </ul>
        <hr className="footer-divider"/>
        <div className="footer-copy">© 2025 Treats by Sara · All rights reserved · Made with ♥ in Hyderabad</div>
      </footer>
    </>
  )
}

export default App