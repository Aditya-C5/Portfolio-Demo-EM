import React, { useState } from 'react';
import { Mail, Phone, Linkedin, Github, MapPin, Send } from 'lucide-react';
import { toast } from '../hooks/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock form submission
    toast({
      title: 'Message Sent!',
      description: 'Thank you for reaching out. I\'ll get back to you soon.',
    });

    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="section-padding section-alt">
      <div className="container-custom">
        <div className="section-header">
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">Let's Connect</h2>
          <p className="section-description">
            Interested in collaboration or have a project in mind? I'd love to hear from you.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3 className="contact-info-title">Contact Information</h3>
            <p className="contact-info-text">
              Feel free to reach out through any of these channels. I typically respond within 24 hours.
            </p>

            <div className="contact-links">
              <a href="mailto:adityassingh65@gmail.com" className="contact-link">
                <Mail size={20} />
                <span>adityassingh65@gmail.com</span>
              </a>
              <a href="tel:6576318854" className="contact-link">
                <Phone size={20} />
                <span>657-631-8854</span>
              </a>
              <a
                href="https://www.linkedin.com/in/rushtoaditya"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                <Linkedin size={20} />
                <span>linkedin.com/in/rushtoaditya</span>
              </a>
              <a href="#" className="contact-link">
                <Github size={20} />
                <span>GitHub Profile</span>
              </a>
              <div className="contact-link">
                <MapPin size={20} />
                <span>Malvern, PA</span>
              </div>
            </div>

            <div className="availability-badge">
              <div className="availability-dot"></div>
              Available for immediate hiring
            </div>
          </div>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name" className="form-label">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="Your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="your.email@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message" className="form-label">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="form-textarea"
                placeholder="Tell me about your project or opportunity..."
              />
            </div>

            <button type="submit" className="form-submit">
              <Send size={20} />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;