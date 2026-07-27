const app = document.getElementById("app");
const data = ["JavaScript", "HTML", "CSS", "DOM", "Events", "Arrays", "Objects"];

const input = document.createElement('input');
app.appendChild(input);



// input.addEventListener("input", () => {
//     // console.log(input.value);
//     const filteredData = data.filter((i) => { return input.value === i })
//     console.log(filteredData)
// });

input.addEventListener("input", () => {
    const filteredData = data.filter(item =>
        item.toLowerCase().includes(input.value.toLowerCase())
    );
    ul.innerHTML = "";
    filteredData.forEach(element => {
        const ol = document.createElement("ol")
        ol.textContent = element;
        ul.appendChild(ol)
    });
    console.log(filteredData);
});


const ul = document.createElement("ul")
data.forEach(element => {
    const ol = document.createElement("ol")
    ol.textContent = element;
    ul.appendChild(ol)
});

app.appendChild(ul);







