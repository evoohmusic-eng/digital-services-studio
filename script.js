
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// Close the mobile menu after selecting a link

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation menu");

        menuToggle.textContent = "☰";

    });

});

// =====================================
// PROJECT 004 - CLIENT ENQUIRY SYSTEM
// =====================================

const enquiryForm = document.getElementById("enquiryForm");

if (enquiryForm) {

    enquiryForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Collect customer information
        const customerName = document.getElementById("customerName").value.trim();
        const customerEmail = document.getElementById("customerEmail").value.trim();
        const serviceType = document.getElementById("serviceType").value;
        const budget = document.getElementById("budget").value;
        const projectDetails = document.getElementById("projectDetails").value.trim();

        // Check required information
        if (!customerName || !serviceType || !projectDetails) {
            alert("Please complete all required fields.");
            return;
        }

        // Create WhatsApp message
        const message = `
Hello Evolve Digital Studio!

I would like to make a project enquiry.

CUSTOMER DETAILS
Name: ${customerName}
Email: ${customerEmail || "Not provided"}

SERVICE REQUESTED
${serviceType}

ESTIMATED BUDGET
${budget}

PROJECT DESCRIPTION
${projectDetails}

I look forward to discussing this project with you.
        `;

        // Your Evolve Digital Studio WhatsApp number
        const whatsappNumber = "255753510981";

        // Encode message for WhatsApp
        const whatsappURL =
            "https://wa.me/" + whatsappNumber +
            "?text=" + encodeURIComponent(message);

        // Open WhatsApp
        window.open(whatsappURL, "_blank");

    });

}
