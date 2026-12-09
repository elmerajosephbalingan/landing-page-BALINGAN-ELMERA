let home = document.querySelector(".hero");

let homePrev = document.getElementById("homePrev");
let homeNext = document.getElementById("homeNext");

let backgroundDots = document.querySelectorAll(".bg-dot");

let backgroundIndex = 0;


let backgroundImages = [
    "Assets/home-bg1.jpg",
    "Assets/home-bg2.jpg",
    "Assets/home-bg3.jpg"
];



function changeBackground() {

    home.classList.remove("bg2", "bg3");

    if (backgroundIndex === 1) {
        home.classList.add("bg2");
    }

    else if (backgroundIndex === 2) {
        home.classList.add("bg3");
    }

    backgroundDots.forEach(function(dot, index) {

        dot.classList.remove("active");

        if (index === backgroundIndex) {
            dot.classList.add("active");
        }

    });

}


// NEXT BACKGROUND

if (homeNext) {

    homeNext.addEventListener("click", function() {

        backgroundIndex++;

        if (backgroundIndex >= backgroundImages.length) {
            backgroundIndex = 0;
        }

        changeBackground();

    });

}

if (homePrev) {

    homePrev.addEventListener("click", function() {

        backgroundIndex--;

        if (backgroundIndex < 0) {
            backgroundIndex = backgroundImages.length - 1;
        }

        changeBackground();

    });

}

backgroundDots.forEach(function(dot) {

    dot.addEventListener("click", function() {

        backgroundIndex = Number(this.dataset.bg);

        changeBackground();

    });

});

backgroundImages.forEach(function(image) {

    let img = new Image();

    img.src = image;

});

function toggleSkill(card) {

    card.classList.toggle("active");

}

let skillCards = document.querySelectorAll(".skill-card");

skillCards.forEach(function(card) {

    card.addEventListener("click", function() {

        skillCards.forEach(function(otherCard) {

            if (otherCard !== card) {
                otherCard.classList.remove("active");
            }

        });

    });

});


let sections = document.querySelectorAll("main section[id]");

let navLinks = document.querySelectorAll(".nav-links a");

let navLinksContainer = document.getElementById("navLinks");

let menuToggle = document.getElementById("menuToggle");

window.addEventListener("scroll", function() {

    let current = "";

    sections.forEach(function(section) {

        let sectionTop = section.offsetTop - 150;

        let sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            current = section.getAttribute("id");

        }

    });


    navLinks.forEach(function(link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        // REMOVE ACTIVE CLASS

        navLinks.forEach(function(item) {

            item.classList.remove("active");

        });

        // ADD ACTIVE CLASS TO CLICKED LINK

        this.classList.add("active");

        if (navLinksContainer) {
            navLinksContainer.classList.remove("open");
            navLinksContainer.classList.remove("show");
        }

    });

});

if (menuToggle && navLinksContainer) {

    menuToggle.addEventListener("click", function() {

        navLinksContainer.classList.toggle("open");

    });

}

document.addEventListener("click", function(event) {

    if (!menuToggle || !navLinksContainer) {
        return;
    }

    let clickedInsideMenu =
        navLinksContainer.contains(event.target);

    let clickedMenuButton =
        menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedMenuButton) {

        navLinksContainer.classList.remove("open");
        navLinksContainer.classList.remove("show");

    }

});

let year = document.getElementById("year");

if (year) {

    year.textContent = new Date().getFullYear();

}
