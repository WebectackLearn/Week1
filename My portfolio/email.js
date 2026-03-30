document.querySelector( 'button').addEventListerner( 'click', function(event) {
                event.preventDefault(); //prevet the default form sunmission behavior
                alert('Yor Application has been submitted. We will contact you soon. Thank you for choosing us as your service providers!');

                const name = document.getElementById('name').value;
                const surname = document.getElementById('Surname').value;
                const email = document.getElementById('email').value;
                const service = document.getElementById('service').value;
                const message = document.getElementById('message').value;

                const body = `Name: ${encodeURIComponent(name)}&Surname: ${encodeURIComponent(surname)}&Email: ${encodeURIComponent(email)}&Service: ${encodeURIComponent(service)}&Message: ${encodeURIComponent(message)}`;
                const mailtoLink = `lesegomashegwane1@gmail.com?subject=Application%20form&body=${body}`;

                window.location.href = mailtolink;

            })

           function sendEmail() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();

    // Basic empty check
    if (name === "" || email === "" || phone === "" || message === "") {
        alert("Please fill in all fields!");
        return;
    }

    // Email validation using regex
    let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
        alert("Please enter a valid email address!");
        return;
    }

    // Phone validation using regex (allows numbers, spaces, +, -, and parentheses)
    let phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,15}$/;
    if (!phoneRegex.test(phone)) {
        alert("Please enter a valid phone number (10-15 digits)!");
        return;
    }

    // If all validations pass, send email
    let subject = "New Message from " + name;
    let body = "Name: " + name + "%0AEmail: " + email + "%0APhone: " + phone + "%0A%0AMessage:%0A" + message;

    let mailtoLink = "your-email@gmail.com?subject=" + subject + "&body=" + body;
    window.location.href = mailtoLink;
}