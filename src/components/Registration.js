import React, { useState } from 'react';

export default function Registration() {
  const [formData, setFormData] = useState({
    fullName: '', username: '', email: '', role: 'student', password: '', confirmPassword: ''
  });

  const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) return alert("Passwords match error!");
    console.log("Registered:", formData);
  };

  return (
    <div className="card shadow p-4 mx-auto" style={{maxWidth: '500px'}}>
      <h2 className="text-center text-primary mb-4">Create Account</h2>
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-3" name="fullName" placeholder="Full Name" onChange={handleChange} required />
        <input className="form-control mb-3" name="email" type="email" placeholder="Email" onChange={handleChange} required />
        <select className="form-select mb-3" name="role" onChange={handleChange}>
          <option value="student">Student</option>
          <option value="admin">Admin</option>
        </select>
        <input className="form-control mb-3" name="password" type="password" placeholder="Password" onChange={handleChange} required />
        <input className="form-control mb-3" name="confirmPassword" type="password" placeholder="Confirm Password" onChange={handleChange} required />
        <button className="btn btn-primary w-100" type="submit">Register</button>
      </form>
    </div>
  );
}