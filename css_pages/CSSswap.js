const content = document.getElementById("portalContent");


// CSS HOME PAGE
function renderHome() {

    content.innerHTML = `

        <h1>CSS Tutorial</h1>

        <div class="css-intro-box">
            <h2>Learn CSS</h2>

            <p>
                CSS is the language we use to style an HTML document.
                CSS describes how HTML elements should be displayed.
                It controls the appearance and layout of web pages.
            </p>

            <button onclick="renderIntroduction()">
                Start Learning CSS
            </button>
        </div>


        <h2>What is CSS?</h2>

        <p>
            CSS stands for Cascading Style Sheets.
            It is used to control the presentation of HTML elements.
        </p>

        <p>
            HTML creates the structure of a webpage, while CSS makes
            the webpage attractive by adding colours, fonts,
            backgrounds, spacing and layouts.
        </p>


        <h2>What Can CSS Do?</h2>

        <ul>
            <li>Change text colours and backgrounds.</li>
            <li>Change font styles and text sizes.</li>
            <li>Add borders around HTML elements.</li>
            <li>Control margins and padding.</li>
            <li>Set the width and height of elements.</li>
            <li>Create attractive webpage layouts.</li>
            <li>Make websites responsive for different devices.</li>
        </ul>


        <h2>CSS Example</h2>

        <p>
            The following example demonstrates how CSS can change
            the appearance of HTML elements.
        </p>

        ${createCssExample(
            "Example",
            "Change the background colour, heading colour and paragraph font size.",
            `body {
    background-color: lightblue;
}

h1 {
    color: white;
    text-align: center;
}

p {
    font-family: Verdana;
    font-size: 20px;
}`
        )}


        <h2>Why Learn CSS?</h2>

        <ul>
            <li>CSS makes webpages more attractive.</li>
            <li>It separates webpage content from presentation.</li>
            <li>It allows consistent styling across multiple pages.</li>
            <li>It helps create responsive and user-friendly websites.</li>
        </ul>


        <div class="css-note">
            <strong>Tip:</strong>
            Follow this tutorial step by step to understand CSS
            from the basics to advanced styling techniques.
        </div>


        <div class="tutorial-navigation">
            <button onclick="renderIntroduction()">
                Next ❯
            </button>
        </div>

    `;
}

// CSS INTRODUCTION PAGE
function renderIntroduction() {

    content.innerHTML = `

        <h1>CSS Introduction</h1>

        <h2>What is CSS?</h2>

        <p>
            CSS stands for Cascading Style Sheets.
            CSS describes how HTML elements should be displayed
            on a screen, paper or other media.
        </p>

        <p>
            CSS saves a lot of work because it can control the
            layout of multiple web pages at the same time.
        </p>


        <h2>Why Use CSS?</h2>

        <p>CSS is used to define styles for your web pages, including:</p>

        <ul>
            <li>Colours of text and backgrounds.</li>
            <li>Font styles and font sizes.</li>
            <li>Text alignment and decoration.</li>
            <li>Spacing between HTML elements.</li>
            <li>Borders and element dimensions.</li>
            <li>Page layouts and responsive designs.</li>
        </ul>


        <h2>CSS Solves a Big Problem</h2>

        <p>
            Before CSS, developers had to add styling information
            directly into HTML elements. This made websites difficult
            to maintain.
        </p>

        <p>
            CSS allows developers to separate HTML content from
            its visual presentation.
        </p>


        <h2>CSS Saves a Lot of Work!</h2>

        <p>
            A single CSS stylesheet can control the appearance
            of many HTML pages. When a style is changed in the
            stylesheet, all connected pages can use the updated style.
        </p>


        <h2>Example: Styling an HTML Page</h2>

        <p>
            The following CSS example changes the appearance of
            a heading and paragraph.
        </p>

        ${createCssExample(
            "Example 1",
            "Change the heading colour and paragraph font.",
            `h1 {
    color: green;
    text-align: center;
}

p {
    color: blue;
    font-size: 18px;
}`
        )}


        <h2>CSS Styling Capabilities</h2>

        <p>CSS can control many aspects of a webpage.</p>

        <h3>1. Backgrounds</h3>

        <p>
            CSS can change the background colour or add background images.
        </p>

        <h3>2. Text and Fonts</h3>

        <p>
            CSS can change text colour, alignment, font family and size.
        </p>

        <h3>3. Borders and Spacing</h3>

        <p>
            CSS can add borders and control the space inside and
            outside HTML elements.
        </p>

        <h3>4. Layout</h3>

        <p>
            CSS can control the position and arrangement of elements
            on a webpage.
        </p>


        <div class="css-note">
            <strong>Remember:</strong>
            HTML provides the structure of a webpage,
            while CSS controls its appearance.
        </div>


        <div class="tutorial-navigation">

            <button onclick="renderHome()">
                ❮ Previous
            </button>

            <button onclick="renderSyntax()">
                Next ❯
            </button>

        </div>

    `;
}

// CSS SYNTAX PAGE
function renderSyntax() {

    content.innerHTML = `

        <h1>CSS Syntax</h1>

        <h2>CSS Syntax</h2>

        <p>
            A CSS rule consists of a selector and a declaration block.
        </p>

        <p>
            The selector points to the HTML element you want to style.
            The declaration block contains one or more declarations.
        </p>


        <h2>CSS Rule Structure</h2>

        <div class="css-code-explanation">

            <pre>
selector {
    property: value;
}
            </pre>

        </div>

        <h3>CSS Syntax Components</h3>

        <ul>
            <li><strong>Selector:</strong> Identifies the HTML element to style.</li>

            <li><strong>Property:</strong> Defines which style you want to change.</li>

            <li><strong>Value:</strong> Specifies the setting for that property.</li>

            <li><strong>Declaration:</strong> A property and its value together.</li>

            <li><strong>Declaration block:</strong> Contains declarations inside curly braces.</li>
        </ul>


        <h2>Example</h2>

        <p>
            In this example, all paragraph elements will have
            red text and centered alignment.
        </p>

        ${createCssExample(
            "Example 1",
            "Change the CSS properties and click Run to see the result.",
            `p {
    color: red;
    text-align: center;
}`
        )}


        <h2>Example Explained</h2>

        <ul>
            <li><strong>p</strong> is the selector.</li>

            <li><strong>color</strong> is a CSS property.</li>

            <li><strong>red</strong> is the value of the color property.</li>

            <li><strong>text-align</strong> is another CSS property.</li>

            <li><strong>center</strong> is the value of text-align.</li>
        </ul>


        <h2>Multiple CSS Declarations</h2>

        <p>
            A CSS declaration block can contain multiple declarations.
            Each declaration must be separated by a semicolon.
        </p>

        ${createCssExample(
            "Example 2",
            "This example uses multiple CSS properties to style a heading.",
            `h1 {
    color: blue;
    background-color: lightyellow;
    text-align: center;
    font-size: 32px;
}`
        )}


        <h2>CSS Comments</h2>

        <p>
            CSS comments are used to explain code.
            Comments are ignored by the browser.
        </p>

        <p>
            A CSS comment starts with /* and ends with */.
        </p>

        ${createCssExample(
            "Example 3",
            "Try changing the comment and CSS properties.",
            `/* This is a CSS comment */

h1 {
    color: green;
}

/* This styles all paragraphs */

p {
    font-size: 18px;
}`
        )}


        <div class="css-note">
            <strong>Remember:</strong>
            Always use a colon between a property and its value,
            and a semicolon to separate declarations.
        </div>


        <div class="tutorial-navigation">

            <button onclick="renderIntroduction()">
                ❮ Previous
            </button>

            <button onclick="renderSelectors()">
                Next ❯
            </button>

        </div>

    `;
}

// CSS SELECTORS PAGE
function renderSelectors() {

    content.innerHTML = `

        <h1>CSS Selectors</h1>

        <h2>What are CSS Selectors?</h2>

        <p>
            CSS selectors are used to select the HTML elements
            you want to style.
        </p>

        <p>
            A selector identifies which elements should receive
            the CSS styling rules.
        </p>


        <h2>Types of CSS Selectors</h2>

        <p>CSS selectors can be divided into five main categories:</p>

        <ol>

            <li>Simple selectors</li>

            <li>Combinator selectors</li>

            <li>Pseudo-class selectors</li>

            <li>Pseudo-element selectors</li>

            <li>Attribute selectors</li>

        </ol>

        <p>
            In this lesson, we will learn the basic simple selectors.
        </p>


        <h2>1. CSS Element Selector</h2>

        <p>
            The element selector selects HTML elements based
            on their element name.
        </p>

        <p>
            For example, the p selector selects all paragraph elements.
        </p>

        ${createCssExample(
            "Example 1",
            "This example selects all paragraph elements.",
            `p {
    color: red;
    text-align: center;
}`
        )}


        <h2>2. CSS ID Selector</h2>

        <p>
            The ID selector uses the id attribute of an HTML element
            to select one specific element.
        </p>

        <p>
            To select an element with a particular ID, write a hash
            character (#) followed by the ID name.
        </p>

        ${createCssExample(
            "Example 2",
            "This example selects the element with id='heading'.",
            `#heading {
    color: blue;
    text-align: center;
}`
        )}

        <div class="css-note">
            <strong>Note:</strong>
            An ID should be unique within an HTML page.
        </div>


        <h2>3. CSS Class Selector</h2>

        <p>
            The class selector selects HTML elements with
            a specific class attribute.
        </p>

        <p>
            To select elements with a particular class,
            write a period (.) followed by the class name.
        </p>

        ${createCssExample(
            "Example 3",
            "This example selects all elements with class='highlight'.",
            `.highlight {
    color: green;
    background-color: lightyellow;
}`
        )}


        <h2>4. CSS Element and Class Selector</h2>

        <p>
            You can also specify that only particular HTML elements
            with a class should be affected.
        </p>

        ${createCssExample(
            "Example 4",
            "This example selects only paragraph elements with class='center'.",
            `p.center {
    text-align: center;
    color: red;
}`
        )}


        <h2>5. CSS Universal Selector</h2>

        <p>
            The universal selector (*) selects all HTML elements
            on a webpage.
        </p>

        ${createCssExample(
            "Example 5",
            "This example applies a font family to all elements.",
            `* {
    font-family: Arial, sans-serif;
}`
        )}


        <div class="css-note">

            <strong>Important:</strong>

            Class selectors use a period (.), while ID selectors
            use a hash (#).

        </div>


        <div class="tutorial-navigation">

            <button onclick="renderSyntax()">
                ❮ Previous
            </button>

            <button onclick="renderGroupingSelectors()">
                Next ❯
            </button>

        </div>

    `;
}

// CSS GROUPING SELECTORS PAGE
function renderGroupingSelectors() {

    content.innerHTML = `

        <h1>CSS Grouping Selectors</h1>

        <h2>The CSS Universal Selector</h2>

        <p>
            The universal selector (*) selects all HTML elements
            on a webpage.
        </p>

        <p>
            It is useful when you want to apply the same style
            to every element.
        </p>


        <h2>Example: Universal Selector</h2>

        ${createCssExample(
            "Example 1",
            "This example centers the text and changes its colour for all elements.",
            `* {
    text-align: center;
    color: blue;
}`
        )}


        <h2>The CSS Grouping Selector</h2>

        <p>
            The grouping selector selects multiple HTML elements
            and applies the same style definitions to them.
        </p>

        <p>
            To group selectors, separate each selector with a comma.
        </p>


        <h2>Without Grouping</h2>

        <p>
            The following example applies the same styles separately
            to three different HTML elements.
        </p>

        ${createCssExample(
            "Example 2",
            "Notice that the same properties are repeated for each selector.",
            `h1 {
    text-align: center;
    color: red;
}

h2 {
    text-align: center;
    color: red;
}

p {
    text-align: center;
    color: red;
}`
        )}


        <h2>With Grouping</h2>

        <p>
            Instead of writing the same CSS declarations repeatedly,
            we can group the selectors using commas.
        </p>

        ${createCssExample(
            "Example 3",
            "This example groups h1, h2 and p selectors into one CSS rule.",
            `h1, h2, p {
    text-align: center;
    color: red;
}`
        )}


        <h2>Advantages of Grouping Selectors</h2>

        <ul>
            <li>Reduces repeated CSS code.</li>

            <li>Makes stylesheets shorter.</li>

            <li>Makes CSS code easier to read.</li>

            <li>Helps maintain consistent styles.</li>
        </ul>


        <div class="css-note">

            <strong>Remember:</strong>

            A comma is used to separate selectors when
            grouping multiple selectors.

        </div>


        <div class="tutorial-navigation">

            <button onclick="renderSelectors()">
                ❮ Previous
            </button>

            <button onclick="renderHome()">
                CSS HOME
            </button>

        </div>

    `;
}


// Escape CSS code before displaying it inside a textarea
function escapeCssExample(code) {
    return code
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}


// Create an individual CSS example with an editable code area
function createCssExample(title, explanation, code) {
    return `
        <div class="css-example">

            <h3>${title}</h3>

            <p>${explanation}</p>

            <form action="../output.php" method="post" target="_blank">

                <textarea
                    name="csscode"
                    rows="9"
                    spellcheck="false"
                    class="css-code-editor">${escapeCssExample(code)}</textarea>

                <button type="submit" name="runCss">
                    Run
                </button>

            </form>

        </div>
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

document.getElementById("groupingSelectorsLink").addEventListener("click", function(event) {
    event.preventDefault();
 renderGroupingSelectors();
});

// LOAD HOME PAGE INITIALLY
renderHome();