document.getElementById("app").innerHTML = `
<div class="box">
<h2>Random Quote</h2>
<button id="new">New Quote</button>
<p id="quote" style="margin-top:10px;"></p>
</div>
`;

const quotes = [
    "Small steps, daily.",
    "Make it work, then make it better.",
    "Practice beats theory.",
    "Debugging is learning in disguise."
];

const quoteEl = document.getElementById("quote");
function showRandomQuote() {
    const idx = Math.floor(Math.random() * quotes.length);
    quoteEl.textContent = quotes[idx];
}

document.getElementById("new").addEventListener("click", showRandomQuote);
showRandomQuote();