// Registration Form Validation
document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault();
    let isValid = true;

    // Username validation
    const username = document.getElementById('username').value;
    const usernameError = document.getElementById('usernameError');
    if (username.trim() === '' || username.length < 5) {
        usernameError.textContent = 'Username must be at least 5 characters long.';
        isValid = false;
    } else {
        usernameError.textContent = '';
    }

    // Password validation
    const password = document.getElementById('password').value;
    const passwordError = document.getElementById('passwordError');
    if (password.trim() === '' || password.length < 8) {
        passwordError.textContent = 'Password must be at least 8 characters long.';
        isValid = false;
    } else {
        passwordError.textContent = '';
    }

    // Confirm Password validation
    const confirmPassword = document.getElementById('confirmPassword').value;
    const confirmPasswordError = document.getElementById('confirmPasswordError');
    if (confirmPassword !== password) {
        confirmPasswordError.textContent = 'Passwords do not match.';
        isValid = false;
    } else {
        confirmPasswordError.textContent = '';
    }

    if (isValid) {
        alert('Registration successful!');
        // Here you would typically send the data to the server
    }
});

// Forgot Password Form Validation
document.getElementById('forgotPasswordForm').addEventListener('submit', function(event) {
    event.preventDefault();
    let isValid = true;

    // Email validation
    const email = document.getElementById('email').value;
    const emailError = document.getElementById('emailError');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        emailError.textContent = 'Please enter a valid email address.';
        isValid = false;
    } else {
        emailError.textContent = '';
        
        
        const existingEmails = ['user@example.com', 'nandinirebelly@gmail.com']; // Mock data
        if (!existingEmails.includes(email)) {
            emailError.textContent = 'This email is not associated with any account.';
            isValid = false;
        }
    }

    if (isValid) {
        alert('Password reset link sent to your email!');
        // Here you would typically send a reset email
    }
});

// Navigation functions
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));

    // Show the selected section
    const selectedSection = document.getElementById(sectionId);
    if (selectedSection) {
        selectedSection.classList.add('active');
    }
}

// Dynamic Content Loading for books
function loadBook(category) {
    const bookDetails = document.getElementById('bookDetails');
    let content = '';

    if (category === 'fiction') {
        content = `
            <div class="book">
                <h2>The Great Gatsby</h2>
                <p>Author: F. Scott Fitzgerald</p>
                <p>Price: $10.99</p>
                <p>Description: A classic novel about the American Dream.</p>
            </div>
            <div class="book">
                <h2>To Kill a Mockingbird</h2>
                <p>Author: Harper Lee</p>
                <p>Price: $12.99</p>
                <p>Description: A story of racial injustice and childhood innocence.</p>
            </div>
        `;
    } else if (category === 'nonfiction') {
        content = `
            <div class="book">
                <h2>Sapiens: A Brief History of Humankind</h2>
                <p>Author: Yuval Noah Harari</p>
                <p>Price: $14.99</p>
                <p>Description: A sweeping narrative of human history.</p>
            </div>
            <div class="book">
                <h2>Educated</h2>
                <p>Author: Tara Westover</p>
                <p>Price: $13.99</p>
                <p>Description: A memoir about education and family.</p>
            </div>
        `;
    } else if (category === 'science') {
        content = `
            <div class="book">
                <h2>A Brief History of Time</h2>
                <p>Author: Stephen Hawking</p>
                <p>Price: $13.99</p>
                <p>Description: An introduction to cosmology.</p>
            </div>
            <div class="book">
                <h2>The Gene: An Intimate History</h2>
                <p>Author: Siddhartha Mukherjee</p>
                <p>Price: $16.99</p>
                <p>Description: A history of genetics.</p>
            </div>
        `;
    }

    bookDetails.innerHTML = content;
}

// Initialize the home section as active on page load
document.addEventListener('DOMContentLoaded', function() {
    showSection('home');
});
