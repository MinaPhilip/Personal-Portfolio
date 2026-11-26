const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

menuToggle.addEventListener("click", function() {
    mainNav.classList.toggle("open");
});


const navLinks = document.querySelectorAll("#main-nav a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        mainNav.classList.remove("open");
    });
});



const helloButton = document.getElementById("hello-button");
const welcomeMessage = document.getElementById("welcome-message");

helloButton.addEventListener("click", function() {

    const userName = prompt("What is your name?");

    if (userName !== null && userName.trim() !== "") {
        welcomeMessage.textContent =
            "Welcome to my portfolio, " + userName.trim() + "!";
    } else {
        welcomeMessage.textContent = "Welcome to my portfolio!";
    }

});




const skillForm = document.getElementById("skill-form");
const skillInput = document.getElementById("skill-input");
const extraSkills = document.getElementById("extra-skills");

skillForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const skillName = skillInput.value.trim();

    if (skillName === "") {
        alert("Please enter a skill!");
        return;
    }

    const li = document.createElement("li");

    const skillText = document.createElement("span");
    skillText.textContent = skillName;

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.classList.add("remove-skill");

    removeButton.addEventListener("click", function() {
        li.remove();
    });

    li.appendChild(skillText);
    li.appendChild(removeButton);

    extraSkills.appendChild(li);

    skillInput.value = "";

});


const contactForm = document.getElementById("contact-form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (name === "" || email === "" || message === "") {

        formMessage.textContent = "Please fill in all fields.";
        return;

    }

    if (!emailInput.validity.valid) {

        formMessage.textContent = "Please enter a valid email.";
        return;

    }

    formMessage.textContent =
        "Thank you, " + name + "! Your message is ready.";

    contactForm.reset();

});




const backToTop = document.getElementById("back-to-top");

backToTop.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});




const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        themeToggle.textContent = "Dark Mode";

    } else {

        themeToggle.textContent = "Light Mode";

    }

});



const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(function(card) {

    card.addEventListener("mouseenter", function() {
        card.style.borderColor = "var(--primary-color)";
    });

    card.addEventListener("mouseleave", function() {
        card.style.borderColor = "var(--border-color)";
    });

});
