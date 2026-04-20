import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name:'', email:'', subject:'', message:'' });

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <div className="card shadow p-4 mx-auto" style={{maxWidth: '600px', borderTop: '5px solid #dc3545'}}>
      <h2 className="text-center mb-4">Contact Us</h2>
      <form onSubmit={(e) => { e.preventDefault(); console.log(formData); alert('Message Sent!'); }}>
        <div className="row mb-3">
          <div className="col"><input className="form-control" name="name" placeholder="Name" onChange={handleChange} required /></div>
          <div className="col"><input className="form-control" type="email" name="email" placeholder="Email" onChange={handleChange} required /></div>
        </div>
        <div className="mb-3"><input className="form-control" name="subject" placeholder="Subject" onChange={handleChange} required /></div>
        <div className="mb-3"><textarea className="form-control" name="message" rows="4" placeholder="Your Message" onChange={handleChange} required></textarea></div>
        <button className="btn btn-danger w-100" type="submit">Send Message</button>
      </form>
    </div>
  );
}