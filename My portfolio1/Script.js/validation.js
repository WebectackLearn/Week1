document.getElementById("form").addEventListener("submit"), function(event) {
    event.preventDefault();
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || phone === "" || message === "") {
        alert("Please fill in all fields!");
        return;
    }

    let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
        alert("Please enter a valid email address!");
        return;
    }

    
    let phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,15}$/;
    if (!phoneRegex.test(phone)) {
        alert("Please enter a valid phone number (10-15 digits)!");
        return;
    }

    
    let subject = "New Message from " + name;
    let body = "Name: " + name + "%0AEmail: " + email + "%0APhone: " + phone + "%0AMessage: " + message;

    let mailtoLink = "lesegomashegwane1@gmail.com=" + subject + "&body=" + body;
    window.location.href = mailtoLink;
}