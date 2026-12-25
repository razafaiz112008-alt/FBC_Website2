
// Select the language dropdown
const languageSelector =
    document.getElementById("language-selector");


// Function to change website language
function changeLanguage(language) {

    // Get translations for selected language
    const selectedTranslations = translations[language];

    // Find all elements that need translation
    const elements = document.querySelectorAll("[data-i18n]");

    // Change the text of each element
    elements.forEach(function(element) {

        // Get the translation key
        const key = element.getAttribute("data-i18n");

        // Replace the existing text
        if (selectedTranslations[key]) {

            element.textContent = selectedTranslations[key];

        }

    });

    // Update page language
    document.documentElement.lang = language;

}


// Listen for language selection
languageSelector.addEventListener("change", function() {

    const selectedLanguage = languageSelector.value;

    changeLanguage(selectedLanguage);

});


// Set default language
changeLanguage("en");


// =========================
// FBC CUSTOMER ENQUIRY FORM
// =========================


// Select the enquiry form
const enquiryForm =
    document.getElementById("enquiry-form");


// Listen for form submission
enquiryForm.addEventListener("submit", function(event) {

    // Prevent normal form submission
    event.preventDefault();


    // Collect customer information
    const customerName =
        document.getElementById("customer-name").value.trim();


    const customerQuantity =
        document.getElementById("customer-quantity").value.trim();


    const customerLocation =
        document.getElementById("customer-location").value.trim();


    // Check that fields are not empty
    if (
        !customerName ||
        !customerQuantity ||
        !customerLocation
    ) {

        alert("Please fill in all the details.");

        return;

    }


    // Create WhatsApp message
    const message =
        `Hello FBC,

I want to enquire about your red clay bricks.

Name: ${customerName}

Required Quantity: ${customerQuantity}

Location: ${customerLocation}

Please share the details and quotation.

Thank you.`;


    // Encode the message for URL
    const encodedMessage =
        encodeURIComponent(message);


    // Create WhatsApp URL
    const whatsappURL =
        `https://wa.me/919064056319?text=${encodedMessage}`;


    // Open WhatsApp
    window.open(whatsappURL, "_blank");

});
