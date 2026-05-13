// ==========================================
// SIGNUP REGISTRATION LOGIC
// Used ONLY in: signup.html
// ==========================================
document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('signupEmail').value.trim().toLowerCase();
    const password = document.getElementById('signupPassword').value;
    
    // Pehle se bane hue users localStorage se get karein
    let users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Check karein ke is email se pehle hi account toh nahi bana
    const userExists = users.some(user => user.email === email);
    
    if (userExists) {
        alert("An account is already registered with this email! Please log in.");
    } else {
        // Agar naya email hai, toh use save kar lein
        users.push({ email: email, password: password });
        localStorage.setItem('users', JSON.stringify(users));
        
        alert("Account created successfully! Please log in to continue.");
        window.location.href = "login.html"; // Login page par bhej dein
    }
});