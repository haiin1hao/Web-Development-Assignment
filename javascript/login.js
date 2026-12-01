function validateEmail(email) {
           const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
           return emailRegex.test(email);
       }


       function validatePasswordLength(password) {
           return password.length >= 8;
       }


       function showError(elementId, errorMessage) {
           const errorElement = document.getElementById(elementId);
           errorElement.textContent = errorMessage;
       }


       function hideError(elementId) {
           const errorElement = document.getElementById(elementId);
           errorElement.textContent = '';
       }


       // Event listener for the login form
       document.getElementById('login-form').addEventListener('submit', (event) => {
           event.preventDefault();


           const email = document.getElementById('username').value;
           const password = document.getElementById('password').value;


           const emailError = document.getElementById('username-error');
           const passwordError = document.getElementById('password-error');


           hideError('username-error');
           hideError('password-error');


           if (!validateEmail(email)) {
               showError('username-error', 'Invalid email address');
               return;
           }


           if (!validatePasswordLength(password)) {
               showError('password-error', 'Password must be at least 8 characters');
               return;
           }


           // If both email and password are valid, submit the form or perform other actions
           alert('Login successful! Redirecting to homepage...');
           window.location.href = '../html/index.html'; // Replace with your actual homepage URL
       });


       // Event listener for the register form
       document.getElementById('register-form').addEventListener('submit', (event) => {
           event.preventDefault();


           const email = document.getElementById('new-username').value;
           const password = document.getElementById('new-password').value;


           const emailError = document.getElementById('new-username-error');
           const passwordError = document.getElementById('new-password-error');


           hideError('new-username-error');
           hideError('new-password-error');


           if (!validateEmail(email)) {
               showError('new-username-error', 'Invalid email address');
               return;
           }


           if (!validatePasswordLength(password)) {
               showError('new-password-error', 'Password must be at least 8 characters');
               return;
           }


           // If both email and password are valid, submit the form or perform other actions
           alert('Registration successful! Redirecting to homepage...');
           window.location.href = '../html/index.html'; // Replace with your actual homepage URL
       });


       const loginContainer = document.getElementById('login-container');
       const registerContainer = document.getElementById('register-container');


       function showRegister() {
           loginContainer.style.display = 'none';
           registerContainer.style.display = 'block';
       }


       function showLogin() {
           registerContainer.style.display = 'none';
           loginContainer.style.display = 'block';
       }