// Footer.js - Simple site footer
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-auto">
      <div className="container text-center">
        <p className="mb-1">
          <i className="bi bi-calendar-event me-2"></i>
          <strong>Campus Event Management System</strong>
        </p>
        <p className="text-muted small mb-0">
          Built with React, Node.js, Express &amp; MongoDB &mdash; MERN Stack Project
        </p>
      </div>
    </footer>
  );
};

export default Footer;
