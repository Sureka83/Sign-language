document.getElementById('signupForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const confirmPasswordError = document.getElementById('confirmPasswordError');

    // Email validation logic
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isEmailValid = emailRegex.test(email);

    // Password validation logic
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChars = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const hasMinLength = password.length >= 8;

    emailError.textContent = '';
    emailError.style.display = 'none';
    passwordError.textContent = ''; // Clear previous error
    passwordError.style.display = 'none';
    confirmPasswordError.textContent = '';
    confirmPasswordError.style.display = 'none';

    let isValid = true;

    if (!isEmailValid) {
        emailError.innerText = "Please enter a valid email address.";
        emailError.style.display = 'block';
        isValid = false;
    }

    if (!(hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChars && hasMinLength)) {
        let msg = "Password must at least contain:\n";
        if (!hasMinLength) msg += "- 8 characters\n";
        if (!hasUpperCase) msg += "- 1 uppercase letter\n";
        if (!hasLowerCase) msg += "- 1 lowercase letter\n";
        if (!hasNumbers) msg += "- 1 number\n";
        if (!hasSpecialChars) msg += "- 1 special character\n";

        passwordError.innerText = msg;
        passwordError.style.display = 'block';
        isValid = false;
    }

    if (password !== confirmPassword) {
        confirmPasswordError.innerText = "Passwords do not match!";
        confirmPasswordError.style.display = 'block';
        isValid = false;
    }

    if (!isValid) return;

    // Check if user already exists in our LocalStorage "database"
    const users = JSON.parse(localStorage.getItem('appUsers')) || [];
    if (users.find(u => u.email === email)) {
        emailError.innerText = "Email is already registered.";
        emailError.style.display = 'block';
        return;
    }

    const btn = document.querySelector('.login-btn');
    const originalText = btn.textContent;
    const mascot = document.querySelector('.mascot');

    // Loading state
    btn.textContent = 'Signing up...';
    btn.style.opacity = '0.9';
    btn.style.transform = 'scale(0.98)';
    mascot.style.transform = 'scale(1.2) rotate(5deg)';

    // Simulate network request
    setTimeout(() => {
        // Save new user to LocalStorage
        users.push({ email, password });
        localStorage.setItem('appUsers', JSON.stringify(users));

        btn.textContent = 'Welcome! 🎉';
        btn.style.background = '#86efac'; // success green
        btn.style.boxShadow = '0 10px 20px rgba(134, 239, 172, 0.4)';
        btn.style.transform = 'scale(1.05)';
        mascot.style.transform = 'scale(1.1)';

        // Redirect to login or index
        setTimeout(() => {
            window.location.href = 'login.html';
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
