// Spinner.js - Reusable loading spinner
import React from 'react';

const Spinner = ({ message = 'Loading...' }) => {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5">
      <div className="spinner-border text-primary mb-3" role="status">
        <span className="visually-hidden">{message}</span>
      </div>
      <p className="text-muted">{message}</p>
    </div>
  );
};

export default Spinner;
