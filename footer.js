// ==========================================
// DYNAMIC FOOTER INJECTION
// Used in: ALL HTML Pages (Except Auth Pages)
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    fetch("footer.html")
        .then(response => {
            if (!response.ok) throw new Error("Footer load karne mein masla aaya!");
            return response.text();
        })
        .then(html => {
            document.getElementById("footer-placeholder").innerHTML = html;
        })
        .catch(err => {
            console.error("CORS / Fetch Error:", err);
            document.getElementById("footer-placeholder").innerHTML = "<p style='text-align:center; padding:20px; color:#e74c3c;'><strong>Footer load nahi ho saka!</strong><br>Kripya apne project ko VS Code ke 'Live Server' extension ke zariye run karein taake external HTML files bina kisi security error (CORS) ke chal sakein.</p>";
        });
});