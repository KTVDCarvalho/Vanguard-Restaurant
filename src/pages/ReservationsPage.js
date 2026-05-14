import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

// ReservationsPage renders the booking form and a map/contact section.
// It stores the input values in state and shows a confirmation message after submit.
export function ReservationsPage() {
  const [formState, setFormState] = useState({ name: '', email: '', date: '', time: '', people: '2', message: '' });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormState((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    // Send email using EmailJS
    emailjs.send(
      'YOUR_SERVICE_ID', // Replace with your EmailJS service ID
      'YOUR_TEMPLATE_ID', // Replace with your EmailJS template ID
      {
        name: formState.name,
        email: formState.email,
        date: formState.date,
        time: formState.time,
        people: formState.people,
        message: formState.message,
      },
      'YOUR_PUBLIC_KEY' // Replace with your EmailJS public key
    ).then((result) => {
      console.log(result.text);
      setSubmitted(true);
    }, (error) => {
      console.log(error.text);
      alert('Error sending email. Please try again.');
    });
  }

  return (
    <section className="page-section reservations-page">
      <div className="section-header">
        <span className="eyebrow">Reservations</span>
        <h2>Book your table</h2>
        <p>Fill out the form below and secure your dining experience with us.</p>
      </div>

      <div className="reservations-grid">
        <form className="reservation-form" onSubmit={handleSubmit}>
          <label>
            Full name
            <input type="text" name="name" value={formState.name} onChange={handleChange} required />
          </label>
          <label>
            Email
            <input type="email" name="email" value={formState.email} onChange={handleChange} required />
          </label>
          <label>
            Date
            <input type="date" name="date" value={formState.date} onChange={handleChange} required />
          </label>
          <label>
            Time
            <input type="time" name="time" value={formState.time} onChange={handleChange} required />
          </label>
          <label>
            Guests
            <select name="people" value={formState.people} onChange={handleChange}>
              <option value="1">1 guest</option>
              <option value="2">2 guests</option>
              <option value="3">3 guests</option>
              <option value="4">4 guests</option>
              <option value="5">5 guests</option>
              <option value="6">6 or more</option>
            </select>
          </label>
          <label>
            Special request
            <textarea name="message" value={formState.message} onChange={handleChange} rows="4" />
          </label>
          <p className="form-note">We’ll confirm your table within 2 hours — and if needed, our staff may call to finalize details.</p>
          <button type="submit" className="button button-primary">
            Send reservation
          </button>
          {submitted && (
            <p className="success-message">
              Thank you! Your reservation has been received. We will confirm by email as soon as possible.
            </p>
          )}
        </form>

        <div className="reservation-details">
          <div className="details-card">
            <h3>Location</h3>
            <p>45 World Flavors Ave — Lisbon, Portugal.</p>
            <iframe
              title="Restaurant location"
              src="https://maps.google.com/maps?q=Lisbon,Portugal&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="details-card">
            <h3>Contact</h3>
            <p>Phone: +351 xxx xxx xxx</p>
            <p>Email: <a href="mailto:reservations@vanguardrestaurant.com">reservations@vanguardrestaurant.com</a></p>
            <p>Hours: Tuesday to Sunday — 12:00 to 23:00</p>
          </div>
        </div>
      </div>
    </section>
  );
}
