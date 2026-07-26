console.log("ok it is running !!");

//-----------------------------------------------
//-----------------------------------------------
let root = document.querySelector(".root");

function styleButton(button, color) {
    button.style.width = "50px";
    button.style.height = "50px";
    button.style.borderRadius = "50%";
    button.style.backgroundColor = color;

    //aligning text to center 
    button.style.display = "flex";
    button.style.justifyContent = "center";
    button.style.alignItems = "center";
}

const buttons = [
    { text: "Start", color: "red" },
    { text: "Stop", color: "yellow" },
    { text: "Reset", color: "green" }
];


let buttonsElement = {};

for (const item of buttons) {
    let button = document.createElement("div");
    button.classList.add(item.text.toLowerCase());
    button.innerText = item.text;
    styleButton(button, item.color);

    button.style.cursor = "pointer";

    buttonsElement[item.text] = button;

    root.append(button);
}

//------------------------------------------------
//------------------------------------------------
const timeEl = document.getElementById("time");

let timerId = null;
let time = 0;

buttonsElement.Start.addEventListener("click", () => {

    console.log("Start clicked");

    if (timerId !== null) {
        // Agar timer pehle se chal raha hai, to yahin se function ko rok do
        // nahi to timer bar bar start hoga...
        return;
    }


    timerId = setInterval(() => {
        time++;
        timeEl.textContent = time;
    }, 100);

});



buttonsElement.Stop.addEventListener("click", () => {
    clearInterval(timerId);
    // remove the interval reference
    timerId = null;
});


buttonsElement.Reset.addEventListener("click", () => {
    clearInterval(timerId);
    timerId = null;
    time = 0;
    timeEl.textContent = time;

});
