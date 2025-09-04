import React from 'react';
import './CEODesk.css'; // Import the CSS file

const CEODesk = () => {
  return (
    <section className="ceo-page">
      <div className="ceo-card">
        {/* Image Placeholder */}
        <div className="ceo-image">
          <div className="image-placeholder">CEO Image</div>
        </div>

        {/* Text Content */}
        <div className="ceo-content">
          <h2 className="ceo-title">Digitally Speaking – From the CEO’s Desk</h2>
          <p className="ceo-quote">
            Everywhere in the business world, the power of digital disruptions has been providing a transformative edge
            to those who understand them. One would hence assume that IT service pioneers with a knack for digital
            know-how should be the leading transformers of their own.
          </p>
          {/*<p className="ceo-name">— Arun Nathani, CEO</p>*/}
        </div>
      </div>
    </section>
  );
};

export default CEODesk;