import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
import './index.css';

// --- CATEGORIES WITH PHOTOS ---
const SERVICES = [
  { id: 1, name: 'Spa (Men & Women)', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800', description: 'Relaxing massages, therapies, and holistic wellness at home.' },
  { id: 2, name: 'Salon at Home', image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800', description: 'Premium haircuts, facials, manicures, and grooming.' },
  { id: 3, name: 'Cleaning Essentials', image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800', description: 'Deep cleaning, dusting, and sanitization for your space.' },
  { id: 4, name: 'Home Decor', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800', description: 'Interior styling, aesthetic setups, and room makeovers.' },
  { id: 5, name: 'Appliance Repair', image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800', description: 'Expert fixes for ACs, fridges, washing machines, and ovens.' },
  { id: 6, name: 'Installation', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800', description: 'TV mounting, furniture assembly, and fixture setups.' },
];

// --- 60 PROVIDERS (10 PER CATEGORY) ---
const PROVIDERS = [
  // SPA
  { id: 101, category: 'Spa (Men & Women)', name: 'Aria Wellness', role: 'Certified Masseuse', rating: 4.9, distance: '1.2 km', reviews: 124, price: '$60/hr' },
  { id: 102, category: 'Spa (Men & Women)', name: 'Zen Touch', role: 'Holistic Therapist', rating: 4.8, distance: '2.5 km', reviews: 89, price: '$55/hr' },
  { id: 103, category: 'Spa (Men & Women)', name: 'Harmony Spa', role: 'Deep Tissue Expert', rating: 5.0, distance: '0.8 km', reviews: 210, price: '$65/hr' },
  { id: 104, category: 'Spa (Men & Women)', name: 'Serenity Massages', role: 'Relaxation Specialist', rating: 4.7, distance: '3.1 km', reviews: 156, price: '$50/hr' },
  { id: 105, category: 'Spa (Men & Women)', name: 'Urban Retreat', role: 'Aromatherapy Pro', rating: 4.9, distance: '1.5 km', reviews: 342, price: '$70/hr' },
  { id: 106, category: 'Spa (Men & Women)', name: 'Lotus Healing', role: 'Wellness Coach', rating: 4.6, distance: '4.0 km', reviews: 67, price: '$45/hr' },
  { id: 107, category: 'Spa (Men & Women)', name: 'Tranquil Tides', role: 'Swedish Massage Tech', rating: 4.8, distance: '2.2 km', reviews: 112, price: '$60/hr' },
  { id: 108, category: 'Spa (Men & Women)', name: 'Blissful Aura', role: 'Spa Specialist', rating: 4.9, distance: '0.5 km', reviews: 88, price: '$65/hr' },
  { id: 109, category: 'Spa (Men & Women)', name: 'Renew Spa', role: 'Sports Massage', rating: 4.7, distance: '5.2 km', reviews: 45, price: '$55/hr' },
  { id: 110, category: 'Spa (Men & Women)', name: 'Vitality Wellness', role: 'Reflexology Expert', rating: 4.8, distance: '1.8 km', reviews: 198, price: '$60/hr' },

  // SALON
  { id: 201, category: 'Salon at Home', name: 'James T.', role: 'Senior Stylist', rating: 4.9, distance: '2.1 km', reviews: 320, price: '$45/hr' },
  { id: 202, category: 'Salon at Home', name: 'Glamour Home', role: 'Makeup Artist', rating: 4.8, distance: '1.1 km', reviews: 145, price: '$60/hr' },
  { id: 203, category: 'Salon at Home', name: 'Style Studio', role: 'Hair Colorist', rating: 4.7, distance: '3.4 km', reviews: 89, price: '$50/hr' },
  { id: 204, category: 'Salon at Home', name: 'Bella Beauty', role: 'Esthetician', rating: 5.0, distance: '0.9 km', reviews: 412, price: '$40/hr' },
  { id: 205, category: 'Salon at Home', name: 'Shear Perfection', role: 'Barber', rating: 4.6, distance: '4.2 km', reviews: 56, price: '$35/hr' },
  { id: 206, category: 'Salon at Home', name: 'Grooming Co.', role: 'Men’s Styling', rating: 4.8, distance: '1.5 km', reviews: 178, price: '$40/hr' },
  { id: 207, category: 'Salon at Home', name: 'Elite Cuts', role: 'Precision Haircuts', rating: 4.9, distance: '2.8 km', reviews: 234, price: '$55/hr' },
  { id: 208, category: 'Salon at Home', name: 'Glow Up Mobile', role: 'Facial Expert', rating: 4.7, distance: '1.0 km', reviews: 92, price: '$45/hr' },
  { id: 209, category: 'Salon at Home', name: 'Luxe Locks', role: 'Extensions Pro', rating: 4.8, distance: '3.9 km', reviews: 115, price: '$70/hr' },
  { id: 210, category: 'Salon at Home', name: 'Radiant Beauty', role: 'Nail Technician', rating: 4.9, distance: '0.6 km', reviews: 289, price: '$30/hr' },

  // CLEANING
  { id: 301, category: 'Cleaning Essentials', name: 'Sarah J.', role: 'Deep Clean Expert', rating: 4.9, distance: '0.8 km', reviews: 210, price: '$25/hr' },
  { id: 302, category: 'Cleaning Essentials', name: 'Fresh Spaces', role: 'Home Organizer', rating: 4.8, distance: '1.4 km', reviews: 156, price: '$30/hr' },
  { id: 303, category: 'Cleaning Essentials', name: 'Sparkle Crew', role: 'Move-out Cleaners', rating: 4.7, distance: '3.2 km', reviews: 89, price: '$35/hr' },
  { id: 304, category: 'Cleaning Essentials', name: 'Dust Busters', role: 'Daily Maintenance', rating: 4.6, distance: '4.1 km', reviews: 45, price: '$20/hr' },
  { id: 305, category: 'Cleaning Essentials', name: 'Spotless Co.', role: 'Sanitization Tech', rating: 5.0, distance: '2.0 km', reviews: 312, price: '$40/hr' },
  { id: 306, category: 'Cleaning Essentials', name: 'Pristine Homes', role: 'Maid Service', rating: 4.9, distance: '1.1 km', reviews: 178, price: '$25/hr' },
  { id: 307, category: 'Cleaning Essentials', name: 'Squeaky Clean', role: 'Window & Glass Pro', rating: 4.8, distance: '2.5 km', reviews: 134, price: '$28/hr' },
  { id: 308, category: 'Cleaning Essentials', name: 'Shine Masters', role: 'Floor Polishing', rating: 4.7, distance: '5.5 km', reviews: 67, price: '$45/hr' },
  { id: 309, category: 'Cleaning Essentials', name: 'EcoClean Pros', role: 'Green Cleaning', rating: 4.9, distance: '0.9 km', reviews: 245, price: '$35/hr' },
  { id: 310, category: 'Cleaning Essentials', name: 'Clear View', role: 'General Cleaning', rating: 4.8, distance: '3.0 km', reviews: 190, price: '$22/hr' },

  // DECOR
  { id: 401, category: 'Home Decor', name: 'Emma Design', role: 'Interior Stylist', rating: 5.0, distance: '3.4 km', reviews: 156, price: '$80/hr' },
  { id: 402, category: 'Home Decor', name: 'Chic Spaces', role: 'Room Makeover', rating: 4.9, distance: '1.2 km', reviews: 89, price: '$70/hr' },
  { id: 403, category: 'Home Decor', name: 'Modern Nest', role: 'Aesthetic Consultant', rating: 4.8, distance: '2.8 km', reviews: 210, price: '$65/hr' },
  { id: 404, category: 'Home Decor', name: 'Vibe Interiors', role: 'Lighting Specialist', rating: 4.7, distance: '4.5 km', reviews: 45, price: '$55/hr' },
  { id: 405, category: 'Home Decor', name: 'Elegance Decor', role: 'Space Planner', rating: 4.9, distance: '1.0 km', reviews: 124, price: '$85/hr' },
  { id: 406, category: 'Home Decor', name: 'Cozy Concepts', role: 'Furniture Stylist', rating: 4.8, distance: '2.2 km', reviews: 78, price: '$60/hr' },
  { id: 407, category: 'Home Decor', name: 'Luxe Living', role: 'Premium Decorator', rating: 5.0, distance: '3.1 km', reviews: 198, price: '$100/hr' },
  { id: 408, category: 'Home Decor', name: 'Artful Rooms', role: 'Wall Art Setup', rating: 4.6, distance: '1.5 km', reviews: 56, price: '$45/hr' },
  { id: 409, category: 'Home Decor', name: 'Urban Aesthetics', role: 'Minimalist Expert', rating: 4.9, distance: '0.8 km', reviews: 145, price: '$75/hr' },
  { id: 410, category: 'Home Decor', name: 'Haven Designs', role: 'Plant Styling', rating: 4.8, distance: '2.5 km', reviews: 112, price: '$50/hr' },

  // APPLIANCE
  { id: 501, category: 'Appliance Repair', name: 'FixIt Pros', role: 'Certified Techs', rating: 4.7, distance: '2.5 km', reviews: 342, price: '$50/hr' },
  { id: 502, category: 'Appliance Repair', name: 'Tech Rescue', role: 'Washing Machine Pro', rating: 4.8, distance: '1.1 km', reviews: 156, price: '$45/hr' },
  { id: 503, category: 'Appliance Repair', name: 'Quick Fix', role: 'Microwave/Oven Repair', rating: 4.6, distance: '3.8 km', reviews: 89, price: '$40/hr' },
  { id: 504, category: 'Appliance Repair', name: 'Cool Breeze AC', role: 'AC Technician', rating: 4.9, distance: '0.5 km', reviews: 412, price: '$55/hr' },
  { id: 505, category: 'Appliance Repair', name: 'Zap Electricals', role: 'Fridge Repair', rating: 4.8, distance: '2.0 km', reviews: 178, price: '$50/hr' },
  { id: 506, category: 'Appliance Repair', name: 'Master Mechanics', role: 'General Appliances', rating: 4.7, distance: '4.2 km', reviews: 67, price: '$45/hr' },
  { id: 507, category: 'Appliance Repair', name: 'Reliable Repairs', role: 'Water Heater Fix', rating: 4.9, distance: '1.8 km', reviews: 234, price: '$60/hr' },
  { id: 508, category: 'Appliance Repair', name: 'Appliance Heroes', role: 'Gas Stove Tech', rating: 4.8, distance: '3.1 km', reviews: 115, price: '$40/hr' },
  { id: 509, category: 'Appliance Repair', name: 'Swift Service', role: 'Emergency Repair', rating: 5.0, distance: '1.5 km', reviews: 198, price: '$70/hr' },
  { id: 510, category: 'Appliance Repair', name: 'ProTech', role: 'Smart Home Fix', rating: 4.9, distance: '2.9 km', reviews: 88, price: '$65/hr' },

  // INSTALLATION
  { id: 601, category: 'Installation', name: 'David K.', role: 'Master Handyman', rating: 4.9, distance: '3.0 km', reviews: 198, price: '$40/hr' },
  { id: 602, category: 'Installation', name: 'Mount It All', role: 'TV Mounting Expert', rating: 4.8, distance: '1.2 km', reviews: 145, price: '$35/hr' },
  { id: 603, category: 'Installation', name: 'Precision Install', role: 'Cabinet Setup', rating: 4.7, distance: '2.5 km', reviews: 89, price: '$50/hr' },
  { id: 604, category: 'Installation', name: 'Handy Heroes', role: 'Furniture Assembly', rating: 4.9, distance: '0.8 km', reviews: 312, price: '$30/hr' },
  { id: 605, category: 'Installation', name: 'Build & Mount', role: 'Shelving Pro', rating: 4.6, distance: '4.5 km', reviews: 56, price: '$40/hr' },
  { id: 606, category: 'Installation', name: 'Secure Fixtures', role: 'Curtain & Blinds', rating: 4.8, distance: '1.5 km', reviews: 178, price: '$35/hr' },
  { id: 607, category: 'Installation', name: 'Pro Installers', role: 'Home Theater Setup', rating: 5.0, distance: '2.1 km', reviews: 124, price: '$60/hr' },
  { id: 608, category: 'Installation', name: 'Easy Assembly', role: 'IKEA Specialist', rating: 4.9, distance: '3.4 km', reviews: 267, price: '$30/hr' },
  { id: 609, category: 'Installation', name: 'Expert Mounts', role: 'Art & Mirror Hanging', rating: 4.8, distance: '1.0 km', reviews: 92, price: '$45/hr' },
  { id: 610, category: 'Installation', name: 'True Level', role: 'General Installations', rating: 4.7, distance: '5.1 km', reviews: 45, price: '$40/hr' },
];

// --- COMPONENTS ---

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo" style={{ textDecoration: 'none', color: 'inherit' }}>
        <span className="logo-icon">🪴</span>
        <h1>HomeFix</h1>
      </Link>
      <div className="nav-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/about" className="nav-link">About Us</Link>
      </div>
      <div className="nav-actions">
        <div className="location-badge">📍 Kattankulathur, TN</div>
        <Link to="/login">
          <button className="login-nav-btn">Log In</button>
        </Link>
      </div>
    </nav>
  );
}

function Home() {
  const navigate = useNavigate();

  return (
    <div className="page-animate">
      <header className="hero">
        <h2 className="hero-title">Adulting made easy.</h2>
        <p className="hero-subtitle">Book trusted home services near you in seconds.</p>
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="What do you need help with?" className="search-input" />
        </div>
      </header>

      <section className="section">
        <h3 className="section-title">Explore Services</h3>
        <div className="services-grid">
          {SERVICES.map((service) => (
            <div key={service.id} className="service-card" onClick={() => navigate(`/category/${encodeURIComponent(service.name)}`)}>
              <div className="service-image-container">
                <img src={service.image} alt={service.name} className="service-image" />
              </div>
              <div className="service-content">
                <h4 className="service-name">{service.name}</h4>
                <p className="service-desc">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function CategoryPage() {
  const { name } = useParams();
  const categoryProviders = PROVIDERS.filter(p => p.category === name);

  return (
    <div className="page-animate section">
      <div className="category-header">
        <h2 className="hero-title">{name}</h2>
        <p className="hero-subtitle">Top-rated professionals in your area</p>
      </div>

      {categoryProviders.length > 0 ? (
        <div className="providers-grid">
          {categoryProviders.map((provider) => (
            <div key={provider.id} className="provider-card">
              <div className="provider-info-wrapper">
                <div className="provider-avatar">{provider.name.charAt(0)}</div>
                <div className="provider-details">
                  <h4 className="provider-name">{provider.name}</h4>
                  <p className="provider-role">{provider.role}</p>
                  <div className="provider-meta">
                    <span className="rating">⭐ {provider.rating} ({provider.reviews})</span>
                    <span className="dot">•</span>
                    <span className="distance">📍 {provider.distance}</span>
                  </div>
                </div>
              </div>
              <div className="provider-action">
                <p className="provider-price">{provider.price}</p>
                <button className="book-btn">Book Now</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-providers">
          <p>We are currently expanding! No professionals found for this category yet.</p>
        </div>
      )}
    </div>
  );
}

function AboutUs() {
  return (
    <div className="page-animate about-page">
      <div className="about-container">
        <span className="about-icon">✨</span>
        <h2 className="hero-title">About HomeFix</h2>
        <p className="about-text">
          We built HomeFix because finding a good service shouldn't be harder than passing finals. 
          We are a Gen-Z focused platform dedicated to connecting you with reliable, vetted, and affordable 
          home service professionals right in your neighborhood.
        </p>
        <button className="book-btn about-btn">Join our Team</button>
      </div>
    </div>
  );
}

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <div className="page-animate login-page">
      <div className="login-card">
        <div className="login-header">
          <span className="login-icon">👋</span>
          <h2 className="hero-title" style={{ fontSize: '2rem' }}>Welcome back</h2>
          <p className="hero-subtitle" style={{ marginBottom: '32px' }}>Enter your details to sign in.</p>
        </div>
        
        <form onSubmit={handleLogin} className="login-form">
          <div className="input-group">
            <label>Email</label>
            <input type="email" placeholder="you@example.com" required />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input type="password" placeholder="••••••••" required />
          </div>
          
          <div className="forgot-password">
            <span>Forgot password?</span>
          </div>

          <button type="submit" className="book-btn full-width">Sign In</button>
        </form>

        <div className="divider">
          <span>or</span>
        </div>

        <button className="social-btn">
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="Google" width="20" />
          Continue with Google
        </button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <div className="app-container">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/category/:name" element={<CategoryPage />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}