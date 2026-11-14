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

// CSS SYNTAX PAGE
function renderSyntax() {
    content.innerHTML = `
        <h1>CSS Syntax</h1>

        <p>
            CSS syntax describes how CSS rules are written.
            A CSS rule consists of a selector and a declaration block.
        </p>

        <hr>

        <h2>CSS Rule Structure</h2>

        <pre>
selector {
    property: value;
}
        </pre>

        <h2>Understanding CSS Syntax</h2>

        <ul>
            <li><b>Selector:</b> Selects the HTML element to style.</li>
            <li><b>Property:</b> Defines what you want to change.</li>
            <li><b>Value:</b> Defines the setting for that property.</li>
        </ul>

        <h2>Example</h2>

        <pre>
h1 {
    color: blue;
    font-size: 32px;
}
        </pre>

        <h2>Explanation</h2>

        <p>
            In this example, h1 is the selector.
            Color and font-size are properties.
            Blue and 32px are their respective values.
        </p>

        <hr>

        <h2>Try It Yourself</h2>

        <p>
            Change the CSS code below and click Run
            to see the result in a new tab.
        </p>

        <form action="../output.php" method="post" target="_blank">

            <textarea name="csscode" rows="12" cols="50">h1 {
    color: blue;
    font-size: 32px;
}

p {
    color: green;
    font-size: 20px;
}

button {
    background-color: lightblue;
    padding: 10px;
}</textarea>

            <br>

            <button type="submit" name="runCss">Run</button>

        </form>

        <hr>

        <h2>Important Points</h2>

        <ul>
            <li>A CSS rule starts with a selector.</li>
            <li>Curly brackets contain declarations.</li>
            <li>A colon separates the property and value.</li>
            <li>A semicolon separates CSS declarations.</li>
        </ul>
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

document.getElementById("syntaxLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderSyntax();
});

// LOAD HOME PAGE INITIALLY
renderHome();