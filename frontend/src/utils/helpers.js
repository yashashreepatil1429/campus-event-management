// helpers.js - Reusable utility functions used across components

// Format a date string to a readable format like "20 Dec 2024"
export const formatDate = (dateString) => {
  if (!dateString) return '';
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-IN', options);
};

// Check if an event date is in the past
export const isEventPast = (dateString) => {
  return new Date(dateString) < new Date();
};

// Return Bootstrap badge color based on event category
export const getCategoryColor = (category) => {
  const colors = {
    Technical: 'primary',
    Cultural: 'warning',
    Sports: 'success',
    Workshop: 'info',
    Seminar: 'secondary',
    Academic: 'danger',
    Other: 'dark',
  };
  return colors[category] || 'secondary';
};

// Truncate text to a max length and add "..."
export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
};

// Extract error message from an axios error response
export const getErrorMessage = (error) => {
  return error.response?.data?.message || error.message || 'Something went wrong';
};
