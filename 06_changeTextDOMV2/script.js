const button = document.getElementById("addHtmlBtn");
const targetArea = document.getElementById("targetArea");

button.addEventListener("click", () => {
    // 1. Create a new <div> element
    const newDiv = document.createElement("div");
    
    // 2. Add properties (classes, text, styles)
    newDiv.classList.add("dynamic-card");
    newDiv.textContent = "I am a safely created dynamic element!";
    newDiv.style.color = "blue"; // Optional inline styling

    // 3. Append (add) it to your target area on the page
    targetArea.appendChild(newDiv);
});
