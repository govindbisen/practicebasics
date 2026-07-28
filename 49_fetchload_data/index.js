// Open search ui using key board shortcut 

// Explanation
// ● Listens globally on document.
// ● Detects Ctrl + K or Cmd + K.
// ● preventDefault() stops browser’s default search behavior.
// ● Escape hides and clears the input.

document.getElementById("app").innerHTML = `
<div class="box">
<h2>Keyboard Shortcut</h2>
<button id="btn"> Click to load</button>
<div id="joke" >  </div>
</div>
`;

let btn = document.getElementById("btn")
const joke = document.getElementById("joke");

btn.addEventListener("click", () => {
    fetch("https://official-joke-api.appspot.com/random_joke")
        .then(res => res.json())
        .then((data) => {
            joke.innerHTML = `
                <h3>${data.setup}</h3>
                <p>${data.punchline}</p>
            `;
        })
        .catch(e => console.log("error", e))
        .finally(() => {
            console.log("finished");
        });
});

