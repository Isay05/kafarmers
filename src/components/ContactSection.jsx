import { useState } from 'react';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert('Message sent! We will get back to you soon.');
    setForm({ name: '', email: '', message: '' });
  }

  return (
    <section id="contact" className="contact-section">
      <div className="contact-section__overlay" />
      <div className="contact-section__inner">
        <div className="contact-section__form-col">
          <h2 className="contact-section__title">Contact Us</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form__row">
              <div className="contact-form__field">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={handleChange}
                  className="contact-form__input"
                  required
                />
              </div>
              <div className="contact-form__field">
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={handleChange}
                  className="contact-form__input"
                  required
                />
              </div>
            </div>
            <div className="contact-form__field contact-form__field--full">
              <textarea
                name="message"
                placeholder="Message"
                value={form.message}
                onChange={handleChange}
                className="contact-form__textarea"
                rows={5}
                required
              />
            </div>
            <button type="submit" className="btn-send">Send Message</button>
          </form>
        </div>
        <div className="contact-section__divider" />
        <div className="contact-section__info-col">
          <div className="contact-info__item">
            <span className="contact-info__label">Phone</span>
            <span className="contact-info__value">+63 912 345 6789</span>
          </div>
          <div className="contact-info__item">
            <span className="contact-info__label">Email</span>
            <span className="contact-info__value">kafarmerslechon@gmail.com</span>
          </div>
          <div className="contact-info__item">
            <span className="contact-info__label">Address</span>
            <span className="contact-info__value">Arayat Pampanga</span>
          </div>
        </div>
      </div>
    </section>
  );
}
