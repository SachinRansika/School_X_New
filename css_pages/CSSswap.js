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

// CSS SELECTORS PAGE
function renderSelectors() {
    content.innerHTML = `
        <h1>CSS Selectors</h1>

        <p>
            CSS selectors are used to select HTML elements
            that you want to style.
        </p>

        <hr>

        <h2>What are CSS Selectors?</h2>

        <p>
            A CSS selector identifies the HTML elements
            to which CSS styles should be applied.
        </p>

        <h2>Types of CSS Selectors</h2>

        <p>There are several types of CSS selectors:</p>

        <ul>
            <li>Element Selector</li>
            <li>Class Selector</li>
            <li>ID Selector</li>
            <li>Universal Selector</li>
            <li>Grouping Selector</li>
        </ul>

        <hr>

        <h2>1. Element Selector</h2>

        <p>
            The element selector selects HTML elements
            using their element names.
        </p>

        <pre>
h1 {
    color: blue;
}
        </pre>

        <p>This example changes all h1 headings to blue.</p>

        <h2>2. Class Selector</h2>

        <p>
            The class selector selects elements using
            their class attribute. It starts with a dot (.).
        </p>

        <pre>
.intro {
    color: green;
}
        </pre>

        <h2>3. ID Selector</h2>

        <p>
            The ID selector selects an element using its
            unique ID. It starts with a hash (#).
        </p>

        <pre>
#main {
    background-color: lightyellow;
}
        </pre>

        <h2>4. Universal Selector</h2>

        <p>
            The universal selector (*) selects all HTML elements.
        </p>

        <pre>
* {
    font-family: Arial;
}
        </pre>

        <h2>5. Grouping Selector</h2>

        <p>
            The grouping selector applies the same styles
            to multiple elements.
        </p>

        <pre>
h1, p {
    color: purple;
}
        </pre>

        <hr>

        <h2>Try It Yourself</h2>

        <p>
            Change the CSS code and click Run to see
            the result in a new browser tab.
        </p>

        <form action="../output.php" method="post" target="_blank">

            <textarea name="csscode" rows="15" cols="50">h1 {
    color: blue;
}

p {
    color: green;
}

.intro {
    background-color: lightyellow;
    padding: 10px;
}

#main {
    color: red;
}

li {
    font-size: 20px;
}

button {
    background-color: lightblue;
    padding: 10px;
}</textarea>

            <br><br>

            <button type="submit" name="runCss">Run</button>

        </form>

        <hr>

        <h2>Important Points</h2>

        <ul>
            <li>Element selectors use HTML element names.</li>
            <li>Class selectors start with a dot (.).</li>
            <li>ID selectors start with a hash (#).</li>
            <li>The universal selector uses an asterisk (*).</li>
            <li>Grouping selectors use commas.</li>
        </ul>
    `;
}

// CSS ATTRIBUTE SELECTORS PAGE
function renderAttributeSelectors() {
    content.innerHTML = `
        <h1>CSS Attribute Selectors</h1>

        <p>
            CSS attribute selectors are used to select HTML elements
            based on their attributes and attribute values.
        </p>

        <hr>

        <h2>What are Attribute Selectors?</h2>

        <p>
            Attribute selectors allow you to style HTML elements
            that have a particular attribute or attribute value.
        </p>

        <h2>1. [attribute] Selector</h2>

        <p>
            This selector selects elements that have a specified attribute.
        </p>

        <pre>
[attribute] {
    property: value;
}
        </pre>

        <p>Example:</p>

        <pre>
[id] {
    color: blue;
}
        </pre>

        <h2>2. [attribute="value"] Selector</h2>

        <p>
            This selector selects elements with an attribute
            that has an exact specified value.
        </p>

        <pre>
[class="intro"] {
    background-color: lightyellow;
}
        </pre>

        <h2>3. [attribute^="value"] Selector</h2>

        <p>
            This selector selects elements whose attribute value
            starts with a specified value.
        </p>

        <pre>
[class^="int"] {
    color: green;
}
        </pre>

        <h2>4. [attribute$="value"] Selector</h2>

        <p>
            This selector selects elements whose attribute value
            ends with a specified value.
        </p>

        <pre>
[class$="intro"] {
    font-weight: bold;
}
        </pre>

        <h2>5. [attribute*="value"] Selector</h2>

        <p>
            This selector selects elements whose attribute value
            contains a specified value.
        </p>

        <pre>
[class*="nt"] {
    border: 2px solid blue;
}
        </pre>

        <hr>

        <h2>Try It Yourself</h2>

        <p>
            Change the CSS code below and click Run to see the result
            in a new browser tab.
        </p>

        <form action="../output.php" method="post" target="_blank">
            <textarea name="csscode" rows="18" cols="50">[id] {
    color: blue;
}

[class="intro"] {
    background-color: lightyellow;
    padding: 10px;
}

[class^="int"] {
    font-size: 22px;
}

[class$="intro"] {
    font-weight: bold;
}

[class*="nt"] {
    border: 2px solid green;
}</textarea>

            <br><br>

            <button type="submit" name="runCss">Run</button>
        </form>

        <hr>

        <h2>Important Points</h2>

        <ul>
            <li>[attribute] selects elements with a specified attribute.</li>
            <li>[attribute="value"] selects an exact attribute value.</li>
            <li>^= selects attribute values that start with a value.</li>
            <li>$= selects attribute values that end with a value.</li>
            <li>*= selects attribute values that contain a value.</li>
        </ul>
    `;
}

// CSS STYLING PAGE
function renderStyling() {
    content.innerHTML = `
        <h1>CSS Styling</h1>

        <p>
            CSS is used to style HTML elements and make web pages
            more attractive. You can change colours, fonts, borders,
            spacing and many other visual properties.
        </p>

        <hr>

        <h2>1. Background Color</h2>

        <p>
            The background-color property is used to change
            the background colour of an element.
        </p>

        <pre>
h1 {
    background-color: lightblue;
}
        </pre>

        <h2>2. Text Color</h2>

        <p>
            The color property changes the colour of text.
        </p>

        <pre>
p {
    color: blue;
}
        </pre>

        <h2>3. Font Family</h2>

        <p>
            The font-family property specifies the font
            used for text.
        </p>

        <pre>
p {
    font-family: Arial, sans-serif;
}
        </pre>

        <h2>4. Font Size</h2>

        <p>
            The font-size property controls the size of text.
        </p>

        <pre>
h1 {
    font-size: 32px;
}
        </pre>

        <h2>5. Text Alignment</h2>

        <p>
            The text-align property sets the horizontal
            alignment of text.
        </p>

        <pre>
h1 {
    text-align: center;
}
        </pre>

        <h2>6. Borders</h2>

        <p>
            The border property adds a border around an element.
        </p>

        <pre>
p {
    border: 2px solid black;
}
        </pre>

        <h2>7. Margin</h2>

        <p>
            The margin property creates space outside an element.
        </p>

        <pre>
p {
    margin: 20px;
}
        </pre>

        <h2>8. Padding</h2>

        <p>
            The padding property creates space inside an element,
            between its content and border.
        </p>

        <pre>
p {
    padding: 15px;
}
        </pre>

        <hr>

        <h2>Try It Yourself</h2>

        <p>
            Change the CSS code below and click Run to see
            how different styling properties work.
        </p>

        <form action="../output.php" method="post" target="_blank">
            <textarea name="csscode" rows="22" cols="50">h1 {
    color: darkblue;
    background-color: lightblue;
    font-family: Arial, sans-serif;
    font-size: 32px;
    text-align: center;
    padding: 15px;
}

p {
    color: darkgreen;
    font-size: 18px;
    border: 2px solid green;
    margin: 15px;
    padding: 10px;
}

button {
    background-color: lightblue;
    padding: 10px;
    border: 2px solid blue;
}</textarea>

            <br><br>

            <button type="submit" name="runCss">Run</button>
        </form>

        <hr>

        <h2>Important Points</h2>

        <ul>
            <li>Use background-color to change an element's background.</li>
            <li>Use color to change text colour.</li>
            <li>Use font-family to change the font.</li>
            <li>Use font-size to change text size.</li>
            <li>Use text-align to align text.</li>
            <li>Use border to add a border.</li>
            <li>Use margin for outside spacing.</li>
            <li>Use padding for inside spacing.</li>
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

document.getElementById("selectorsLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderSelectors();
});

document.getElementById("attributeSelectorsLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderAttributeSelectors();
});

document.getElementById("stylingLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderStyling();
});

// LOAD HOME PAGE INITIALLY
renderHome();