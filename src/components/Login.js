import React, { useState } from 'react';

export default function Login() {
  const [formData, setFormData] = useState({ identifier: '', password: '' });

  const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});

  return (
    <div className="card shadow p-4 mx-auto" style={{maxWidth: '400px'}}>
      <h2 className="text-center text-primary mb-4">Login</h2>
      <form onSubmit={(e) => { e.preventDefault(); console.log(formData); }}>
        <input className="form-control mb-3" name="identifier" placeholder="Email or Username" onChange={handleChange} required />
        <input className="form-control mb-3" name="password" type="password" placeholder="Password" onChange={handleChange} required />
        <button className="btn btn-success w-100" type="submit">Login</button>
      </form>
    </div>
  );
}