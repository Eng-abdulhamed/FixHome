function chooseService(service) {
    document.getElementById("service").value = service;

    document.getElementById("serviceForm").scrollIntoView({
        behavior: "smooth"
    });
}


// Change Language
function changeLanguage() {

    const currentLanguage = document.documentElement.lang;
    const newLanguage = currentLanguage === "ar" ? "en" : "ar";

    document.documentElement.lang = newLanguage;
    document.documentElement.dir = newLanguage === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-en][data-ar]").forEach(function(element) {

        const translation = element.getAttribute("data-" + newLanguage);

        if (element.hasAttribute("placeholder")) {
            element.placeholder = translation;
        } else {
            element.textContent = translation;
        }

    });

    document.querySelector(".navbar button").textContent =
        newLanguage === "ar" ? "English" : "العربية";
}


// WhatsApp Form
const form = document.getElementById("serviceForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const service = document.getElementById("service").value;
    const problem = document.getElementById("problem").value;
    const address = document.getElementById("address").value;

    const currentLanguage = document.documentElement.lang;

let message;
const serviceName = service === "Electrician" ? "كهربائي" : "سباك";
if (currentLanguage === "ar") {

    message =
    "طلب جديد من FixHome\n" +
    "الاسم: " + name + "\n" +
    "رقم الهاتف: " + phone + "\n" +
    "الخدمة: " + serviceName + "\n" +
    "المشكلة: " + problem + "\n" +
    "العنوان: " + address;
} else {

    message =
        "New FixHome Request\n" +
        "Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Service: " + service + "\n" +
        "Problem: " + problem + "\n" +
        "Address: " + address;

}

    const whatsappNumber = "966531297009";

    const whatsappURL =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

});