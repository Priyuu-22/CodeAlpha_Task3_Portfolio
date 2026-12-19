
// =====================================
// PRIYANKA KURLIYE - PORTFOLIO JAVASCRIPT
// =====================================


// 1. MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");

        menuBtn.setAttribute("aria-expanded", String(isOpen));

        const menuIcon = menuBtn.querySelector("i");

        if (menuIcon) {
            menuIcon.className = isOpen
                ? "fas fa-xmark"
                : "fas fa-bars";
        }
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");

            menuBtn.setAttribute("aria-expanded", "false");

            const menuIcon = menuBtn.querySelector("i");

            if (menuIcon) {
                menuIcon.className = "fas fa-bars";
            }
        });
    });
}


// SMOOTH NAVIGATION FIX

document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const targetId = this.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            history.replaceState(null, "", targetId);
        }

    });

});


// 2. DARK / LIGHT THEME

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    const themeIcon = themeToggle.querySelector("i");

    function applyTheme(theme) {
        const isLight = theme === "light";

        document.body.classList.toggle("light-theme", isLight);

        if (themeIcon) {
            themeIcon.className = isLight
                ? "fas fa-sun"
                : "fas fa-moon";
        }

        try {
            localStorage.setItem("portfolioTheme", theme);
        } catch (error) {
            console.warn("Theme preference could not be saved.");
        }
    }

    let savedTheme = "dark";

    try {
        savedTheme = localStorage.getItem("portfolioTheme") || "dark";
    } catch (error) {
        console.warn("Could not load saved theme.");
    }

    applyTheme(savedTheme);

    themeToggle.addEventListener("click", () => {
        const currentlyLight =
            document.body.classList.contains("light-theme");

        applyTheme(currentlyLight ? "dark" : "light");
    });
}


// 3. AUTOMATIC FOOTER YEAR

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// 4. SCROLL REVEAL ANIMATIONS

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    document.querySelectorAll(
        ".about-content, .skill-card, .project-card, .education-card, .contact-content"
    ).forEach(element => {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });
}


// 5. PROFILE PHOTO UPLOAD

const photoUpload = document.getElementById("photoUpload");

const profileImage = document.getElementById("profileImage");

const photoPlaceholder = document.getElementById("photoPlaceholder");

const uploadText = document.getElementById("uploadText");

const PHOTO_STORAGE_KEY = "portfolioPhoto";


function updatePhotoButton() {

    if (uploadText) {
        uploadText.textContent = "Change Photo";
    }

}


function showProfilePhoto(source) {

    if (!profileImage) return;

    profileImage.src = source;

    profileImage.style.display = "block";

    if (photoPlaceholder) {
        photoPlaceholder.style.display = "none";
    }

    updatePhotoButton();

}


if (profileImage) {

    profileImage.addEventListener("error", () => {

        if (photoPlaceholder) {
            photoPlaceholder.style.display = "flex";
        }

        profileImage.style.display = "none";

    });

}


let savedPhoto = null;

try {

    savedPhoto = localStorage.getItem(PHOTO_STORAGE_KEY);

} catch (error) {

    console.warn("Could not load saved photo.");

}


if (savedPhoto) {
    showProfilePhoto(savedPhoto);
}


if (photoUpload && profileImage) {

    photoUpload.addEventListener("change", event => {

        const file = event.target.files[0];

        if (!file) return;


        // Validate image type

        if (!file.type.startsWith("image/")) {

            alert("Please choose a valid image file.");

            photoUpload.value = "";

            return;

        }


        // Maximum image size: 2 MB

        if (file.size > 2 * 1024 * 1024) {

            alert("Please choose an image smaller than 2 MB.");

            photoUpload.value = "";

            return;

        }


        const reader = new FileReader();

        reader.onload = () => {

            const imageData = reader.result;

            showProfilePhoto(imageData);

            try {

                localStorage.setItem(
                    PHOTO_STORAGE_KEY,
                    imageData
                );

            } catch (error) {

                alert(
                    "Photo changed, but could not be saved in this browser. Use assets/profile.jpg for your permanent portfolio photo."
                );

            }

        };


        reader.onerror = () => {

            alert("Unable to read the selected image.");

        };


        reader.readAsDataURL(file);

    });

}


// 6. ACTIVE NAVIGATION LINK

const pageSections = document.querySelectorAll("main section[id]");

const navigationLinks = document.querySelectorAll(".nav-links a");


window.addEventListener("scroll", () => {

    let activeSection = "home";

    pageSections.forEach(section => {

        if (window.scrollY >= section.offsetTop - 160) {

            activeSection = section.id;

        }

    });


    navigationLinks.forEach(link => {

        link.classList.toggle(
            "active-link",
            link.getAttribute("href") === `#${activeSection}`
        );

    });

}, { passive: true });


// 7. CONTACT FORM

// FormSubmit handles the actual email submission.
// Do not prevent the default submission for a valid form.

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", event => {

        if (!contactForm.checkValidity()) {

            event.preventDefault();

            contactForm.reportValidity();

        }

    });

}


// 8. CONSOLE MESSAGE

console.log("Priyanka's Portfolio Loaded Successfully!");
