// Import Vercel Analytics
import { inject } from '@vercel/analytics';

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
  console.log('Application initialized');
  
  // Inject Vercel Analytics
  inject();
  
  // Your application code here
  const app = document.getElementById('app');
  if (app) {
    app.innerHTML = '<h1>Welcome to My Brunch App with Vercel Analytics</h1>';
  }
});
