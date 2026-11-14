const content = document.getElementById("portalContent");

// CSS HOME PAGE
function renderHome() {
    content.innerHTML = `
        <h1>CSS Tutorial</h1>
        <h2>Welcome to SchoolX CSS Tutorial</h2>
        <p>CSS stands for Cascading Style Sheets.</p>
        <p>CSS is used to style HTML web pages.</p>

        <h2>Why Learn CSS?</h2>
        <ul>
            <li>Change text colours.</li>
            <li>Change background colours.</li>
            <li>Control webpage layouts.</li>
        </ul>
    `;
}

// CSS INTRODUCTION PAGE
function renderIntroduction() {
    content.innerHTML = `
        <h1>CSS Introduction</h1>

        <p>
            CSS stands for Cascading Style Sheets.
            CSS describes how HTML elements should be displayed
            on the screen.
        </p>

        <hr>

        <h2>What is CSS?</h2>
        <p>
            CSS is a language used to style HTML documents.
            It controls the appearance and layout of web pages.
        </p>

        <h2>What Can CSS Do?</h2>
        <ul>
            <li>Change text colours.</li>
            <li>Change background colours.</li>
            <li>Change font sizes and styles.</li>
            <li>Add borders and spacing.</li>
            <li>Control webpage layouts.</li>
        </ul>

        <h2>Example of CSS</h2>

        <pre>
body {
    background-color: lightblue;
}

h1 {
    color: blue;
}
        </pre>

        <h2>Why Learn CSS?</h2>
        <p>
            CSS makes websites attractive, organised
            and easier to use.
        </p>
    `;
}

// SIDEBAR NAVIGATION
document.getElementById("homeLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderHome();
});

document.getElementById("introLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderIntroduction();
});

// LOAD HOME PAGE INITIALLY
renderHome();