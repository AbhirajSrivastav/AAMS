/*document.addEventListener('DOMContentLoaded', () => {
    const authForm = document.getElementById('auth-form');
    const passwordInput = document.querySelector('input[type="password"]');
    const submitBtn = document.querySelector('.signup-btn');
    
    // --- 1. Toggle Logic ---
    // This function handles the UI switch between Registration and Login
    window.toggleAuth = () => {
        const title = document.getElementById('form-title');
        const subtitle = document.getElementById('form-subtitle');
        const regFields = document.getElementById('registration-fields');
        const termsDiv = document.querySelector('.terms');
        const toggleText = document.querySelector('.toggle-auth p');

        if (authForm.getAttribute('action') === '/register') {
            // SWITCH TO LOGIN MODE
            authForm.setAttribute('action', '/login');
            title.innerText = "Welcome Back";
            subtitle.innerText = "Please enter your credentials to sign in.";
            submitBtn.textContent = "SIGN IN";
            
            regFields.style.display = "none";
            termsDiv.style.display = "none";
            
            toggleText.innerHTML = 'New here? <a href="javascript:void(0)" onclick="toggleAuth()">Create an Account</a>';
        } else {
            // SWITCH TO REGISTER MODE
            authForm.setAttribute('action', '/register');
            title.innerText = "30-day free trial.";
            subtitle.innerText = "No credit card required. Cancel anytime.";
            submitBtn.textContent = "FREE SIGN UP";
            
            regFields.style.display = "block";
            termsDiv.style.display = "block";
            
            toggleText.innerHTML = 'Already have an account? <a href="javascript:void(0)" onclick="toggleAuth()">Sign In</a>';
        }
    };

    // --- 2. Form Validation & Submission ---
    authForm.addEventListener('submit', (e) => {
        const isRegistration = authForm.getAttribute('action') === '/register';
        
        // Only validate Phone and Terms if we are in "Register" mode
        if (isRegistration) {
            const phone = document.querySelector('input[name="phone"]').value;
            const termsChecked = document.getElementById('terms').checked;
            const phoneRegex = /^[6-9]\d{9}$/;

            if (!phoneRegex.test(phone)) {
                e.preventDefault();
                alert("Please enter a valid 10-digit Indian mobile number.");
                return;
            }

            if (!termsChecked) {
                e.preventDefault();
                alert("You must agree to the Terms and Conditions to proceed.");
                return;
            }
        }

        // Generic UI feedback for both Login and Register
        submitBtn.textContent = isRegistration ? "CREATING ACCOUNT..." : "SIGNING IN...";
        submitBtn.style.opacity = "0.7";
        submitBtn.disabled = true;
    });
});*/
document.addEventListener('DOMContentLoaded', () => {
    const authForm = document.getElementById('auth-form');
    const passwordInput = document.querySelector('input[type="password"]');
    const submitBtn = document.getElementById('submit-btn'); // Updated to use ID
    
    // --- 1. Updated Toggle Logic ---
    window.toggleAuth = () => {
        const title = document.getElementById('form-title');
        const subtitle = document.getElementById('form-subtitle');
        const regFields = document.getElementById('registration-fields');
        const termsDiv = document.querySelector('.terms');
        const termsCheck = document.getElementById('terms');
        const toggleText = document.querySelector('.toggle-auth p');
        const nameInput = document.querySelector('input[name="name"]');
        const phoneInput = document.querySelector('input[name="phone"]');

        if (authForm.getAttribute('action') === '/register') {
            // SWITCH TO LOGIN MODE
            authForm.setAttribute('action', '/login');
            title.innerText = "Sign In to Your Account";
            if (subtitle) subtitle.innerText = "Please enter your credentials to sign in.";
            submitBtn.textContent = "SIGN IN";
            
            regFields.style.display = "none";
            if (termsDiv) termsDiv.style.display = "none";
            
            // REMOVE REQUIRED so form can submit in login mode
            nameInput.required = false;
            phoneInput.required = false;
            termsCheck.required = false;

            toggleText.innerHTML = 'New here? <a href="javascript:void(0)" onclick="toggleAuth()">Create an Account</a>';
        } else {
            // SWITCH TO REGISTER MODE
            authForm.setAttribute('action', '/register');
            title.innerText = "30-day free trial.";
            if (subtitle) subtitle.innerText = "No credit card required. Cancel anytime.";
            submitBtn.textContent = "FREE SIGN UP";
            
            regFields.style.display = "block";
            if (termsDiv) termsDiv.style.display = "block";
            
            // RE-ENABLE REQUIRED for registration
            nameInput.required = true;
            phoneInput.required = true;
            termsCheck.required = true;

            toggleText.innerHTML = 'Already have an account? <a href="javascript:void(0)" onclick="toggleAuth()">Sign In</a>';
        }
    };

    // --- 2. Form Validation & Submission ---
    authForm.addEventListener('submit', (e) => {
        const isRegistration = authForm.getAttribute('action') === '/register';
        
        if (isRegistration) {
            const phone = document.querySelector('input[name="phone"]').value;
            const termsChecked = document.getElementById('terms').checked;
            const phoneRegex = /^[6-9]\d{9}$/;

            if (!phoneRegex.test(phone)) {
                e.preventDefault();
                alert("Please enter a valid 10-digit Indian mobile number.");
                return;
            }

            if (!termsChecked) {
                e.preventDefault();
                alert("You must agree to the Terms and Conditions to proceed.");
                return;
            }
        }

        // UI feedback
        submitBtn.textContent = isRegistration ? "CREATING ACCOUNT..." : "SIGNING IN...";
        submitBtn.style.opacity = "0.7";
        submitBtn.disabled = true;
    });
});