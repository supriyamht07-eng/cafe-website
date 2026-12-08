// Run script after DOM is fully loaded (Module 7.4)
document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile Menu Toggle (Module 7.2 & Module 7.3)
    const menuToggle = document.getElementById("menu-toggle");
    const siteNav = document.getElementById("site-nav");

    if (menuToggle && siteNav) {
        menuToggle.addEventListener("click", function () {
            siteNav.classList.toggle("open");
            if (siteNav.classList.contains("open")) {
                menuToggle.textContent = "Close";
            } else {
                menuToggle.textContent = "Menu";
            }
        });
    }

    // 2. Menu Category Filter on menu.html (Module 6.6, 7.2, 7.3, 7.4)
    const filterButtons = document.querySelectorAll(".filter-btn");
    const menuRows = document.querySelectorAll("#menu-table tbody tr");

    if (filterButtons.length > 0 && menuRows.length > 0) {
        for (let i = 0; i < filterButtons.length; i++) {
            filterButtons[i].addEventListener("click", function (e) {
                const selectedCategory = e.currentTarget.getAttribute("data-category");

                // Update active button styling
                for (let j = 0; j < filterButtons.length; j++) {
                    filterButtons[j].classList.remove("active");
                }
                e.currentTarget.classList.add("active");

                // Show or hide matching table rows
                for (let k = 0; k < menuRows.length; k++) {
                    const rowCategory = menuRows[k].getAttribute("data-category");
                    if (selectedCategory === "all" || rowCategory === selectedCategory) {
                        menuRows[k].classList.remove("hidden-row");
                    } else {
                        menuRows[k].classList.add("hidden-row");
                    }
                }
            });
        }
    }

    // 3. Interactive Photo Spotlight on gallery.html (Module 6.5, 7.3, 7.5 modular arithmetic)
    const spotlightImage = document.getElementById("spotlight-image");
    const spotlightCaption = document.getElementById("spotlight-caption");
    const prevSlideBtn = document.getElementById("prev-slide");
    const nextSlideBtn = document.getElementById("next-slide");

    const cafePhotos = [
        {
            src: "./images/cafe.jpeg",
            alt: "Main dining tables and glass entrance at Deonagar Cafe House",
            caption: "Dining tables and warm entrance lighting"
        },
        {
            src: "./images/cafezoom.jpeg",
            alt: "Indoor seating area ",
            caption: "Indoor dining tables and pendant lighting"
        },
        {
            src: "./images/cafetable.jpeg",
            alt: "Close-up of cafe interior with wooden tables and chairs",
            caption: "Close-up of cafe interior"
        },
        
    ];

    let currentIndex = 0;

    function updateSpotlight(index) {
        spotlightImage.setAttribute("src", cafePhotos[index].src);
        spotlightImage.setAttribute("alt", cafePhotos[index].alt);
        spotlightCaption.textContent = cafePhotos[index].caption;
    }

    if (spotlightImage && prevSlideBtn && nextSlideBtn) {
        nextSlideBtn.addEventListener("click", function () {
            currentIndex = (currentIndex + 1) % cafePhotos.length;
            updateSpotlight(currentIndex);
        });

        prevSlideBtn.addEventListener("click", function () {
            currentIndex = (currentIndex - 1 + cafePhotos.length) % cafePhotos.length;
            updateSpotlight(currentIndex);
        });
    }

   // 4. WhatsApp Form 
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", function () {
        const nameInput = document.getElementById("customer-name");
        const whatsappInput = document.getElementById("customer-whatsapp");
        const guestsInput = document.getElementById("guest-count");
        const messageInput = document.getElementById("customer-message");
        const selectedPurpose = document.querySelector('input[name="purpose"]:checked');

        const cleanName = nameInput.value.trim();
        const cleanWhatsapp = whatsappInput.value.trim();
        const cleanGuests = guestsInput.value.trim();
        const cleanMessage = messageInput.value.trim();
        const purposeText = selectedPurpose ? selectedPurpose.value : "General Question";

        const summaryText =
            "Hello Deonagar Cafe House, I am " + cleanName +
            " (WhatsApp: " + cleanWhatsapp +
            "). Inquiry: " + purposeText +
            ", Guests: " + cleanGuests +
            ". Message: " + cleanMessage;

        formFeedback.textContent = "Opening WhatsApp for " + cleanName + " (" + cleanWhatsapp + ")... Message: " + summaryText;
    });
}
});