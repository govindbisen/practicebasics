

// =======================
// FORM CREATION
// =======================

const form = document.createElement("form");
document.body.appendChild(form);

function createInput(type, placeholder) {
    const input = document.createElement("input");
    input.type = type;
    input.placeholder = placeholder;
    form.appendChild(input);
    form.appendChild(document.createElement("br"));
    return input;
}

const nameInput = createInput("text", "Enter Name");
const emailInput = createInput("email", "Enter Email");
const passwordInput = createInput("password", "Enter Password");
const ageInput = createInput("number", "Enter Age");


// =======================
// RADIO BUTTON
// =======================

const genderTitle = document.createElement("h4");
genderTitle.innerText = "Gender";
form.appendChild(genderTitle);

const male = document.createElement("input");
male.type = "radio";
male.name = "gender";
male.value = "Male";

const maleLabel = document.createElement("label");
maleLabel.innerText = "Male";

form.appendChild(male);
form.appendChild(maleLabel);

const female = document.createElement("input");
female.type = "radio";
female.name = "gender";
female.value = "Female";

const femaleLabel = document.createElement("label");
femaleLabel.innerText = "Female";

form.appendChild(female);
form.appendChild(femaleLabel);

form.appendChild(document.createElement("br"));


// =======================
// SELECT BOX
// =======================

const country = document.createElement("select");

const defaultOption = document.createElement("option");
defaultOption.value = "";
defaultOption.innerText = "-- Select Country --";

const india = document.createElement("option");
india.value = "India";
india.innerText = "India";

const usa = document.createElement("option");
usa.value = "USA";
usa.innerText = "USA";

const japan = document.createElement("option");
japan.value = "Japan";
japan.innerText = "Japan";

country.append(defaultOption, india, usa, japan);

form.appendChild(country);
form.appendChild(document.createElement("br"));
form.appendChild(document.createElement("br"));


// =======================
// CHECKBOX
// =======================

const terms = document.createElement("input");
terms.type = "checkbox";

const termsLabel = document.createElement("label");
termsLabel.innerText = " Accept Terms & Conditions";

form.appendChild(terms);
form.appendChild(termsLabel);
form.appendChild(document.createElement("br"));
form.appendChild(document.createElement("br"));


// =======================
// BUTTON
// =======================

const btn = document.createElement("button");
btn.type = "button";
btn.innerText = "Submit";
form.appendChild(btn);


// =======================
// ERROR FUNCTION
// =======================

function showError(msg) {
    const p = document.createElement("p");
    p.className = "error";
    p.style.color = "red";
    p.innerText = msg;
    form.appendChild(p);
}


// =======================
// VALIDATION
// =======================


btn.addEventListener("click", () => {

    document.querySelectorAll(".error").forEach(e => e.remove());

    let valid = true;

    // Name
    if (nameInput.value.trim().length < 2) {
        showError("Name must be at least 2 characters.");
        valid = false;
    }

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(emailInput.value.trim())) {
        showError("Invalid Email.");
        valid = false;
    }

    // Password
    if (passwordInput.value.length < 6) {
        showError("Password must be at least 6 characters.");
        valid = false;
    }

    // Age
    if (ageInput.value === "" || Number(ageInput.value) < 18) {
        showError("Age must be 18 or above.");
        valid = false;
    }

    // Radio
    const gender = document.querySelector('input[name="gender"]:checked');

    if (!gender) {
        showError("Please select a gender.");
        valid = false;
    }

    // Select
    if (country.value === "") {
        showError("Please select a country.");
        valid = false;
    }

    // Checkbox
    if (!terms.checked) {
        showError("Please accept Terms & Conditions.");
        valid = false;
    }

    if (valid) {
        alert("Form Submitted Successfully ");

        console.log({
            name: nameInput.value,
            email: emailInput.value,
            password: passwordInput.value,
            age: ageInput.value,
            gender: gender.value,
            country: country.value
        });
    }

});
/*
btn.type = "submit";

form.addEventListener("submit", (e) => {

    e.preventDefault(); // Prevent page reload

    // Remove old errors
    document.querySelectorAll(".error").forEach(el => el.remove());

    let ok = true;

    // Name
    if (nameInput.value.trim().length < 2) {
        showError("Name must be at least 2 characters.");
        ok = false;
    }

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(emailInput.value.trim())) {
        showError("Invalid Email.");
        ok = false;
    }

    // Password
    if (passwordInput.value.length < 6) {
        showError("Password must be at least 6 characters.");
        ok = false;
    }

    // Age
    if (Number(ageInput.value) < 18) {
        showError("Age must be at least 18.");
        ok = false;
    }

    // Radio
    const gender = document.querySelector(
        'input[name="gender"]:checked'
    );

    if (!gender) {
        showError("Please select a gender.");
        ok = false;
    }

    // Select
    if (country.value === "") {
        showError("Please select a country.");
        ok = false;
    }

    // Checkbox
    if (!terms.checked) {
        showError("Accept Terms & Conditions.");
        ok = false;
    }

    if (ok) {
        alert("Form Submitted Successfully ✅");
    }
});




document.body.style.margin = "0";
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.background = "#f4f4f4";

document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.height = "100vh";

form.style.background = "white";
form.style.padding = "25px";
form.style.borderRadius = "10px";
form.style.boxShadow = "0 0 10px rgba(0,0,0,.2)";
form.style.width = "350px";

[nameInput, emailInput, passwordInput, ageInput].forEach(input => {
    input.style.width = "100%";
    input.style.padding = "10px";
    input.style.margin = "8px 0";
    input.style.border = "1px solid #ccc";
    input.style.borderRadius = "5px";
    input.style.boxSizing = "border-box";
});

country.style.width = "100%";
country.style.padding = "10px";
country.style.margin = "10px 0";
country.style.border = "1px solid #ccc";
country.style.borderRadius = "5px";

btn.style.width = "100%";
btn.style.padding = "12px";
btn.style.background = "#007bff";
btn.style.color = "white";
btn.style.border = "none";
btn.style.borderRadius = "5px";
btn.style.cursor = "pointer";
btn.style.fontSize = "16px";

btn.onmouseover = () => btn.style.background = "#0056b3";
btn.onmouseout = () => btn.style.background = "#007bff";

genderTitle.style.marginBottom = "10px";

male.style.marginRight = "5px";
female.style.marginLeft = "20px";
female.style.marginRight = "5px";

terms.style.marginTop = "10px";

document.querySelectorAll("label").forEach(label => {
    label.style.fontSize = "14px";
});

function showError(msg) {
    const p = document.createElement("p");
    p.className = "error";
    p.innerText = msg;
    p.style.color = "red";
    p.style.fontSize = "13px";
    p.style.margin = "5px 0";
    form.appendChild(p);
}

*/