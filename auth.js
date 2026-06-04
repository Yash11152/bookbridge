/**
 * Authentication Module
 * Handles User Registration and Login logic.
 * Relies on storage.js for data persistence.
 */

document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('registerForm');
    const loginForm = document.getElementById('loginForm');

    // ------------------------------------------------------------------
    // HANDLE REGISTRATION
    // ------------------------------------------------------------------
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Gather input values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const password = document.getElementById('password').value;

            // Basic Validation
            if (!name || !email || !phone || !password) {
                alert('Please fill in all fields');
                return;
            }

            if (!validateEmail(email)) {
                alert('Please enter a valid email address');
                return;
            }

            // Check if user already exists in storage
            const users = storage.getUsers();
            if (users.some(u => u.email === email)) {
                alert('An account with this email already exists.');
                return;
            }

            // Create new user object
            const newUser = {
                id: Date.now().toString(), // Simple ID generation using timestamp
                name,
                email,
                phone,
                password // Note: In a real production app, passwords must be hashed!
            };

            // Save to LocalStorage and Redirect
            storage.saveUser(newUser);
            alert('Registration successful! Please login.');
            window.location.href = 'login.html';
        });
    }

    // ------------------------------------------------------------------
    // HANDLE LOGIN
    // ------------------------------------------------------------------
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;

            if (!email || !password) {
                alert('Please fill in all fields');
                return;
            }

            // Verify credentials against stored users
            const users = storage.getUsers();
            const user = users.find(u => u.email === email && u.password === password);

            if (user) {
                // Set active session
                storage.setCurrentUser(user);
                alert(`Welcome back, ${user.name}!`);
                window.location.href = 'index.html'; // Redirect to Home
            } else {
                alert('Invalid email or password.');
            }
        });
    }
});

/**
 * Helper: Validates email format using Regex
 * @param {string} email 
 * @returns {boolean}
 */
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}
