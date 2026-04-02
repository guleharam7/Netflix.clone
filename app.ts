// Elements ko select karna with Types
const form = document.getElementById('membership-form') as HTMLFormElement;
const emailInput = document.getElementById('user-email') as HTMLInputElement;
const messageDisplay = document.getElementById('message') as HTMLParagraphElement;

if (form) {
    form.addEventListener('submit', (e: Event) => {
        e.preventDefault(); // Page reload rokne ke liye

        const email: string = emailInput.value;

        if (email) {
            // "Same to same" working ka feel dene ke liye
            messageDisplay.innerText = `Setting up your account for: ${email}...`;
            messageDisplay.style.color = "#00df00"; // Success color

            // Simulate redirect
            setTimeout(() => {
                alert("Welcome! Redirecting to setup page...");
                // window.location.href = "/next-page"; 
            }, 1000);
        }
    });
}