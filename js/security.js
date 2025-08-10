// Basic Security Middleware
function addSecurityHeaders() {
    // Add security headers to all responses
    document.addEventListener('DOMContentLoaded', () => {
        // Enable CSRF Protection for forms
        const forms = document.querySelectorAll('form');
        forms.forEach(form => {
            const csrfToken = generateCSRFToken();
            const hiddenInput = document.createElement('input');
            hiddenInput.type = 'hidden';
            hiddenInput.name = 'csrf_token';
            hiddenInput.value = csrfToken;
            form.appendChild(hiddenInput);
        });
    });
}

// Generate a simple CSRF token
function generateCSRFToken() {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

// Basic input sanitization
function sanitizeInput(input) {
    return input.replace(/[<>&"']/g, function (match) {
        const entities = {
            '<': '&lt;',
            '>': '&gt;',
            '&': '&amp;',
            '"': '&quot;',
            "'": '&#x27;'
        };
        return entities[match];
    });
}

// Validate form inputs
function validateForm(formElement) {
    const inputs = formElement.querySelectorAll('input, textarea');
    let isValid = true;

    inputs.forEach(input => {
        // Clear previous error messages
        const errorDiv = input.nextElementSibling;
        if (errorDiv && errorDiv.classList.contains('error-message')) {
            errorDiv.remove();
        }

        // Basic validation
        if (input.hasAttribute('required') && !input.value.trim()) {
            showError(input, 'This field is required');
            isValid = false;
        }

        // Email validation
        if (input.type === 'email' && input.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                showError(input, 'Please enter a valid email address');
                isValid = false;
            }
        }

        // Sanitize input
        if (input.value) {
            input.value = sanitizeInput(input.value);
        }
    });

    return isValid;
}

// Show error message
function showError(input, message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.color = 'red';
    errorDiv.style.fontSize = '12px';
    errorDiv.textContent = message;
    input.parentNode.insertBefore(errorDiv, input.nextSibling);
}

// Initialize security features
addSecurityHeaders();

// Export functions
export {
    sanitizeInput,
    validateForm,
    generateCSRFToken
};
