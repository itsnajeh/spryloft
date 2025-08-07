import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>About SpryLoft</h1>
        <p>Your trusted platform for digital services and products</p>
      </div>

      <div className="about-content">
        <section className="about-section">
          <h2>Who We Are</h2>
          <p>
            SpryLoft is a premier digital marketplace offering a wide range of digital services, 
            accounts, and products. We connect customers with high-quality digital solutions 
            to meet their business and personal needs.
          </p>
        </section>

        <section className="about-section">
          <h2>What We Offer</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>🚀 Digital Services</h3>
              <p>Professional digital services including web development, design, and marketing solutions.</p>
            </div>
            <div className="feature-card">
              <h3>📱 Premium Accounts</h3>
              <p>Verified and premium accounts for various platforms and services.</p>
            </div>
            <div className="feature-card">
              <h3>💻 Digital Products</h3>
              <p>Software, tools, and digital assets to boost your productivity.</p>
            </div>
            <div className="feature-card">
              <h3>🛡️ Secure Transactions</h3>
              <p>Safe and secure purchasing process through WhatsApp communication.</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Why Choose Us</h2>
          <ul className="benefits-list">
            <li>✅ Verified and authentic products</li>
            <li>✅ Direct communication via WhatsApp</li>
            <li>✅ Competitive pricing</li>
            <li>✅ Quick delivery and support</li>
            <li>✅ Customer satisfaction guarantee</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>Our Mission</h2>
          <p>
            To provide easy access to premium digital services and products while maintaining 
            the highest standards of quality and customer service. We believe in building 
            lasting relationships with our customers through trust and reliability.
          </p>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
