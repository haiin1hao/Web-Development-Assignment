function validateForm(event) {
    event.preventDefault();

    let valid = true;
    
    document.getElementById("firstNameError").innerHTML = "";
    document.getElementById("lastNameError").innerHTML = "";
    document.getElementById("phoneError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("messageError").innerHTML = "";

    const firstName = document.getElementById("firstName").value;
    if (!/^[a-zA-Z]+$/.test(firstName)) {
        document.getElementById("firstNameError").innerHTML = "First name must contain only letters.";
        valid = false;
    }

    const lastName = document.getElementById("lastName").value;
    if (!/^[a-zA-Z]+$/.test(lastName)) {
        document.getElementById("lastNameError").innerHTML = "Last name must contain only letters.";
        valid = false;
    }

    const phoneNumber = document.getElementById("phoneNumber").value;
    if (!/^\d{1,10}$/.test(phoneNumber)) {
        document.getElementById("phoneError").innerHTML = "Phone number must be numeric and up to 10 digits.";
        valid = false;
    }

    const email = document.getElementById("email").value;
    const emailErrorDiv = document.getElementById("emailError");
    const emailRegex = /^[^@\s]+@(?:gmail\.com|yahoo\.com|outlook\.com|hotmail\.com)$/;
    if (!emailRegex.test(email)) {
        emailErrorDiv.innerHTML = "Email must be valid and from an allowed domain (e.g., @gmail.com).";
        valid = false;
    }

    const message = document.getElementById("message").value;
    if (message.trim() === "") {
        document.getElementById("messageError").innerHTML = "Message cannot be empty.";
        valid = false;
    }

    if (valid) {
        if (confirm("Form submitted successfully! Do you want to go back to the homepage?")) {
            window.location.href = "index.html";  
        }
    }
}

window.onload = function() {
    document.getElementById("contactForm").onsubmit = validateForm;
};
