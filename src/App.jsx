import { useState } from 'react';
import { CheckCircle2, Gift, Send, Activity, Droplets, ShieldCheck, ThermometerSnowflake, Zap, ChevronDown, ChevronUp, Clock, Flame, Tag } from 'lucide-react';
import { challengeDays, recipes } from './data';
import './App.css';

function App() {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', orderId: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openRecipe, setOpenRecipe] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Gym', 'Office', 'School', 'Tour'];
  const filteredRecipes = activeCategory === 'All' ? recipes : recipes.filter(r => r.category === activeCategory);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const scriptURL = 'https://script.google.com/macros/s/AKfycbxCrt53pfowzU2s7Sw7D938nboJ-Y8tE5vA8co2C69TlrCIO7QVPOIEWLOLiZQafuBq/exec';
    
    try {
      const data = new FormData(e.target);
      const urlEncodedData = new URLSearchParams(data);
      
      await fetch(scriptURL, {
        method: 'POST',
        mode: 'no-cors',
        body: urlEncodedData,
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
      });
      setIsSubmitted(true);
    } catch (error) {
      console.error('Error!', error.message);
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="app-container">
        {/* Success Header */}
        <section className="hero animate-fade-in-up" style={{ paddingBottom: '2rem' }}>
          <CheckCircle2 size={64} className="gradient-text" />
          <h1 style={{ fontSize: '2.5rem' }}>Exclusive Content Unlocked!</h1>
          <p>Welcome to your customized HOMIXO experience. Dive into the engaging 10-day challenge and discover 50 detailed recipes tailored for your lifestyle!</p>
        </section>

        {/* Challenge Grid Section */}
        <section className="challenge-section animate-fade-in-up delay-100">
          <h2 className="section-title">
            <Activity className="inline-block mr-3 mb-1" size={32} />
            Your 10-Day Engagement Challenge
          </h2>
          <div className="grid challenge-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
            {challengeDays.map((day) => (
              <div key={day.day} className="day-card full-card" style={{ borderColor: 'var(--primary)', boxShadow: '0 4px 15px rgba(244, 63, 94, 0.1)' }}>
                <div className="day-number">Challenge {day.day}</div>
                <h4 style={{ color: 'var(--text-light)', marginBottom: '0.75rem', fontSize: '1.25rem' }}>{day.title}</h4>
                <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>{day.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Recipes Full List */}
        <section className="animate-fade-in-up delay-200" style={{ padding: '4rem 0' }}>
          <h2 className="section-title">
            <Gift className="inline-block mr-3 mb-1" size={32} />
            Your 50 Detailed Tumbler Recipes
          </h2>
          
          {/* Category Filter */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{ 
                  padding: '0.5rem 1.5rem', 
                  borderRadius: '999px',
                  fontWeight: '600',
                  background: activeCategory === cat ? 'var(--primary)' : 'var(--bg-card)',
                  color: activeCategory === cat ? 'white' : 'var(--text-muted)',
                  border: `1px solid ${activeCategory === cat ? 'var(--primary)' : 'rgba(255,255,255,0.1)'}`,
                  transition: 'all 0.3s ease'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '800px', margin: '0 auto' }}>
            {filteredRecipes.map((recipe) => (
              <div key={recipe.id} className="recipe-accordion" style={{ background: 'var(--bg-card)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden' }}>
                <button 
                  onClick={() => setOpenRecipe(openRecipe === recipe.id ? null : recipe.id)}
                  style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', background: 'transparent', color: 'white', textAlign: 'left' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontSize: '1.25rem', fontWeight: '700' }}>#{recipe.id}</span>
                    <span style={{ fontSize: '1.125rem', fontWeight: '600' }}>{recipe.title}</span>
                  </div>
                  {openRecipe === recipe.id ? <ChevronUp /> : <ChevronDown />}
                </button>
                
                {openRecipe === recipe.id && (
                  <div style={{ padding: '0 1.5rem 1.5rem 1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                    <div style={{ display: 'flex', gap: '1.5rem', margin: '1rem 0', color: 'var(--text-light)', fontSize: '0.875rem' }}>
                      <span className="flex items-center gap-1 bg-gray-800 px-3 py-1 rounded-full"><Flame size={16} color="var(--primary)" /> {recipe.calories}</span>
                      <span className="flex items-center gap-1 bg-gray-800 px-3 py-1 rounded-full"><Clock size={16} color="var(--accent)" /> {recipe.time}</span>
                      <span className="flex items-center gap-1 bg-gray-800 px-3 py-1 rounded-full"><Tag size={16} color="#10b981" /> {recipe.category}</span>
                    </div>
                    
                    <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem', fontStyle: 'italic' }}>"{recipe.desc}"</p>
                    
                    <div style={{ marginTop: '1rem' }}>
                      <strong style={{ color: 'var(--accent)', fontSize: '1.1rem', display: 'block', marginBottom: '0.5rem' }}>Ingredients:</strong>
                      <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.6' }}>{recipe.ingredients}</p>
                      
                      <strong style={{ color: 'var(--accent)', fontSize: '1.1rem', display: 'block', marginBottom: '0.5rem' }}>Preparation Steps:</strong>
                      <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', whiteSpace: 'pre-line' }}>{recipe.prep}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* Hero Section */}
      <section className="hero animate-fade-in-up">
        <Droplets size={64} className="gradient-text" />
        <h1>
          The <span className="gradient-text">1200ml Tumbler</span> Experience
        </h1>
        <p>
          More than just a tumbler. Discover ultimate hydration and unlock our exclusive 10-Day Challenge and 50 Customized Recipes completely free with your order ID.
        </p>
      </section>

      {/* Features Section */}
      <section className="features-section animate-fade-in-up delay-100" style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '4rem' }}>
        <div className="feature-card" style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: '16px', flex: '1', minWidth: '250px', textAlign: 'center' }}>
          <ThermometerSnowflake size={48} style={{ color: 'var(--accent)', margin: '0 auto 1rem' }} />
          <h3>24H Cold Insulation</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Double-wall vacuum insulation keeps your drinks ice cold all day long.</p>
        </div>
        <div className="feature-card" style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: '16px', flex: '1', minWidth: '250px', textAlign: 'center' }}>
          <ShieldCheck size={48} style={{ color: '#10b981', margin: '0 auto 1rem' }} />
          <h3>Premium Quality</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Made with durable, food-grade stainless steel built to survive daily drops.</p>
        </div>
        <div className="feature-card" style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: '16px', flex: '1', minWidth: '250px', textAlign: 'center' }}>
          <Zap size={48} style={{ color: '#f59e0b', margin: '0 auto 1rem' }} />
          <h3>1200ml Capacity</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Less refilling, more drinking. Hit your daily hydration goals effortlessly.</p>
        </div>
      </section>

      {/* Form Section */}
      <section className="form-section animate-fade-in-up delay-200">
        <div className="claim-form">
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem', textAlign: 'center', fontWeight: '800' }}>
            Verify Order & Unlock Content
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '2rem' }}>
            Enter your details below to instantly reveal the 10-Day Engagement Challenge and the 50 Tumbler Recipes!
          </p>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-control"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Jane Doe"
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                className="form-control"
                value={formData.phone}
                onChange={handleInputChange}
                required
                placeholder="+1 (555) 000-0000"
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-control"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="jane@example.com"
              />
            </div>
            <div className="form-group">
              <label htmlFor="orderId">Order ID</label>
              <input
                type="text"
                id="orderId"
                name="orderId"
                className="form-control"
                value={formData.orderId}
                onChange={handleInputChange}
                required
                placeholder="HOMIXO-12345"
              />
            </div>
            <button type="submit" className="btn-submit" disabled={isSubmitting}>
              {isSubmitting ? 'Verifying...' : (
                <>
                  <Send size={20} />
                  Unlock Challenge & Recipes
                </>
              )}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default App;
