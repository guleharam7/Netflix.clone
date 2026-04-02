document.getElementById('membership-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('user-email').value;
    alert("Working! Processing for: " + email);
});