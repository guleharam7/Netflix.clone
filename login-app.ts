const loginForm = document.getElementById('loginForm') as HTMLFormElement;
const userInput = document.getElementById('userIdentifier') as HTMLInputElement;

if (loginForm && userInput) {
    loginForm.addEventListener('submit', (e: Event) => {
        e.preventDefault();
        
        const value: string = userInput.value.trim();
        
        if (value) {
            console.log("Attempting sign in for:", value);
            alert("Checking details for: " + value);
            
        } else {
            alert("Please enter a valid email or phone number");
        }
    });
}