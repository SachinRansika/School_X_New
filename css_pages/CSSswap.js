const content = document.getElementById("portalContent");

// CSS HOME PAGE
function renderHome() {
    content.innerHTML = `
        <h1>CSS Tutorial</h1>

        <h2>Welcome to SchoolX CSS Tutorial</h2>

        <p>
            CSS stands for Cascading Style Sheets.
        </p>

        <p>
            CSS is used to style HTML web pages.
        </p>

        <h2>Why Learn CSS?</h2>

        <ul>
            <li>Change text colours.</li>
            <li>Change background colours.</li>
            <li>Control webpage layouts.</li>
        </ul>
    `;
}

// Load CSS HOME
renderHome();