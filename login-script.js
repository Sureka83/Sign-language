document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('passwordError');
    const email = document.getElementById('email').value; // Changed to email
    const emailErrorDiv = document.getElementById('emailError');

    // Email validation logic
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isEmailValid = emailRegex.test(email);

    // Password validation logic
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChars = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const hasMinLength = password.length >= 8;

    errorDiv.textContent = ''; // Clear previous error
    errorDiv.style.display = 'none';
    emailErrorDiv.textContent = '';
    emailErrorDiv.style.display = 'none';

    let isValid = true;

    if (!isEmailValid) {
        emailErrorDiv.innerText = "Please enter a valid email address.";
        emailErrorDiv.style.display = 'block';
        isValid = false;
    }

    if (!(hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChars && hasMinLength)) {
        let msg = "Password must at least contain:\n";
        if (!hasMinLength) msg += "- 8 characters\n";
        if (!hasUpperCase) msg += "- 1 uppercase letter\n";
        if (!hasLowerCase) msg += "- 1 lowercase letter\n";
        if (!hasNumbers) msg += "- 1 number\n";
        if (!hasSpecialChars) msg += "- 1 special character\n";

        errorDiv.innerText = msg;
        errorDiv.style.display = 'block';
        isValid = false;
    }

    if (!isValid) return; // Prevent submission if anything is invalid

    // Verify credentials against LocalStorage "database"
    const users = JSON.parse(localStorage.getItem('appUsers')) || [];
    const user = users.find(u => u.email === email);
    
    if (!user) {
        emailError.innerText = "Account not found. Please sign up.";
        emailError.style.display = 'block';
        return;
    }
    
    if (user.password !== password) {
        errorDiv.innerText = "Incorrect password.";
        errorDiv.style.display = 'block';
        return;
    }

    const btn = document.querySelector('.login-btn');
    const originalText = btn.textContent;
    const mascot = document.querySelector('.mascot');

    // Loading state
    btn.textContent = 'Logging in...';
    btn.style.opacity = '0.9';
    btn.style.transform = 'scale(0.98)';
    mascot.style.transform = 'scale(1.2) rotate(5deg)';

    // Simulate network request
    setTimeout(() => {
        btn.textContent = 'Woohoo! 🎉';
        btn.style.background = '#86efac'; // success green
        btn.style.boxShadow = '0 10px 20px rgba(134, 239, 172, 0.4)';
        btn.style.transform = 'scale(1.05)';
        mascot.style.transform = 'scale(1.1)';

        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }, 1500);
});

// Add some interactive parallax to the mascot
document.addEventListener('mousemove', function (e) {
    const mascotContainer = document.querySelector('.mascot-container');
    const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 50;

    mascotContainer.style.transform = `translateX(-50%) translate(${xAxis}px, ${yAxis}px)`;
});
