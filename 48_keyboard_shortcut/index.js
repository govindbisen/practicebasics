// Open search ui using key board shortcut 

// Explanation
// ● Listens globally on document.
// ● Detects Ctrl + K or Cmd + K.
// ● preventDefault() stops browser’s default search behavior.
// ● Escape hides and clears the input.

document.getElementById("app").innerHTML = `
<div class="box">
<h2>Keyboard Shortcut</h2>
<p>Press <strong>Ctrl+K</strong> (Windows) or <strong>Cmd+K</strong> (Mac).</p>
<input id="search" class="hidden" placeholder="Type to search">
</div>
`;


document.addEventListener("keydown", (e) => {

    console.log(e.key);
    console.log(e.ctrlKey);   // press A (false) press ctrl + A (true) 



    document.addEventListener("keydown", (e) => {
        if (e.ctrlKey && e.key.toLowerCase() === "k") {
            e.preventDefault();
            search.classList.remove("hidden");
            search.focus();
        }
        if (e.key === "Escape") {
            search.classList.add("hidden");
            search.value = "";
        }
    });

});

