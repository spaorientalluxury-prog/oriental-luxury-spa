/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ArrowRight, Menu, X, Sparkles, Leaf, Flower2, Clock, MapPin, Phone } from 'lucide-react';
import { SpeedInsights } from '@vercel/speed-insights/react';

const treatments = [
  {
    name: 'Sora Signature Ritual',
    description: 'A journey of warm botanical oils, rhythmic bodywork and restorative head massage.',
    duration: '120 min',
    price: '$240',
  },
  {
    name: 'Jade Stone Therapy',
    description: 'Cooling jade and heated basalt stones melt tension and restore energetic balance.',
    duration: '90 min',
    price: '$180',
  },
  {
    name: 'Rose Renewal',
    description: 'A delicate rose-infused exfoliation followed by a deeply nourishing body cocoon.',
    duration: '75 min',
    price: '$150',
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="header">
        <a className="brand" href="#top" aria-label="Maison Sora home" onClick={closeMenu}>
          <span className="brand-mark"><Flower2 size={18} strokeWidth={1.4} /></span>
          <span>MAISON SORA</span>
        </a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
          <a href="#rituals" onClick={closeMenu}>Rituals</a>
          <a href="#about" onClick={closeMenu}>Our Story</a>
          <a href="#journal" onClick={closeMenu}>Journal</a>
          <button className="nav-book" type="button" onClick={() => { closeMenu(); setBookingOpen(true); }}>
            Book a visit
          </button>
        </nav>
        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-image" role="img" aria-label="A tranquil spa room with warm light" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="eyebrow">Oriental spa & wellness sanctuary</p>
            <h1>Return to<br /><em>yourself.</em></h1>
            <p className="hero-copy">
              Ancient Eastern rituals, thoughtful botanicals and unhurried care,
              composed for modern life.
            </p>
            <button className="primary-button" type="button" onClick={() => setBookingOpen(true)}>
              Discover your ritual <ArrowRight size={17} />
            </button>
          </div>
          <div className="hero-aside">
            <span>01</span>
            <span className="aside-line" />
            <span>03</span>
          </div>
        </section>

        <section className="intro" id="about">
          <div className="intro-mark"><Sparkles size={24} strokeWidth={1} /></div>
          <p className="eyebrow">The art of stillness</p>
          <h2>Where centuries of wisdom<br />meet quiet modern luxury.</h2>
        </section>

        <section className="rituals" id="rituals">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Curated treatments</p>
              <h2>Signature rituals</h2>
            </div>
            <a href="#treatment-list">View all treatments <ArrowRight size={15} /></a>
          </div>
          <div className="treatment-grid" id="treatment-list">
            {treatments.map((treatment, index) => (
              <article className="treatment-card" key={treatment.name}>
                <div className={`treatment-image treatment-image-${index + 1}`} />
                <div className="treatment-info">
                  <div>
                    <p className="treatment-duration"><Clock size={14} /> {treatment.duration}</p>
                    <h3>{treatment.name}</h3>
                    <p>{treatment.description}</p>
                  </div>
                  <span className="price">From {treatment.price}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="philosophy">
          <div className="philosophy-image" role="img" aria-label="Natural spa botanicals" />
          <div className="philosophy-content">
            <Leaf size={28} strokeWidth={1} />
            <p className="eyebrow">Our philosophy</p>
            <h2>Nature knows<br />the way.</h2>
            <p>
              We pair pure botanicals with considered touch, creating rituals that
              honor the body and invite a deeper sense of calm.
            </p>
            <a href="#journal">Explore our approach <ArrowRight size={15} /></a>
          </div>
        </section>

        <section className="journal" id="journal">
          <p className="eyebrow">From the journal</p>
          <blockquote>“The pause is not an interruption. It is the return.”</blockquote>
          <p className="journal-credit">— Notes on ritual, No. 04</p>
        </section>
      </main>

      <footer>
        <div className="footer-brand">
          <a className="brand brand-light" href="#top">
            <span className="brand-mark"><Flower2 size={18} strokeWidth={1.4} /></span>
            <span>MAISON SORA</span>
          </a>
          <p>Beauty in quiet moments.</p>
        </div>
        <div className="footer-details">
          <p><MapPin size={16} /> 18 Garden Lane, Hong Kong</p>
          <p><Phone size={16} /> +852 2800 1888</p>
          <p><Clock size={16} /> Daily, 10:00–21:00</p>
        </div>
        <button className="footer-button" type="button" onClick={() => setBookingOpen(true)}>
          Reserve a ritual <ArrowRight size={16} />
        </button>
      </footer>

      {bookingOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setBookingOpen(false)}>
          <div className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title" onMouseDown={(event) => event.stopPropagation()}>
            <button className="modal-close" type="button" aria-label="Close" onClick={() => setBookingOpen(false)}><X /></button>
            {submitted ? (
              <div className="booking-success" aria-live="polite">
                <Flower2 size={32} strokeWidth={1} />
                <p className="eyebrow">Request received</p>
                <h2 id="booking-title">We will be in touch.</h2>
                <button className="primary-button modal-submit" type="button" onClick={() => { setSubmitted(false); setBookingOpen(false); }}>Close</button>
              </div>
            ) : (
              <>
                <p className="eyebrow">Reservation</p>
                <h2 id="booking-title">Begin your journey</h2>
                <form onSubmit={(event) => {
                  event.preventDefault();
                  setSubmitted(true);
                  if (typeof window !== 'undefined' && 'gtag' in window) {
                    (window as typeof window & { gtag: (...args: unknown[]) => void }).gtag('event', 'generate_lead', {
                      event_category: 'Booking',
                      event_label: 'Reservation request',
                    });
                  }
                }}>
                  <label>
                    Your name
                    <input type="text" name="name" placeholder="Enter your name" required />
                  </label>
                  <label>
                    Email address
                    <input type="email" name="email" placeholder="you@example.com" required />
                  </label>
                  <label>
                    Preferred ritual
                    <select name="treatment" defaultValue="">
                      <option value="" disabled>Select a ritual</option>
                      {treatments.map((treatment) => <option key={treatment.name}>{treatment.name}</option>)}
                    </select>
                  </label>
                  <button className="primary-button modal-submit" type="submit">Request reservation <ArrowRight size={17} /></button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
      <SpeedInsights />
    </div>
  );
}
