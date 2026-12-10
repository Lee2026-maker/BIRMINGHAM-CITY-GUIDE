// Navigation
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

if (menuBtn && navbar) {
    menuBtn.addEventListener("click", function() {
        navbar.classList.toggle("active");
    });

    const links = navbar.querySelectorAll("a");

    links.forEach(function(link) {
        link.addEventListener("click", function() {
            navbar.classList.remove("active");
        });
    });
}


// Load saved favourites
let favourites = JSON.parse(localStorage.getItem("favourites")) || [];

// Page elements
const favouriteButtons = document.querySelectorAll(".favourite-btn");
const favouriteCount = document.getElementById("favourite-count");
const favouriteList = document.getElementById("favourite-list");
const favouritesContainer = document.getElementById("favourites-container");


// Save favourites
function saveFavourites() {
    localStorage.setItem("favourites", JSON.stringify(favourites));
}


// Get attraction details
function getAttractionDetails(button) {
    const card = button.closest(".card");

    if (!card) return null;

    const heading = card.querySelector("h3");
    const image = card.querySelector("img");
    const description = card.querySelector("p");

    if (!heading || !image || !description) return null;

    return {
        name: heading.textContent.trim(),
        image: image.src,
        alt: image.alt,
        description: description.textContent.trim()
    };
}


// Update favourites display
function updateFavourites() {

    const count = favourites.length;

    if (favouriteCount) {
        favouriteCount.textContent =
            "You have " + count + " saved attractions.";
    }

    // Update the separate Favourites page
    if (favouritesContainer) {

        favouritesContainer.innerHTML = "";

        if (count === 0) {
            favouritesContainer.innerHTML =
                "<p>No favourite attractions saved yet.</p>";
        }

        favourites.forEach(function(attraction) {

            const card = document.createElement("div");
            card.className = "card";

            if (typeof attraction === "string") {
                attraction = {
                    name: attraction,
                    image: "",
                    alt: "",
                    description: ""
                };
            }

            if (attraction.image) {
                const image = document.createElement("img");
                image.src = attraction.image;
                image.alt = attraction.alt || attraction.name;
                card.appendChild(image);
            }

            const content = document.createElement("div");
            content.className = "card-content";

            const heading = document.createElement("h3");
            heading.textContent = attraction.name;

            const description = document.createElement("p");
            description.textContent = attraction.description ||
                "Saved favourite attraction.";

            const removeButton = document.createElement("button");
            removeButton.className = "remove-btn";
            removeButton.textContent = "♥ Remove from Favourites";

            removeButton.addEventListener("click", function() {
                removeFavourite(attraction.name);
            });

            content.appendChild(heading);
            content.appendChild(description);
            content.appendChild(removeButton);

            card.appendChild(content);
            favouritesContainer.appendChild(card);
        });
    }

    // Update the Home page favourites section
    if (favouriteList) {
        favouriteList.innerHTML = "";

        if (count === 0) {
            favouriteList.innerHTML =
                "<p>No favourite attractions saved yet.</p>";
        }

        favourites.forEach(function(attraction) {
            const name = typeof attraction === "string"
                ? attraction
                : attraction.name;

            const item = document.createElement("p");
            item.textContent = name;

            favouriteList.appendChild(item);
        });
    }

    // Update attraction buttons
    favouriteButtons.forEach(function(button) {

        const details = getAttractionDetails(button);

        if (!details) return;

        const saved = favourites.some(function(item) {
            return (typeof item === "string" ? item : item.name)
                === details.name;
        });

        button.textContent = saved
            ? "♥ Added to Favourites"
            : "♡ Add to Favourites";
    });

    saveFavourites();
}


// Add to favourites
favouriteButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const attraction = getAttractionDetails(button);

        if (!attraction) return;

        const alreadySaved = favourites.some(function(item) {
            return (typeof item === "string" ? item : item.name)
                === attraction.name;
        });

        if (!alreadySaved) {
            favourites.push(attraction);
            updateFavourites();
        }
    });
});


// Remove from favourites
function removeFavourite(name) {

    favourites = favourites.filter(function(item) {
        return (typeof item === "string" ? item : item.name) !== name;
    });

    updateFavourites();
}


// Display saved favourites on page load
updateFavourites();

// Contact Form Confirmation

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const formMessage = document.getElementById("formMessage");

        formMessage.textContent = "Thank you for contacting Birmingham Explorer! Your message has been received. Our team will get back to you as soon as possible.";

        formMessage.style.color = "#176b70";
        formMessage.style.fontWeight = "bold";
        formMessage.style.marginTop = "15px";

        contactForm.reset();
    });
}

// Improvement to menu button


menuBtn.addEventListener("click", function() {
    navbar.classList.toggle("active");
});


//Interactibe Map Search JavaScript//

document.getElementById("map-search-form")
.addEventListener("submit", function(event) {     event.preventDefault();      
const location = document.getElementById("location-search").value;      
const map = document.getElementById("location-map");      map.src = "[https://www.google.com/maps?q=](https://www.google.com/maps?q=)" +         encodeURIComponent(location) + "&output=embed"; });

