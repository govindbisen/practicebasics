// ● Validates input and converts to number.
// ● Clears any existing countdown to avoid multiple timers.
// ● Decrements once per second until 0, then stops interval.

document.getElementById("app").innerHTML = `
<div class="box">
<h2>Countdown</h2>
<input id="secs" type="number" min="1" placeholder="Seconds" />
<button id="go">Start</button>
<p id="out"></p>
</div>`;

const secsInput = document.getElementById("secs");
const out = document.getElementById("out");
let id = null;

document.getElementById("go").addEventListener("click", () => {
    let remaining = Number(secsInput.value);
    if (!Number.isFinite(remaining) || remaining <= 0) {
        out.textContent = "Enter a positive number.";
        return;
    }

    clearInterval(id);

    out.textContent = `Remaining: ${remaining}s`;

    id = setInterval(() => {
        remaining--;
        out.textContent = `Remaining: ${remaining}s`;
        if (remaining <= 0) {
            clearInterval(id);
            out.textContent = "✅ Done!";
        }
    }, 1000);
});