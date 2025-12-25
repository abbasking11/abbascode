// Auth JS - Login form validation/simulation
document.addEventListener('DOMContentLoaded', function() {
    // DOM elements
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const togglePassword = document.getElementById('togglePassword');
    const loginBtn = document.getElementById('loginBtn');
    const authMessage = document.getElementById('authMessage');
    const signupLink = document.getElementById('signupLink');
    
    // Demo credentials for simulation
    const demoCredentials = {
        email: 'demo@aspirasys.com',
        password: 'password123'
    };
    
    // Toggle password visibility
    if (togglePassword) {
        togglePassword.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            // Toggle eye icon
            const eyeIcon = this.querySelector('i');
            if (type === 'text') {
                eyeIcon.classList.remove('fa-eye');
                eyeIcon.classList.add('fa-eye-slash');
            } else {
                eyeIcon.classList.remove('fa-eye-slash');
                eyeIcon.classList.add('fa-eye');
            }
        });
    }
    
    // Form validation
    function validateForm() {
        let isValid = true;
        
        // Reset previous errors
        clearErrors();
        
        // Email validation
        if (!emailInput.value.trim()) {
            showError(emailInput, 'Email is required');
            isValid = false;
        } else if (!isValidEmail(emailInput.value)) {
            showError(emailInput, 'Please enter a valid email address');
            isValid = false;
        }
        
        // Password validation
        if (!passwordInput.value) {
            showError(passwordInput, 'Password is required');
            isValid = false;
        } else if (passwordInput.value.length < 6) {
            showError(passwordInput, 'Password must be at least 6 characters');
            isValid = false;
        }
        
        return isValid;
    }
    
    // Show error for a specific input
    function showError(input, message) {
        const formGroup = input.closest('.form-group');
        const errorElement = document.createElement('p');
        errorElement.className = 'error-message';
        errorElement.textContent = message;
        errorElement.style.color = '#EF4444';
        errorElement.style.fontSize = '0.85rem';
        errorElement.style.marginTop = '0.25rem';
        
        formGroup.appendChild(errorElement);
        input.style.borderColor = '#EF4444';
    }
    
    // Clear all errors
    function clearErrors() {
        document.querySelectorAll('.error-message').forEach(error => error.remove());
        document.querySelectorAll('.input-with-icon input').forEach(input => {
            input.style.borderColor = '#E5E7EB';
        });
    }
    
    // Email validation regex
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Form submission
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!validateForm()) {
                return;
            }
            
            // Disable button and show loading state
            loginBtn.disabled = true;
            const originalText = loginBtn.innerHTML;
            loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
            
            // Simulate API call delay
            setTimeout(() => {
                // Check if credentials match demo (for simulation)
                const isDemoUser = 
                    emailInput.value.toLowerCase() === demoCredentials.email && 
                    passwordInput.value === demoCredentials.password;
                
                if (isDemoUser || (emailInput.value && passwordInput.value.length >= 6)) {
                    // Show success message
                    authMessage.style.display = 'block';
                    authMessage.style.backgroundColor = '#10B981';
                    authMessage.querySelector('p').textContent = 'Login successful! Redirecting to dashboard...';
                    
                    // Simulate redirect to dashboard
                    setTimeout(() => {
                        window.location.href = 'pages/dashboard.html';
                    }, 1500);
                } else {
                    // Show error message
                    authMessage.style.display = 'block';
                    authMessage.style.backgroundColor = '#EF4444';
                    authMessage.querySelector('p').textContent = 'Invalid credentials. Please try again.';
                    
                    // Re-enable button
                    loginBtn.disabled = false;
                    loginBtn.innerHTML = originalText;
                    
                    // Hide message after 3 seconds
                    setTimeout(() => {
                        authMessage.style.display = 'none';
                    }, 3000);
                }
            }, 1500);
        });
    }
    
    // Signup link handler (for demo purposes)
    if (signupLink) {
        signupLink.addEventListener('click', function(e) {
            e.preventDefault();
            alert('For demo purposes, please use the demo credentials provided.');
            emailInput.value = demoCredentials.email;
            passwordInput.value = demoCredentials.password;
            
            // Trigger form validation to show fields are filled
            validateForm();
        });
    }
    
    // Auto-fill demo credentials for convenience
    window.addEventListener('load', function() {
        // Check if URL has demo parameter
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.has('demo')) {
            emailInput.value = demoCredentials.email;
            passwordInput.value = demoCredentials.password;
        }
    });
    
    // Add some interactivity to form inputs
    const formInputs = document.querySelectorAll('.input-with-icon input');
    formInputs.forEach(input => {
        // Add focus effect
        input.addEventListener('focus', function() {
            this.closest('.input-with-icon').style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1)';
        });
        
        input.addEventListener('blur', function() {
            this.closest('.input-with-icon').style.boxShadow = 'none';
        });
    });
});