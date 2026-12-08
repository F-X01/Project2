const projectList = document.querySelector("#project-list");
const darkModeButton = document.querySelector("#dark-mode");
const savedCount = document.querySelector("#saved-count");

let saved = 0;

// Display project cards
function displayProjects() {
    if (projectList) {
        projects.forEach(function (project) {
            projectList.innerHTML += `
                <div class="col-12 md:col-6 lg:col-3">
                    <div class="card">
                        <img src="${project.image}" alt="${project.title}">
                        <div class="card-body">
                            <h3 class="card-title">${project.title}</h3>
                            <p class="card-category">${project.category}</p>
                            <p class="card-text">${project.description}</p>
                            ${
                                project.id === 1
                                ? `<a href="detail.html" class="btn-solid theme-primary">View Details</a>`
                                : `<button type="button" class="btn-solid theme-primary" data-bs-toggle="dialog" data-bs-target="#project-${project.id}">View Details</button>`
                            }
                            <button type="button" class="save-button" aria-pressed="false">Save</button>
                        </div>
                    </div>
                    <dialog class="dialog" id="project-${project.id}" aria-labelledby="title-${project.id}">
                        <div class="dialog-header">
                            <h2 id="title-${project.id}">${project.title}</h2>
                            <button type="button" class="btn-close" data-bs-dismiss="dialog" aria-label="Close"></button>
                        </div>
                        <div class="dialog-body">
                            <p>${project.description}</p>
                            <p>Category: ${project.category}</p>
                            <p>Year: ${project.year}</p>
                            <p>Tools: ${project.tools}</p>
                        </div>
                    </dialog>
                </div>
            `;
        });
    }
}

displayProjects();

// Toggle dark mode
function toggleDarkMode() {
    const currentTheme = document.documentElement.getAttribute("data-bs-theme");

    if (currentTheme === "dark") {
        document.documentElement.setAttribute("data-bs-theme", "light");
        darkModeButton.textContent = "Dark Mode";
        darkModeButton.setAttribute("aria-pressed", "false");
    } else {
        document.documentElement.setAttribute("data-bs-theme", "dark");
        darkModeButton.textContent = "Light Mode";
        darkModeButton.setAttribute("aria-pressed", "true");
    }
}

if (darkModeButton) {
    darkModeButton.addEventListener("click", toggleDarkMode);
}

// Save or remove a project
function toggleSave(event) {
    const button = event.currentTarget;

    if (button.classList.contains("saved")) {
        button.classList.remove("saved");
        button.textContent = "Save";
        button.setAttribute("aria-pressed", "false");
        saved--;
    } else {
        button.classList.add("saved");
        button.textContent = "Saved";
        button.setAttribute("aria-pressed", "true");
        saved++;
    }

    savedCount.textContent = saved;
}

const saveButtons = document.querySelectorAll(".save-button");

saveButtons.forEach(function (button) {
    button.addEventListener("click", toggleSave);
});

const readMoreButton = document.querySelector("#read-more");
const moreContent = document.querySelector("#more-content");

// Show or hide additional information
function toggleReadMore() {
    if (moreContent.hidden) {
        moreContent.hidden = false;
        readMoreButton.textContent = "Show Less";
        readMoreButton.setAttribute("aria-expanded", "true");
    } else {
        moreContent.hidden = true;
        readMoreButton.textContent = "Read More";
        readMoreButton.setAttribute("aria-expanded", "false");
    }
}

if (readMoreButton) {
    readMoreButton.addEventListener("click", toggleReadMore);
}

const message = document.querySelector("#message");
const characterCount = document.querySelector("#character-count");

// Update the character counter
function updateCharacterCount() {
    characterCount.textContent = message.value.length + " / 500 characters";
}

if (message) {
    message.addEventListener("input", updateCharacterCount);
}

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

// Display form feedback
function submitForm(event) {
    event.preventDefault();

    formStatus.textContent = "Thank you! This is a demo form. No message was sent.";

    contactForm.reset();
    updateCharacterCount();
}

if (contactForm) {
    contactForm.addEventListener("submit", submitForm);
}