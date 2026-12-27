const form = document.querySelector("#signup-form");
const formView = document.querySelector("#form-view");
const successView = document.querySelector("#success-view");
const passwordInput = document.querySelector("#password");
const toggleButton = document.querySelector("#toggle-password");
const inputs = [...form.querySelectorAll("input")];

// Use our messages instead of the browser's default popups
form.noValidate = true;

const passwordRules = {
    length: (value) => value.length >= 8,
    upper: (value) => /[A-Z]/.test(value),
    lower: (value) => /[a-z]/.test(value),
    number: (value) => /\d/.test(value),
};

// Each validator returns an error message, or "" when the value is valid
const validators = {
    fullName(value) {
        const name = value.trim();
        if (!name) return "Enter your full name.";
        if (name.length < 2) return "Name must be at least 2 characters.";
        if (!/^[\p{L}\p{M} .'-]+$/u.test(name) || !/\p{L}/u.test(name)) {
            return "Use letters, spaces, dots, hyphens or apostrophes only.";
        }
        return "";
    },

    email(value) {
        const email = value.trim();
        if (!email) return "Enter your email address.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
            return "Enter a valid email, like name@example.com.";
        }
        return "";
    },

    phone(value) {
        if (!value.trim()) return "Enter your phone number.";
        // Indian mobile: optional +91, then 10 digits starting 6-9
        const digits = value.replace(/[\s-]/g, "");
        if (!/^(\+91)?[6-9]\d{9}$/.test(digits)) {
            return "Enter a 10-digit mobile number starting with 6-9.";
        }
        return "";
    },

    password(value) {
        if (!value) return "Create a password.";
        const allMet = Object.values(passwordRules).every((rule) => rule(value));
        return allMet ? "" : "Meet all four password rules above.";
    },
};

const hints = {
    fullName: "Your first and last name.",
    email: "Example: name@example.com",
    phone: "10 digits. You can add +91 in front.",
    password: "",
};

const touched = new Set();

function showMessage(input, text, type = "") {
    const message = document.querySelector(`#${input.id}-message`);
    message.textContent = text;
    message.className = `message ${type}`;
}

function validateField(input) {
    const error = validators[input.id](input.value);

    input.setAttribute("aria-invalid", String(Boolean(error)));
    showMessage(input, error || "Looks good.", error ? "error" : "success");

    return !error;
}

function updateRules() {
    document.querySelectorAll("[data-rule]").forEach((item) => {
        const met = passwordRules[item.dataset.rule](passwordInput.value);
        item.classList.toggle("met", met);
    });
}

inputs.forEach((input) => {
    // Focus: show a hint, unless there is already an error to fix
    input.addEventListener("focus", () => {
        if (input.getAttribute("aria-invalid") !== "true") {
            showMessage(input, hints[input.id]);
        }
    });

    // Blur: the user has finished with this field, so validate it
    input.addEventListener("blur", () => {
        touched.add(input.id);
        validateField(input);
    });

    // Typing: re-check live after the first visit, or as soon as it is valid
    input.addEventListener("input", () => {
        if (input === passwordInput) updateRules();

        if (touched.has(input.id) || !validators[input.id](input.value)) {
            validateField(input);
        }
    });
});

function setPasswordVisible(visible) {
    passwordInput.type = visible ? "text" : "password";
    toggleButton.textContent = visible ? "Hide" : "Show";
}

// Keeps focus in the password field when the button is tapped
toggleButton.addEventListener("pointerdown", (event) => event.preventDefault());

toggleButton.addEventListener("click", () => {
    setPasswordVisible(passwordInput.type === "password");
});

form.addEventListener("submit", (event) => {
    event.preventDefault();

    // map() runs every field, so all errors appear together
    const results = inputs.map((input) => {
        touched.add(input.id);
        return validateField(input);
    });

    const firstInvalid = results.indexOf(false);

    if (firstInvalid !== -1) {
        inputs[firstInvalid].focus();
        return;
    }

    const name = form.elements.fullName.value.trim();
    const email = form.elements.email.value.trim();

    // textContent, not innerHTML, so typed input is never run as HTML
    document.querySelector("#success-text").textContent =
        `Thanks, ${name}. You registered with ${email}.`;

    resetForm();
    formView.hidden = true;
    successView.hidden = false;
    document.querySelector("#success-title").focus();
});

function resetForm() {
    form.reset();
    touched.clear();
    setPasswordVisible(false);
    updateRules();

    inputs.forEach((input) => {
        input.removeAttribute("aria-invalid");
        showMessage(input, "");
    });
}

document.querySelector("#reset-button").addEventListener("click", () => {
    successView.hidden = true;
    formView.hidden = false;
    inputs[0].focus();
});
