// localStorage.setItem("notes", ["This is first note", "Second note"])
// let notes = ["This is first note", "Second note"];
// localStorage.setItem("notes", JSON.stringify(notes));

// let notes = localStorage.getItem("notes")

let notes = JSON.parse(localStorage.getItem("notes")) || [];
console.log(notes)


const app = document.getElementById("app")

const newDiv = document.createElement("div")
const input = document.createElement("input")
const ul = document.createElement('ul')
// ul.innerText = notes.map((note) => <li>{note}</li>)
notes.forEach((note) => {
    const li = document.createElement('li');
    li.textContent = note;
    ul.appendChild(li);
});


app.appendChild(newDiv)
newDiv.appendChild(input)
newDiv.appendChild(ul)


// div
// input
// list of notes 


input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        console.log("Enter pressed");
        console.log(input.value);

        notes.push(input.value)
        localStorage.setItem("notes", JSON.stringify(notes));


        const li = document.createElement('li');
        li.textContent = input.value;
        ul.appendChild(li);

        input.value = ''
    }
});