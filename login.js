// ==========================================
// LOGIN AUTHENTICATION LOGIC
// Used ONLY in: login.html
// ==========================================
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;
    
    // Sabhi registered users localStorage se nikalein
    let users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Check karein ke user aur password match karte hain ya nahi
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Agar login sahi ho, toh 'loggedInUser' set kar dein (aapka run.js isay read karega)
        localStorage.setItem('loggedInUser', user.email);
        alert("Login successful!");
        // Usi page par wapas le jayein jahan se aaye thay
        const redirectUrl = sessionStorage.getItem('redirectAfterLogin') || "index.html";
        sessionStorage.removeItem('redirectAfterLogin'); // clean up
        window.location.href = redirectUrl;
    } else {
        alert("Invalid email or password!");
    }
});