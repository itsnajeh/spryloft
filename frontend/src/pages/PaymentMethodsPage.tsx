import React from 'react';

const PaymentMethodsPage: React.FC = () => {
  const paymentMethods = [
    {
      name: 'PayPal',
      icon: '💳',
      description: 'Fast and secure international payments',
      features: ['Buyer protection', 'Instant transfers', 'Multiple currencies']
    },
    {
      name: 'Wise (TransferWise)',
      icon: '🌍',
      description: 'Low-cost international money transfers',
      features: ['Real exchange rates', 'Low fees', 'Fast transfers']
    },
    {
      name: 'Western Union',
      icon: '🏦',
      description: 'Reliable money transfer service worldwide',
      features: ['Cash pickup', 'Global network', 'Trusted service']
    },
    {
      name: 'Bank Transfer',
      icon: '🏧',
      description: 'Direct bank-to-bank transfers',
      features: ['Secure', 'Traditional method', 'Large amounts']
    },
    {
      name: 'Cryptocurrency',
      icon: '₿',
      description: 'Bitcoin and other cryptocurrencies',
      features: ['Decentralized', 'Fast', 'Low fees']
    },
    {
      name: 'Gift Cards',
      icon: '🎁',
      description: 'Amazon, iTunes, Google Play gift cards',
      features: ['Convenient', 'Popular', 'Easy to use']
    }
  ];

  const handleContactForPayment = () => {
    const phoneNumber = process.env.REACT_APP_WHATSAPP_NUMBER || '212XXXXXXXXX';
    const message = `Hello! I would like to know more about payment methods and how to proceed with my purchase.`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Payment Methods</h1>
        <p>We accept multiple secure payment options for your convenience</p>
      </div>

      <div className="payment-info">
        <div className="payment-notice">
          <h2>🛡️ Secure Payment Process</h2>
          <p>
            All payments are processed securely through our trusted partners. 
            We do not store any payment information on our servers. 
            Contact us via WhatsApp to discuss payment options for your specific order.
          </p>
        </div>

        <div className="payment-methods-grid">
          {paymentMethods.map((method, index) => (
            <div key={index} className="payment-method-card">
              <div className="payment-icon">{method.icon}</div>
              <h3>{method.name}</h3>
              <p className="payment-description">{method.description}</p>
              <ul className="payment-features">
                {method.features.map((feature, featureIndex) => (
                  <li key={featureIndex}>✅ {feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="payment-process">
          <h2>How Payment Works</h2>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Browse & Select</h3>
                <p>Choose your desired product from our catalog</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Contact via WhatsApp</h3>
                <p>Click "Buy via WhatsApp" to start the conversation</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Choose Payment Method</h3>
                <p>We'll discuss the best payment option for you</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Complete Payment</h3>
                <p>Make the payment using your preferred method</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">5</div>
              <div className="step-content">
                <h3>Receive Product</h3>
                <p>Get your digital product delivered instantly</p>
              </div>
            </div>
          </div>
        </div>

        <div className="payment-security">
          <h2>🔒 Security & Trust</h2>
          <div className="security-features">
            <div className="security-feature">
              <h3>🛡️ Secure Transactions</h3>
              <p>All payments are processed through verified and secure channels</p>
            </div>
            <div className="security-feature">
              <h3>💬 Direct Communication</h3>
              <p>Discuss payment details directly with our team via WhatsApp</p>
            </div>
            <div className="security-feature">
              <h3>📞 Customer Support</h3>
              <p>24/7 support available for any payment-related questions</p>
            </div>
            <div className="security-feature">
              <h3>✅ Satisfaction Guarantee</h3>
              <p>We ensure you receive exactly what you ordered</p>
            </div>
          </div>
        </div>

        <div className="payment-cta">
          <h2>Ready to Make a Purchase?</h2>
          <p>Contact us to discuss payment options and complete your order</p>
          <button onClick={handleContactForPayment} className="whatsapp-btn large">
            💬 Contact Us for Payment Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethodsPage;
