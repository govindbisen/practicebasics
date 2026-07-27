// 40) Modal Popup(Open / Close) — DOM
// Goal: Open a modal overlay and close it.

// ● Overlay covers the screen and centers the modal content.
// ● Clicking the overlay(not the inner box) closes it.
// ● Uses.hidden to control visibility.


const openBtn = document.createElement("button");
openBtn.textContent = "Open Modal";
const overlay = document.createElement("div");
overlay.className = "overlay hidden";
const modal = document.createElement("div");
modal.className = "modal";
const title = document.createElement("h2");
title.textContent = "Modal Popup";
const para = document.createElement("p");
para.textContent = "This is a modal created using JavaScript.";
const closeBtn = document.createElement("button");
closeBtn.textContent = "Close";


modal.append(title);
modal.append(para);
modal.append(closeBtn);

overlay.append(modal);

document.body.append(openBtn);
document.body.append(overlay);


const style = document.createElement("style");

style.textContent = `
*{
    margin:0;
    padding:0;
    box-sizing:border-box;
}

body{
    font-family:Arial,sans-serif;
    display:flex;
    justify-content:center;
    align-items:center;
    height:100vh;
}

/* Open Button */
button{
    padding:10px 20px;
    cursor:pointer;
}

/* Full Screen Overlay */
/* inset is shortcut of top 0 bottom 0 left 0 right 0 */
.overlay{
    position:fixed;
    inset:0; 

    display:flex;
    justify-content:center;
    align-items:center;

    background:rgba(0,0,0,.5);
}

/* Modal Box */
.modal{
    background:white;
    padding:25px;
    border-radius:8px;
    width:320px;
    text-align:center;
}

/* Hide Element */
.hidden{
    display:none;
}
`;

document.head.append(style);

/**
 * step 3
 */

openBtn.addEventListener("click", () => {
    overlay.classList.remove("hidden");
});

closeBtn.addEventListener("click", () => {
    overlay.classList.add("hidden");
});