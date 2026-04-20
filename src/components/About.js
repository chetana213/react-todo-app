import React from 'react';

export default function About() {
  return (
    <div className="card shadow p-5 mx-auto text-center" style={{maxWidth: '800px', borderTop: '5px solid #ffc107'}}>
      <h2 className="text-primary mb-4">About Student Management System</h2>
      <p className="lead text-muted">A modern solution for student data handling, authentication, and communication.</p>
      <div className="row mt-4">
        <div className="col-md-4"><h5>Secure</h5><p>JWT-based authentication</p></div>
        <div className="col-md-4"><h5>Fast</h5><p>React SPA architecture</p></div>
        <div className="col-md-4"><h5>Responsive</h5><p>Bootstrap layout</p></div>
      </div>
    </div>
  );
}