document.getElementById("app").innerHTML = `
<div class="box">
<h2>Theme Toggle</h2>
<button id="toggle">Toggle Theme</button>
<p>Click the button to switch styles.</p>
</div>
`;

let dark = false;
document.getElementById("toggle").addEventListener("click", () => {
    dark = !dark;
    document.body.style.background = dark ? "#111" : "#fff";
    document.body.style.color = dark ? "#fff" : "#111";
});