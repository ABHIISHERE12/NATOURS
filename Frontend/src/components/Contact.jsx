import React from 'react';

const Contact = () => {
  return (
    <>
      <section id="contact" className="grid-row" aria-label="Contact Section Header">
        <div className="col">
          <div className="label">CONTACT</div>
        </div>
        <div className="col mobile-hide"></div>
        <div className="col span-2">
          <h2 className="text-large">
            Ready for your next adventure?
          </h2>
        </div>
      </section>

      <section className="grid-row" style={{ borderBottom: 'none' }} aria-label="Contact Details">
        <div className="col span-2 p-0">
          <img 
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1500" 
            alt="Mountain Landscape" 
            className="contact-image" 
            loading="lazy"
          />
        </div>
        <div className="col span-2 p-0">
          <div className="contact-content">
            <address className="contact-details" style={{ fontStyle: 'normal' }}>
              <div>
                <div className="label">Office</div>
                <p className="text-body" style={{ margin: 0 }}>1244 Explorer Way<br/>Portland, Oregon 97205</p>
              </div>
              <div>
                <div className="label">Inquiries</div>
                <p className="text-body" style={{ margin: 0 }}>
                  <a href="mailto:hello@natours.studio" style={{ color: 'inherit', textDecoration: 'none' }}>hello@natours.studio</a>
                  <br/>
                  <a href="tel:+15550192838" style={{ color: 'inherit', textDecoration: 'none' }}>+1 (555) 019-2838</a>
                </p>
              </div>
            </address>

            <div className="map-placeholder" style={{ padding: 0, overflow: 'hidden' }} aria-label="Interactive Map">
              <iframe
                title="Natours Office Map"
                src="https://maps.google.com/maps?q=Portland,%20Oregon%2097205&t=&z=13&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, display: 'block', minHeight: '350px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
