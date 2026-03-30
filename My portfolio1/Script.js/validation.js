
            function sendEmail() {
    let Name = document.getElementById("Name").value.trim();
    let Surname = document.getElementById("Surname").value.trim();
    let Email = document.getElementById("Email").value.trim();
    let Phone = document.getElementById("Phone").value.trim();
    let message = document.getElementById("message").Value.trim();

    // Basic empty check 
    if (Name === "" || Surname === "" || Email === "" || Phone === "" || Message === "") {
        alert("Please fill in all fields!");
        return;
    }


    // Email validation using regex
    let EmailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!EmailRegex.test(Email)) {
        alert("Please enter a valid email address!");
        return;
    }

    // Phone validation using regex (allows numbers, spaces, +, -, and parentheses)
    let PhoneRegex = /^[\+]?[0-9\s\-\(\)]{10,15}$/;
    if (!PhoneRegex.test(Phone)) {
        alert("Please enter a valid phone number (10-15 digits)!");
        return;
    }

    // If all validations pass, send email
    let subject = "New Message from " + Name;
    let body = "Name: " + Name + "Surname: " + Surname + "%0AEmail: " + Email + "%0APhone: " + Phone + "%0A%0AMessage:%0A" + message;

    let mailtoLink = "lesegomashegwane1@gmail.com?subject=" + subject + "&body=" + body;
    window.location.href = mailtoLink;
}
