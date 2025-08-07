import React, { useState } from 'react';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleWhatsAppContact = () => {
    const phoneNumber = process.env.REACT_APP_WHATSAPP_NUMBER || '212XXXXXXXXX';
    const message = `Hello SpryLoft team,

Name: ${formData.name}
Email: ${formData.email}
Subject: ${formData.subject}

Message:
${formData.message}`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill in all required fields');
      return;
    }

    handleWhatsAppContact();
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Contact Us</h1>
        <p>Get in touch with our team</p>
      </div>

      <div className="contact-content">
        <div className="contact-info">
          <h2>Get Support</h2>
          <p>
            Have questions about our products or services? We're here to help! 
            Fill out the form below and we'll get back to you as soon as possible.
          </p>

          <div className="contact-methods">
            <div className="contact-method">
              <h3>💬 WhatsApp</h3>
              <p>Fastest response time</p>
              <button 
                onClick={() => window.open(`https://wa.me/${process.env.REACT_APP_WHATSAPP_NUMBER || '212XXXXXXXXX'}`, '_blank')}
                className="whatsapp-btn"
              >
                Chat with us on WhatsApp
              </button>
            </div>

            <div className="contact-method">
              <h3>📧 Email Support</h3>
              <p>For detailed inquiries</p>
              <p>Response within 24 hours</p>
            </div>

            <div className="contact-method">
              <h3>⏰ Support Hours</h3>
              <p>Monday - Friday: 9:00 AM - 6:00 PM (GMT)</p>
              <p>Saturday - Sunday: 10:00 AM - 4:00 PM (GMT)</p>
            </div>
          </div>
        </div>

        <div className="contact-form-container">
          <h2>Send us a Message</h2>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
              >
                <option value="">Select a subject</option>
                <option value="General Inquiry">General Inquiry</option>
                <option value="Product Question">Product Question</option>
                <option value="Technical Support">Technical Support</option>
                <option value="Billing/Payment">Billing/Payment</option>
                <option value="Partnership">Partnership</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                placeholder="Please describe your inquiry in detail..."
              />
            </div>

            <button type="submit" className="submit-btn">
              Send via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
