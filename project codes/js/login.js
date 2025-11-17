// Login Page JavaScript
document.addEventListener('DOMContentLoaded', function () {
  const loginPage = document.getElementById('login-page');
  const mainApp = document.getElementById('main-application');
  const loginForm = document.getElementById('login-form');
  const logoutBtn = document.getElementById('logout-btn');

  // Handle login: Redirects to dogdisplay.html on form submission.
  if (loginForm) {
    loginForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const username = document.getElementById('user-id').value;
      const password = document.getElementById('password').value;
      
      const submitBtn = loginForm.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.textContent : '';
      
      // Show loading state
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Logging in...';
      }
      
      try {
            const response = await fetch("http://localhost:3001/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
});

        const data = await response.json();

        if (response.ok && data.user) {
          // Store user in localStorage
          localStorage.setItem('user', JSON.stringify(data.user));
          
          // Redirect to dogdisplay page
          window.location.href = 'dogdisplay.html';
        } else {
          alert(data.error || 'Invalid credentials. Please try again.');
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
          }
        }
      } catch (error) {
        console.error('Login error:', error);
        alert('Error connecting to server. Please make sure the backend server is running.');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
      }
    });
  }

  // Handle logout
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
      // Remove user from localStorage
      localStorage.removeItem('user');
      if (loginPage) loginPage.style.display = 'flex';
      if (mainApp) mainApp.style.display = 'none';
      if (loginForm) loginForm.reset();
    });
  }
});


