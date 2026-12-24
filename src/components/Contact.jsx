
import { company } from '../data/content';
import {
  MapPin,
  Phone,
  Mail,
  Clock
} from 'lucide-react';

import './contact.css';

export default function Contact() {
  const send = (e) => {
    e.preventDefault();

    const d = new FormData(e.target);

    const body = `Name: ${d.get('name')}
Phone: ${d.get('phone')}

${d.get('message')}`;

    window.location.href = `mailto:${company.email}?subject=Website enquiry&body=${encodeURIComponent(body)}`;
  };

  // WhatsApp number - country code included
  const whatsappNumber = company.phone.replace(/\D/g, '');

  return (
    <section id="contact" className="section dark">
      <div className="wrap two">

        <div className="contact-info">
          <h2>Talk to us</h2>

          {/* LOCATION */}
          <a
            className="contact-item contact-link"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address)}`}
            target="_blank"
            rel="noreferrer"
          >
            <div className="contact-icon">
              <MapPin />
            </div>
            <div>
              <h4>Our Address</h4>
              <p>{company.address}</p>
            </div>
          </a>

          {/* WHATSAPP */}
          <a
            className="contact-item contact-link"
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
          >
            <div className="contact-icon">
              <Phone />
            </div>
            <div>
              <h4>Phone Number</h4>
              <p>{company.phone}</p>
            </div>
          </a>

          {/* EMAIL */}
          <a
            className="contact-item contact-link"
            href={`mailto:${company.email}`}
          >
            <div className="contact-icon">
              <Mail />
            </div>
            <div>
              <h4>Email Address</h4>
              <p>{company.email}</p>
            </div>
          </a>

          {/* WORKING HOURS */}
          <div className="contact-item">
            <div className="contact-icon">
              <Clock />
            </div>
            <div>
              <h4>Working Hours</h4>
              <p>{company.hours}</p>
            </div>
          </div>

          <a
            className="btn"
            target="_blank"
            rel="noreferrer"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address)}`}
          >
            <MapPin size={18} />
            Open in Google Maps
          </a>
        </div>

        <form onSubmit={send}>
          <label>
            Name
            <input name="name" required />
          </label>

          <label>
            Phone
            <input name="phone" type="tel" required />
          </label>

          <label>
            What work do you need help with?
            <textarea name="message" rows="4" required />
          </label>

          <button className="btn" type="submit">
            Open email to send
          </button>
        </form>

      </div>
    </section>
  );
}
