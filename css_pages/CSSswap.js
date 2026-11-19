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

            <button onclick="renderHowTo()">
               Next ❯
            </button>

        </div>

    `;
}

function renderHowTo() {
    content.innerHTML = `
        <h1>CSS How To</h1>

        <p>
            CSS can be added to HTML documents in three main ways:
            External CSS, Internal CSS, and Inline CSS.
        </p>

        <h2>1. External CSS</h2>

        <p>
            External CSS is written in a separate file with a .css extension.
            An HTML page connects to this file using the link element
            inside the head section.
        </p>

        <p><b>Example HTML connection:</b></p>

        <pre>
&lt;head&gt;
    &lt;link rel="stylesheet" href="styles.css"&gt;
&lt;/head&gt;
        </pre>

        <p>
            The styles.css file contains the CSS rules.
            One external stylesheet can be used by multiple HTML pages.
        </p>

        ${createCssExample(
            "External CSS – Example",
            "This CSS represents the rules stored inside an external stylesheet.",
            `body {
    background-color: lightblue;
}

h1 {
    color: darkblue;
    text-align: center;
}

p {
    font-size: 18px;
    color: black;
}`
        )}

        <h2>2. Internal CSS</h2>

        <p>
            Internal CSS is written inside a style element in the head
            section of an HTML document. It is useful when one HTML page
            needs its own styles.
        </p>

        <p><b>Example HTML:</b></p>

        <pre>
&lt;head&gt;
    &lt;style&gt;
        h1 {
            color: green;
            text-align: center;
        }
    &lt;/style&gt;
&lt;/head&gt;
        </pre>

        ${createCssExample(
            "Internal CSS – Example",
            "Try changing the heading color and text alignment.",
            `h1 {
    color: green;
    text-align: center;
}

p {
    color: darkblue;
    font-size: 18px;
}`
        )}

        <h2>3. Inline CSS</h2>

        <p>
            Inline CSS is written directly inside an HTML element using
            the style attribute. It is used to apply styles to a
            particular element.
        </p>

        <p><b>Example HTML:</b></p>

        <pre>
&lt;h1 style="color: red; text-align: center;"&gt;
    Welcome to CSS
&lt;/h1&gt;
        </pre>

        <p>
            In the following example, the CSS rules demonstrate the
            appearance of the inline styles.
        </p>

        ${createCssExample(
            "Inline CSS – Example",
            "Try changing the color, font size, and background color.",
            `h1 {
    color: red;
    text-align: center;
    background-color: lightyellow;
}

p {
    font-size: 18px;
    color: blue;
}`
        )}

        <h2>4. Multiple Style Sheets</h2>

        <p>
            An HTML document can use more than one external CSS file.
            When different styles affect the same element, the CSS
            cascade determines which declaration is applied.
        </p>

        <p><b>Example HTML:</b></p>

        <pre>
&lt;head&gt;
    &lt;link rel="stylesheet" href="style1.css"&gt;
    &lt;link rel="stylesheet" href="style2.css"&gt;
&lt;/head&gt;
        </pre>

        <p>
            When two rules have the same specificity and importance,
            the later applicable rule generally takes priority.
        </p>

        ${createCssExample(
            "Multiple Style Sheets – Example",
            "Try changing the order of these rules. Notice how the later rule with the same specificity changes the heading color.",
            `h1 {
    color: blue;
}

h1 {
    color: red;
}

p {
    font-size: 18px;
}`
        )}

        <div class="tutorial-navigation">
            <button onclick="renderGroupingSelectors()">
                Previous
            </button>

            <button onclick="renderComments()">
                Next
            </button>
        </div>
    `;
}

function renderComments() {
    content.innerHTML = `
        <h1>CSS Comments</h1>

        <p>
            CSS comments are used to explain code and make stylesheets
            easier to understand and maintain.
        </p>

        <p>
            Comments are ignored by the browser, so they do not affect
            how a webpage is displayed.
        </p>

        <h2>CSS Comment Syntax</h2>

        <p>
            A CSS comment starts with <b>/*</b> and ends with <b>*/</b>.
            Any text written between these symbols is treated as a comment.
        </p>

        <pre>
/* This is a CSS comment */
        </pre>

        <h2>1. Single-Line Comments</h2>

        <p>
            A single-line comment is used to write a short explanation
            about a CSS rule or declaration.
        </p>

        ${createCssExample(
            "Single-Line Comment – Example",
            "The comment explains the purpose of the heading styles. Try changing the heading color.",
            `/* Style the main heading */
h1 {
    color: blue;
    text-align: center;
}

/* Style the paragraph */
p {
    font-size: 18px;
    color: darkgreen;
}`
        )}

        <h2>2. Multi-Line Comments</h2>

        <p>
            CSS comments can also contain multiple lines.
            This is useful when explaining a larger section of CSS code.
        </p>

        ${createCssExample(
            "Multi-Line Comment – Example",
            "The comment contains several lines explaining the styles.",
            `/*
   Main heading styles
   The heading is blue and centered
*/
h1 {
    color: blue;
    text-align: center;
}

/*
   Paragraph styles
   The paragraph uses a larger font
*/
p {
    font-size: 20px;
}`
        )}

        <h2>3. Using Comments to Disable CSS</h2>

        <p>
            Comments can be used to temporarily disable CSS declarations.
            The browser ignores the declarations placed inside the comment.
        </p>

        ${createCssExample(
            "Disable CSS – Example",
            "The red color declaration is inside a comment, so it will not be applied. Remove the comment symbols to activate it.",
            `h1 {
    /* color: red; */
    color: blue;
    text-align: center;
}

p {
    /* background-color: yellow; */
    font-size: 18px;
}`
        )}

        <div class="tutorial-navigation">
            <button onclick="renderHowTo()">
                Previous
            </button>

            <button onclick="renderErrors()">
                Next
            </button>
        </div>
    `;
}

function renderErrors() {
    content.innerHTML = `
        <h1>CSS Errors</h1>

        <p>
            CSS errors happen when CSS code contains mistakes.
            These mistakes may prevent some styles from being applied
            correctly. Learning to identify and fix them helps you
            write better CSS.
        </p>

        <div class="css-intro-box">
            <h2>Common CSS Errors</h2>
            <p>
                Some common CSS mistakes include missing semicolons,
                missing colons, missing braces, misspelled properties,
                and invalid property values.
            </p>
        </div>

        <h2>1. Missing Semicolon</h2>

        <p>
            A semicolon separates CSS declarations. Forgetting a
            semicolon can cause the following declaration to be
            interpreted incorrectly.
        </p>

        <h3>Incorrect CSS</h3>
        <pre><code>h1 {
    color: blue
    text-align: center;
}</code></pre>

        <h3>Correct CSS</h3>
        ${createCssExample(
            "Example: Correct Semicolon",
            "Place a semicolon after each CSS declaration.",
            `h1 {
    color: blue;
    text-align: center;
}`
        )}

        <h2>2. Missing Colon</h2>

        <p>
            A colon must separate a CSS property from its value.
        </p>

        <h3>Incorrect CSS</h3>
        <pre><code>p {
    color blue;
}</code></pre>

        <h3>Correct CSS</h3>
        ${createCssExample(
            "Example: Correct Colon",
            "Add a colon between the property and its value.",
            `p {
    color: green;
}`
        )}

        <h2>3. Missing Closing Brace</h2>

        <p>
            Every CSS rule block must have an opening brace
            <code>{</code> and a closing brace <code>}</code>.
            Missing a closing brace can affect how later rules
            are interpreted.
        </p>

        <h3>Incorrect CSS</h3>
        <pre><code>h1 {
    color: red;

p {
    color: blue;
}</code></pre>

        <h3>Correct CSS</h3>
        ${createCssExample(
            "Example: Correct Braces",
            "Close the h1 rule before starting the p rule.",
            `h1 {
    color: red;
}

p {
    color: blue;
}`
        )}

        <h2>4. Misspelled Property Names</h2>

        <p>
            CSS property names must be written correctly.
            A misspelled property will not be recognized by
            the browser.
        </p>

        <h3>Incorrect CSS</h3>
        <pre><code>h1 {
    colr: red;
}</code></pre>

        <h3>Correct CSS</h3>
        ${createCssExample(
            "Example: Correct Property Name",
            "The correct property name is color.",
            `h1 {
    color: red;
}`
        )}

        <h2>5. Invalid Property Values</h2>

        <p>
            A CSS property must have a valid value.
            An invalid value is usually ignored by the browser.
        </p>

        <h3>Incorrect CSS</h3>
        <pre><code>p {
    color: rainbow;
}</code></pre>

        <h3>Correct CSS</h3>
        ${createCssExample(
            "Example: Correct Property Value",
            "Use a valid color name such as purple.",
            `p {
    color: purple;
}`
        )}

        <h2>6. Incorrect Selectors</h2>

        <p>
            Selectors must correctly identify the HTML elements
            you want to style. For example, use a dot for a class
            selector and a hash symbol for an ID selector.
        </p>

        <h3>Incorrect CSS</h3>
        <pre><code>student {
    color: blue;
}</code></pre>

        <h3>Correct CSS</h3>
        ${createCssExample(
            "Example: Class Selector",
            "Use a dot before a class name.",
            `.student {
    color: blue;
}`
        )}

        <div class="css-note">
            <strong>Important:</strong>
            Browsers generally ignore invalid CSS declarations
            instead of displaying an error message on the webpage.
            Correcting the code helps the intended styles appear.
        </div>

        <div class="tutorial-navigation">
            <button onclick="renderComments()">❮ Previous</button>
            <button onclick="renderColors()">Next ❯</button>
        </div>
    `;
}

function renderColors() {
    content.innerHTML = `
        <h1>CSS Colors</h1>

        <p>CSS colors are used to change the color of text, backgrounds, borders, and other elements on a webpage.</p>

        <h2>CSS Color Names</h2>
        <p>You can use predefined color names such as red, blue, green, and orange.</p>

        ${createCssExample(
            "Example 1: Color Names",
            "This example uses color names to change text colors.",
            `h1 {
    color: blue;
}

p {
    color: red;
}`
        )}

        <h2>CSS Background Color</h2>
        <p>The background-color property sets the background color of an element.</p>

        ${createCssExample(
            "Example 2: Background Color",
            "This example changes the background color of a heading and paragraph.",
            `h1 {
    background-color: lightblue;
}

p {
    background-color: lightyellow;
}`
        )}

        <h2>CSS Border Color</h2>
        <p>You can use the border-color property to change the color of an element's border.</p>

        ${createCssExample(
            "Example 3: Border Color",
            "This example creates a colored border around a heading.",
            `h1 {
    border-style: solid;
    border-color: red;
}`
        )}

        <h2>CSS Color Values</h2>
        <p>CSS supports different color formats, including HEX, RGB, and HSL.</p>

        ${createCssExample(
            "Example 4: Different Color Values",
            "This example demonstrates HEX, RGB, and HSL color values.",
            `h1 {
    color: #ff0000;
}

p {
    color: rgb(0, 0, 255);
}

h2 {
    color: hsl(120, 100%, 25%);
}`
        )}

        <div class="tutorial-navigation">
            <button onclick="renderErrors()">❮ Previous</button>
            <button onclick="renderBackgrounds()">Next ❯</button>
        </div>
    `;
}

function renderBackgrounds() {
    content.innerHTML = `
        <h1>CSS Backgrounds</h1>

        <p>CSS background properties are used to add colors and images to the background of HTML elements.</p>

        <h2>CSS Background Color</h2>
        <p>The background-color property sets the background color of an element.</p>

        ${createCssExample(
            "Example 1: Background Color",
            "This example adds different background colors to elements.",
            `body {
    background-color: lightblue;
}

h1 {
    background-color: yellow;
}

p {
    background-color: lightgreen;
}`
        )}

        <h2>CSS Background Image</h2>
        <p>The background-image property adds an image to the background of an element.",
        </p>

        ${createCssExample(
            "Example 2: Background Image",
            "This example uses an image as the background.",
            `body {
    background-image: url("https://www.w3schools.com/css/img_tree.png");
}`
        )}

        <h2>CSS Background Repeat</h2>
        <p>The background-repeat property controls whether a background image repeats.</p>

        ${createCssExample(
            "Example 3: Background Repeat",
            "This example prevents the background image from repeating.",
            `body {
    background-image: url("https://www.w3schools.com/css/img_tree.png");
    background-repeat: no-repeat;
}`
        )}

        <h2>CSS Background Position</h2>
        <p>The background-position property sets the starting position of a background image.</p>

        ${createCssExample(
            "Example 4: Background Position",
            "This example positions the background image at the top right.",
            `body {
    background-image: url("https://www.w3schools.com/css/img_tree.png");
    background-repeat: no-repeat;
    background-position: top right;
}`
        )}

        <h2>CSS Background Attachment</h2>
        <p>The background-attachment property specifies whether the background image scrolls with the page or stays fixed.</p>

        ${createCssExample(
            "Example 5: Background Attachment",
            "This example keeps the background image fixed.",
            `body {
    background-image: url("https://www.w3schools.com/css/img_tree.png");
    background-repeat: no-repeat;
    background-attachment: fixed;
}`
        )}

        
        <div class="tutorial-navigation">
    <button onclick="renderColors()">❮ Previous</button>
    <button onclick="renderBorders()">Next ❯</button>
</div>
    `;
}

function renderBorders() {
    content.innerHTML = `
        <h1>CSS Borders</h1>

        <p>The CSS border properties allow you to specify the style, width, and color of an element's border.</p>

        <h2>CSS Border Style</h2>
        <p>The border-style property specifies the type of border to display.</p>

        ${createCssExample(
            "Example 1: Border Styles",
            "This example demonstrates different border styles.",
            `h1 {
    border-style: solid;
}

p {
    border-style: dashed;
}

h2 {
    border-style: dotted;
}`
        )}

        <h2>CSS Border Width</h2>
        <p>The border-width property specifies the thickness of the border.</p>

        ${createCssExample(
            "Example 2: Border Width",
            "This example changes the width of different borders.",
            `h1 {
    border-style: solid;
    border-width: 5px;
}

p {
    border-style: solid;
    border-width: 2px;
}`
        )}

        <h2>CSS Border Color</h2>
        <p>The border-color property sets the color of the border.</p>

        ${createCssExample(
            "Example 3: Border Color",
            "This example uses different colors for borders.",
            `h1 {
    border-style: solid;
    border-color: red;
}

p {
    border-style: solid;
    border-color: blue;
}`
        )}

        <h2>CSS Individual Borders</h2>
        <p>You can set different border styles for each side of an element.</p>

        ${createCssExample(
            "Example 4: Individual Borders",
            "This example applies borders to individual sides.",
            `h1 {
    border-top: 3px solid red;
    border-right: 3px solid blue;
    border-bottom: 3px solid green;
    border-left: 3px solid orange;
}`
        )}

        <h2>CSS Border Shorthand</h2>
        <p>The border shorthand property allows you to set the width, style, and color in one declaration.</p>

        ${createCssExample(
            "Example 5: Border Shorthand",
            "This example sets all border properties using one declaration.",
            `h1 {
    border: 3px solid red;
}

p {
    border: 2px dashed blue;
}`
        )}

        <div class="tutorial-navigation">
            <button onclick="renderBackgrounds()">❮ Previous</button>
            <button onclick="renderMargins()">Next ❯</button>
        </div>
    `;
}

function renderMargins() {
    content.innerHTML = `
        <h1>CSS Margins</h1>

        <p>CSS margins are used to create space around elements, outside their borders. They control the distance between HTML elements.</p>

        <h2>CSS Margin Properties</h2>
        <p>The margin properties set the space around an element.</p>

        ${createCssExample(
            "Example 1: Margin on All Sides",
            "This example adds 30px of margin around a heading.",
            `h1 {
    margin: 30px;
}`
        )}

        <h2>CSS Individual Margins</h2>
        <p>You can set different margins for the top, right, bottom, and left sides.</p>

        ${createCssExample(
            "Example 2: Individual Margins",
            "This example applies different margins to each side.",
            `h1 {
    margin-top: 20px;
    margin-right: 40px;
    margin-bottom: 30px;
    margin-left: 10px;
}`
        )}

        <h2>CSS Margin Shorthand</h2>
        <p>The margin shorthand property allows you to set all four margins in one declaration.</p>

        ${createCssExample(
            "Example 3: Margin Shorthand",
            "This example uses four values to set individual margins.",
            `h1 {
    margin: 10px 20px 30px 40px;
}`
        )}

        <h2>CSS Auto Margin</h2>
        <p>You can use margin: auto to horizontally center an element inside its container when it has a defined width.</p>

        ${createCssExample(
            "Example 4: Centering with Auto Margin",
            "This example centers a block element horizontally.",
            `div {
    width: 300px;
    margin: auto;
}`
        )}

        <h2>CSS Margin Collapse</h2>
        <p>When two vertical margins meet, they can sometimes collapse into a single margin. The larger margin is used instead of adding both margins together.</p>

        ${createCssExample(
            "Example 5: Margin Collapse",
            "This example demonstrates vertical margins between two headings.",
            `h1 {
    margin-bottom: 40px;
}

h2 {
    margin-top: 30px;
}`
        )}

        <div class="tutorial-navigation">
            <button onclick="renderBorders()">❮ Previous</button>
            <button onclick="renderPadding()">Next ❯</button>
        </div>
    `;
}

function renderPadding() {
    content.innerHTML = `
        <h1>CSS Padding</h1>

        <p>CSS padding is used to create space inside an element, between its content and its border.</p>

        <h2>CSS Padding Properties</h2>
        <p>The padding property controls the space around the content on all four sides of an element.</p>

        ${createCssExample(
            "Example 1: Padding on All Sides",
            "This example adds 30px of padding to all four sides.",
            `div {
    padding: 30px;
    border: 2px solid black;
}`
        )}

        <h2>CSS Individual Padding</h2>
        <p>You can set different padding values for the top, right, bottom, and left sides.</p>

        ${createCssExample(
            "Example 2: Individual Padding",
            "This example applies different padding values to each side.",
            `div {
    padding-top: 10px;
    padding-right: 20px;
    padding-bottom: 30px;
    padding-left: 40px;
    border: 2px solid blue;
}`
        )}

        <h2>CSS Padding Shorthand</h2>
        <p>The padding shorthand property allows you to set all four sides in one declaration.</p>

        ${createCssExample(
            "Example 3: Four Values",
            "The values represent top, right, bottom, and left padding.",
            `div {
    padding: 10px 20px 30px 40px;
    border: 2px solid red;
}`
        )}

        <h2>CSS Padding with Two Values</h2>
        <p>When two values are used, the first value applies to the top and bottom, while the second applies to the left and right.</p>

        ${createCssExample(
            "Example 4: Two Values",
            "This example uses two values to set vertical and horizontal padding.",
            `div {
    padding: 20px 40px;
    border: 2px solid green;
}`
        )}

        <h2>CSS Padding and Element Width</h2>
        <p>By default, padding is added to an element's specified width. The box-sizing property can change this behavior.</p>

        ${createCssExample(
            "Example 5: Box Sizing",
            "This example uses border-box to include padding and borders within the specified width.",
            `div {
    width: 300px;
    padding: 20px;
    border: 2px solid black;
    box-sizing: border-box;
}`
        )}

        <div class="tutorial-navigation">
            <button onclick="renderMargins()">❮ Previous</button>
            <button onclick="renderHeightWidth()">Next ❯</button>
        </div>
    `;
}

function renderHeightWidth() {
    content.innerHTML = `
        <h1>CSS Height and Width</h1>

        <p>The CSS height and width properties are used to set the height and width of an element. They control the size of an element on a webpage.</p>

        <h2>CSS Height and Width Properties</h2>
        <p>You can use the width and height properties to specify the dimensions of an element.</p>

        ${createCssExample(
            "Example 1: Setting Height and Width",
            "This example sets a specific width and height for a div element.",
            `div {
    width: 300px;
    height: 150px;
    background-color: lightblue;
}`
        )}

        <h2>CSS Width and Height with Percentage</h2>
        <p>You can use percentage values to set the size of an element relative to its parent container.</p>

        ${createCssExample(
            "Example 2: Percentage Width",
            "This example sets the width of an element to 50% of its parent container.",
            `div {
    width: 50%;
    height: 100px;
    background-color: lightgreen;
}`
        )}

        <h2>CSS Max-Width</h2>
        <p>The max-width property sets the maximum width of an element. It helps an element fit smaller screens.</p>

        ${createCssExample(
            "Example 3: Maximum Width",
            "This example prevents an element from becoming wider than 500px.",
            `div {
    width: 100%;
    max-width: 500px;
    height: 120px;
    background-color: lightyellow;
}`
        )}

        <h2>CSS Min-Height</h2>
        <p>The min-height property sets the minimum height of an element. The element can become taller if its content needs more space.</p>

        ${createCssExample(
            "Example 4: Minimum Height",
            "This example gives a div element a minimum height of 150px.",
            `div {
    min-height: 150px;
    width: 300px;
    background-color: lightpink;
}`
        )}

        <h2>CSS Box Sizing</h2>
        <p>By default, padding and borders are added to an element's specified width and height. The box-sizing property can include them within the specified dimensions.</p>

        ${createCssExample(
            "Example 5: Box Sizing",
            "This example uses border-box to include padding and borders within the specified width and height.",
            `div {
    width: 300px;
    height: 150px;
    padding: 20px;
    border: 5px solid blue;
    box-sizing: border-box;
}`
        )}

        <div class="tutorial-navigation">
            <button onclick="renderPadding()">❮ Previous</button>
            <button onclick="renderBoxModel()">Next ❯</button>
        </div>
    `;
}

function renderBoxModel() {
    content.innerHTML = `
        <h1>CSS Box Model</h1>

        <p>Every HTML element can be represented as a rectangular box. The CSS box model describes how these boxes are structured and how their sizes are calculated.</p>

        <h2>Parts of the CSS Box Model</h2>
        <p>The CSS box model consists of four main parts:</p>

        <ul>
            <li><b>Content:</b> The actual text or image inside the element.</li>
            <li><b>Padding:</b> The space between the content and the border.</li>
            <li><b>Border:</b> A line surrounding the padding and content.</li>
            <li><b>Margin:</b> The space outside the border.</li>
        </ul>

        ${createCssExample(
            "Example 1: Basic Box Model",
            "This example demonstrates content, padding, border, and margin.",
            `div {
    width: 250px;
    padding: 20px;
    border: 5px solid blue;
    margin: 30px;
}`
        )}

        <h2>CSS Content</h2>
        <p>The content area contains the actual text, images, or other elements. You can control its size using width and height.</p>

        ${createCssExample(
            "Example 2: Content Area",
            "This example sets the width and height of the content area.",
            `div {
    width: 300px;
    height: 100px;
    background-color: lightblue;
}`
        )}

        <h2>CSS Padding</h2>
        <p>Padding creates space between the content and the border of an element.</p>

        ${createCssExample(
            "Example 3: Padding",
            "This example adds space inside the element.",
            `div {
    padding: 30px;
    background-color: lightyellow;
    border: 2px solid orange;
}`
        )}

        <h2>CSS Border and Margin</h2>
        <p>The border surrounds the content and padding, while the margin creates space outside the border.</p>

        ${createCssExample(
            "Example 4: Border and Margin",
            "This example demonstrates the border and margin properties.",
            `div {
    border: 5px solid green;
    margin: 40px;
    padding: 20px;
}`
        )}

        <h2>CSS Box Sizing</h2>
        <p>The box-sizing property controls how the total width and height of an element are calculated. With border-box, padding and border are included in the specified width and height.</p>

        ${createCssExample(
            "Example 5: Box Sizing",
            "This example uses border-box to control the total size of an element.",
            `div {
    width: 300px;
    height: 150px;
    padding: 20px;
    border: 5px solid red;
    box-sizing: border-box;
}`
        )}

        <div class="tutorial-navigation">
            <button onclick="renderHeightWidth()">❮ Previous</button>
            <button onclick="renderOutline()">Next ❯</button>
        </div>
    `;
}

function renderOutline() {
    content.innerHTML = `
        <h1>CSS Outline</h1>

        <p>An outline is a line drawn outside an element's border. It is used to make elements stand out on a webpage.</p>

        <h2>CSS Outline Style</h2>
        <p>The outline-style property specifies the style of an outline.</p>

        ${createCssExample(
            "Example 1: Outline Styles",
            "This example demonstrates different outline styles.",
            `h1 {
    outline-style: solid;
}

p {
    outline-style: dashed;
}

h2 {
    outline-style: dotted;
}`
        )}

        <h2>CSS Outline Width</h2>
        <p>The outline-width property specifies the thickness of the outline.</p>

        ${createCssExample(
            "Example 2: Outline Width",
            "This example sets different outline widths.",
            `h1 {
    outline-style: solid;
    outline-width: 5px;
}

p {
    outline-style: solid;
    outline-width: 2px;
}`
        )}

        <h2>CSS Outline Color</h2>
        <p>The outline-color property is used to set the color of an outline.</p>

        ${createCssExample(
            "Example 3: Outline Color",
            "This example applies different colors to outlines.",
            `h1 {
    outline-style: solid;
    outline-color: red;
}

p {
    outline-style: solid;
    outline-color: blue;
}`
        )}

        <h2>CSS Outline Shorthand</h2>
        <p>The outline shorthand property allows you to set the outline width, style, and color in one declaration.</p>

        ${createCssExample(
            "Example 4: Outline Shorthand",
            "This example uses the outline shorthand property.",
            `h1 {
    outline: 3px solid red;
}

p {
    outline: 2px dashed blue;
}`
        )}

        <h2>CSS Outline Offset</h2>
        <p>The outline-offset property adds space between the outline and the element's border.</p>

        ${createCssExample(
            "Example 5: Outline Offset",
            "This example creates space between the border and the outline.",
            `h1 {
    border: 2px solid black;
    outline: 3px solid red;
    outline-offset: 10px;
}`
        )}

        <div class="tutorial-navigation">
            <button onclick="renderBoxModel()">❮ Previous</button>
            <button onclick="renderText()">Next ❯</button>
        </div>
    `;
}

function renderText() {
    content.innerHTML = `
        <h1>CSS Text</h1>

        <p>CSS provides several properties to control the appearance of text on a webpage. You can change text color, alignment, decoration, transformation, spacing, and more.</p>

        <h2>CSS Text Color</h2>
        <p>The color property is used to set the color of text.</p>

        ${createCssExample(
            "Example 1: Text Color",
            "This example changes the colors of different text elements.",
            `h1 {
    color: blue;
}

p {
    color: red;
}

h2 {
    color: green;
}`
        )}

        <h2>CSS Text Alignment</h2>
        <p>The text-align property is used to set the horizontal alignment of text. Common values include left, right, center, and justify.</p>

        ${createCssExample(
            "Example 2: Text Alignment",
            "This example demonstrates different text alignment values.",
            `h1 {
    text-align: center;
}

p {
    text-align: justify;
}

h2 {
    text-align: right;
}`
        )}

        <h2>CSS Text Decoration</h2>
        <p>The text-decoration property is used to add or remove decorative lines from text, such as underlines and overlines.</p>

        ${createCssExample(
            "Example 3: Text Decoration",
            "This example demonstrates different text decorations.",
            `h1 {
    text-decoration: underline;
}

p {
    text-decoration: overline;
}

h2 {
    text-decoration: line-through;
}`
        )}

        <h2>CSS Text Transformation</h2>
        <p>The text-transform property controls the capitalization of text. It can convert text to uppercase, lowercase, or capitalize each word.</p>

        ${createCssExample(
            "Example 4: Text Transformation",
            "This example demonstrates different text transformations.",
            `h1 {
    text-transform: uppercase;
}

p {
    text-transform: lowercase;
}

h2 {
    text-transform: capitalize;
}`
        )}

        <h2>CSS Text Spacing</h2>
        <p>CSS provides properties such as letter-spacing, word-spacing, and line-height to control the spacing between letters, words, and lines.</p>

        ${createCssExample(
            "Example 5: Text Spacing",
            "This example demonstrates different text spacing properties.",
            `h1 {
    letter-spacing: 5px;
}

p {
    word-spacing: 10px;
}

h2 {
    line-height: 2;
}`
        )}

        <div class="tutorial-navigation">
            <button onclick="renderOutline()">❮ Previous</button>
            <button onclick="renderFonts()">Next ❯</button>
        </div>
    `;
}

function renderFonts() {
    content.innerHTML = `
        <h1>CSS Fonts</h1>

        <p>CSS font properties are used to control the appearance of text. You can change the font family, size, style, weight, and other font settings.</p>

        <h2>CSS Font Family</h2>
        <p>The font-family property specifies the font used for text. You can choose different font families such as Arial, Verdana, and Times New Roman.</p>

        ${createCssExample(
            "Example 1: Font Family",
            "This example uses different font families for text elements.",
            `h1 {
    font-family: Arial, sans-serif;
}

p {
    font-family: "Times New Roman", serif;
}

h2 {
    font-family: Verdana, sans-serif;
}`
        )}

        <h2>CSS Font Size</h2>
        <p>The font-size property sets the size of the text. You can use units such as px, em, and rem.</p>

        ${createCssExample(
            "Example 2: Font Size",
            "This example demonstrates different font sizes.",
            `h1 {
    font-size: 40px;
}

p {
    font-size: 18px;
}

h2 {
    font-size: 2em;
}`
        )}

        <h2>CSS Font Style</h2>
        <p>The font-style property is mainly used to make text normal, italic, or oblique.</p>

        ${createCssExample(
            "Example 3: Font Style",
            "This example demonstrates different font styles.",
            `h1 {
    font-style: normal;
}

p {
    font-style: italic;
}

h2 {
    font-style: oblique;
}`
        )}

        <h2>CSS Font Weight</h2>
        <p>The font-weight property specifies how thick or bold the text should appear.</p>

        ${createCssExample(
            "Example 4: Font Weight",
            "This example demonstrates different font weights.",
            `h1 {
    font-weight: bold;
}

p {
    font-weight: normal;
}

h2 {
    font-weight: 900;
}`
        )}

        <h2>CSS Font Shorthand</h2>
        <p>The font shorthand property allows you to set multiple font properties in a single declaration.</p>

        ${createCssExample(
            "Example 5: Font Shorthand",
            "This example uses the font shorthand property to set font style, weight, size, and family.",
            `p {
    font: italic bold 20px Arial, sans-serif;
}`
        )}

        <div class="tutorial-navigation">
            <button onclick="renderText()">❮ Previous</button>
            <button onclick="renderIcons()">Next ❯</button>
        </div>
    `;
}

function renderIcons() {
    content.innerHTML = `
        <h1>CSS Icons</h1>

        <p>CSS icons are small graphical symbols used to improve the appearance and usability of a webpage. Icons can represent actions, objects, and information.</p>

        <h2>Using Unicode Symbols as Icons</h2>
        <p>You can use Unicode characters to display simple icons without installing an additional library.</p>

        ${createCssExample(
            "Example 1: Unicode Icons",
            "This example displays symbols using CSS.",
            `h1::before {
    content: "★ ";
    color: orange;
}

p::before {
    content: "✓ ";
    color: green;
}`
        )}

        <h2>CSS Icon Color</h2>
        <p>You can use the color property to change the color of icons.</p>

        ${createCssExample(
            "Example 2: Icon Colors",
            "This example changes the colors of icon symbols.",
            `h1::before {
    content: "♥ ";
    color: red;
}

p::before {
    content: "★ ";
    color: blue;
}`
        )}

        <h2>CSS Icon Size</h2>
        <p>The font-size property controls the size of text-based icons.</p>

        ${createCssExample(
            "Example 3: Icon Size",
            "This example displays icons in different sizes.",
            `h1::before {
    content: "★ ";
    font-size: 40px;
}

p::before {
    content: "✓ ";
    font-size: 25px;
}`
        )}

        <h2>Using Icon Libraries</h2>
        <p>Icon libraries such as Font Awesome, Bootstrap Icons, and Google Material Icons provide ready-made icons for websites. They require the appropriate library to be included in the HTML page.</p>

        ${createCssExample(
            "Example 4: Styling Library Icons",
            "This CSS styles icon elements when an icon library and matching HTML elements are available.",
            `i {
    color: blue;
    font-size: 30px;
}

.icon {
    color: green;
    font-size: 35px;
}`
        )}

        <h2>CSS Icon Hover Effect</h2>
        <p>You can use the hover selector to change an icon's appearance when a user moves the mouse over it.</p>

        ${createCssExample(
            "Example 5: Icon Hover Effect",
            "This example changes the icon color when the mouse moves over the heading.",
            `h1::before {
    content: "★ ";
    color: orange;
    transition: color 0.3s;
}

h1:hover::before {
    color: red;
}`
        )}

        <div class="tutorial-navigation">
            <button onclick="renderFonts()">❮ Previous</button>
            <button onclick="renderLinks()">Next ❯</button>
        </div>
    `;
}

function renderLinks() {
    content.innerHTML = `
        <h1>CSS Links</h1>

        <p>CSS links allow you to style hyperlinks on a webpage. You can change their colors, remove underlines, and create different effects when users interact with them.</p>

        <h2>CSS Link Colors</h2>
        <p>The color property changes the color of hyperlinks.</p>

        ${createCssExample(
            "Example 1: Link Colors",
            "This example sets different colors for hyperlinks.",
            `a {
    color: blue;
}

a:visited {
    color: purple;
}`
        )}

        <h2>CSS Link Text Decoration</h2>
        <p>The text-decoration property controls decorative lines on links. You can remove the default underline.</p>

        ${createCssExample(
            "Example 2: Removing Underlines",
            "This example removes the underline from hyperlinks.",
            `a {
    text-decoration: none;
}`
        )}

        <h2>CSS Link Background Color</h2>
        <p>You can use the background-color property to add a background color to hyperlinks.</p>

        ${createCssExample(
            "Example 3: Link Background",
            "This example adds a background color and padding to hyperlinks.",
            `a {
    background-color: lightblue;
    padding: 10px;
    text-decoration: none;
}`
        )}

        <h2>CSS Link States</h2>
        <p>Links have four common states:</p>

        <ul>
            <li><b>a:link</b> - A normal, unvisited link.</li>
            <li><b>a:visited</b> - A link the user has visited.</li>
            <li><b>a:hover</b> - A link when the mouse moves over it.</li>
            <li><b>a:active</b> - A link while it is being clicked.</li>
        </ul>

        ${createCssExample(
            "Example 4: Link States",
            "This example demonstrates the four common link states.",
            `a:link {
    color: blue;
}

a:visited {
    color: purple;
}

a:hover {
    color: red;
}

a:active {
    color: green;
}`
        )}

        <h2>CSS Link as a Button</h2>
        <p>You can style a hyperlink to look like a button by adding background colors, padding, and other properties.</p>

        ${createCssExample(
            "Example 5: Link Button",
            "This example creates a button-like appearance for a hyperlink.",
            `a {
    display: inline-block;
    background-color: green;
    color: white;
    padding: 12px 20px;
    text-decoration: none;
    border-radius: 5px;
}

a:hover {
    background-color: darkgreen;
}`
        )}

        <div class="tutorial-navigation">
            <button onclick="renderIcons()">❮ Previous</button>
            <button onclick="renderLists()">Next ❯</button>
        </div>
    `;
}

function renderLists() {
    content.innerHTML = `
        <h1>CSS Lists</h1>

        <p>CSS list properties allow you to control the appearance of ordered and unordered lists. You can change list markers, positions, and styles.</p>

        <h2>CSS List Style Type</h2>
        <p>The list-style-type property specifies the type of marker used for list items.</p>

        ${createCssExample(
            "Example 1: List Style Type",
            "This example demonstrates different list marker styles.",
            `ul {
    list-style-type: square;
}

ol {
    list-style-type: upper-roman;
}

ul.circle-list {
    list-style-type: circle;
}`
        )}

        <h2>CSS List Style Position</h2>
        <p>The list-style-position property specifies whether list markers appear inside or outside the content flow.</p>

        ${createCssExample(
            "Example 2: List Style Position",
            "This example demonstrates inside and outside list marker positions.",
            `ul {
    list-style-position: inside;
}

ol {
    list-style-position: outside;
}`
        )}

        <h2>CSS List Style Image</h2>
        <p>The list-style-image property allows you to use an image as a list marker.</p>

        ${createCssExample(
            "Example 3: List Style Image",
            "This example uses an image as the list marker.",
            `ul {
    list-style-image: url("https://www.w3schools.com/css/sqpurple.gif");
}`
        )}

        <h2>CSS Remove List Markers</h2>
        <p>You can remove the default list markers by setting list-style-type to none.</p>

        ${createCssExample(
            "Example 4: Remove List Markers",
            "This example removes the markers from an unordered list.",
            `ul {
    list-style-type: none;
    padding: 0;
    margin: 0;
}`
        )}

        <h2>CSS List Shorthand</h2>
        <p>The list-style shorthand property allows you to set the list marker type, position, and image in one declaration.</p>

        ${createCssExample(
            "Example 5: List Style Shorthand",
            "This example uses the list-style shorthand property.",
            `ul {
    list-style: square inside;
}

ol {
    list-style: upper-roman outside;
}`
        )}

        <div class="tutorial-navigation">
            <button onclick="renderLinks()">❮ Previous</button>
            <button onclick="renderTables()">Next ❯</button>
        </div>
    `;
}

function renderTables() {
    content.innerHTML = `
        <h1>CSS Tables</h1>

        <p>CSS table properties allow you to control the appearance of HTML tables. You can change borders, spacing, alignment, and background colors.</p>

        <h2>CSS Table Borders</h2>
        <p>The border property is used to add borders around table elements.</p>

        ${createCssExample(
            "Example 1: Table Borders",
            "This example adds borders to a table and its cells.",
            `table, th, td {
    border: 1px solid black;
}`
        )}

        <h2>CSS Border Collapse</h2>
        <p>The border-collapse property specifies whether table borders should be separated or combined into a single border.</p>

        ${createCssExample(
            "Example 2: Border Collapse",
            "This example combines adjacent table borders.",
            `table {
    border-collapse: collapse;
    width: 100%;
}

th, td {
    border: 1px solid black;
    padding: 10px;
}`
        )}

        <h2>CSS Table Width and Height</h2>
        <p>You can use the width and height properties to control the size of a table and its cells.</p>

        ${createCssExample(
            "Example 3: Table Width and Height",
            "This example sets the table width and cell height.",
            `table {
    width: 100%;
}

th, td {
    height: 50px;
    padding: 10px;
}`
        )}

        <h2>CSS Table Alignment</h2>
        <p>The text-align property controls horizontal text alignment, while vertical-align controls vertical alignment inside table cells.</p>

        ${createCssExample(
            "Example 4: Table Alignment",
            "This example aligns text horizontally and vertically.",
            `th {
    text-align: center;
}

td {
    text-align: left;
    vertical-align: middle;
}`
        )}

        <h2>CSS Table Hover and Striped Rows</h2>
        <p>You can use pseudo-classes such as nth-child() and hover to create striped table rows and highlight rows when users move the mouse over them.</p>

        ${createCssExample(
            "Example 5: Table Hover and Striped Rows",
            "This example adds alternate row colors and a hover effect.",
            `tr:nth-child(even) {
    background-color: lightgray;
}

tr:hover {
    background-color: lightblue;
}`
        )}

        <div class="tutorial-navigation">
            <button onclick="renderLists()">❮ Previous</button>
            <button onclick="renderDisplay()">Next ❯</button>
        </div>
    `;
}

function renderDisplay() {
    content.innerHTML = `
        <h1>CSS Display</h1>

        <p>
            The CSS display property is used to specify how an HTML element
            should be displayed on a webpage.
        </p>

        <h2>The display Property</h2>

        <p>
            Different display values change how elements occupy space and
            interact with other elements.
        </p>

        <h2>1. Display: Block</h2>

        <p>
            Block elements start on a new line and take up the available width.
        </p>

        ${createCssExample(
            "Block Display",
            "The div elements are displayed as block elements.",
            `div {
    display: block;
    background-color: lightblue;
    padding: 10px;
}`
        )}

        <h2>2. Display: Inline</h2>

        <p>
            Inline elements do not start on a new line. They only take up
            the space required by their content.
        </p>

        ${createCssExample(
            "Inline Display",
            "The span elements are displayed inline.",
            `span {
    display: inline;
    background-color: lightgreen;
    padding: 5px;
}`
        )}

        <h2>3. Display: Inline-Block</h2>

        <p>
            Inline-block elements stay on the same line while allowing
            width and height to be set.
        </p>

        ${createCssExample(
            "Inline-Block Display",
            "Inline-block elements can have their own dimensions.",
            `.box {
    display: inline-block;
    width: 120px;
    height: 80px;
    background-color: orange;
    margin: 5px;
}`
        )}

        <h2>4. Display: None</h2>

        <p>
            The display: none property completely hides an element.
            It also removes the element from the page layout.
        </p>

        ${createCssExample(
            "Hide an Element",
            "The element will not be displayed.",
            `.hidden {
    display: none;
}`
        )}

        <h2>5. Visibility: Hidden</h2>

        <p>
            The visibility: hidden property hides an element but keeps
            its original space in the layout.
        </p>

        ${createCssExample(
            "Hidden Visibility",
            "The element becomes invisible but its space remains.",
            `.hidden {
    visibility: hidden;
}`
        )}

        <h2>Difference Between display: none and visibility: hidden</h2>

        <ul>
            <li><b>display: none:</b> Hides the element and removes its space.</li>
            <li><b>visibility: hidden:</b> Hides the element but keeps its space.</li>
        </ul>

        <div class="page-navigation">
            <button onclick="renderTables()">Previous</button>
            <button onclick="renderMaxWidth()">Next</button>
        </div>
    `;
}

function renderMaxWidth() {
    content.innerHTML = `
        <h1>CSS Max-Width</h1>

        <p>
            The CSS max-width property defines the maximum width of an element.
            It prevents an element from becoming wider than a specified value.
        </p>

        <h2>1. Setting a Maximum Width</h2>

        <p>
            The element can become smaller when necessary, but it cannot
            become wider than the maximum width.
        </p>

        ${createCssExample(
            "Maximum Width",
            "The container cannot become wider than 500 pixels.",
            `.container {
    max-width: 500px;
    background-color: lightblue;
    padding: 20px;
}`
        )}

        <h2>2. Difference Between Width and Max-Width</h2>

        <p>
            The width property sets the element's width. The max-width property
            sets its maximum allowed width.
        </p>

        ${createCssExample(
            "Width and Max-Width",
            "Compare a fixed width with a maximum width.",
            `.fixed {
    width: 500px;
    background-color: lightcoral;
}

.responsive {
    max-width: 500px;
    background-color: lightgreen;
}`
        )}

        <h2>3. Centering an Element</h2>

        <p>
            You can use margin: auto to horizontally center a block element
            that has a specified width or maximum width.
        </p>

        ${createCssExample(
            "Center an Element",
            "The container is centered horizontally.",
            `.container {
    max-width: 600px;
    margin: auto;
    background-color: lightblue;
    padding: 20px;
}`
        )}

        <h2>4. Responsive Images</h2>

        <p>
            Setting max-width: 100% prevents an image from becoming wider
            than its containing element.
        </p>

        ${createCssExample(
            "Responsive Image",
            "The image can shrink to fit its container.",
            `img {
    max-width: 100%;
    height: auto;
}`
        )}

        <h2>5. Using Box-Sizing</h2>

        <p>
            The box-sizing property helps control how the total width
            of an element is calculated.
        </p>

        ${createCssExample(
            "Max-Width with Box-Sizing",
            "Using border-box includes padding and borders in the element's width.",
            `.container {
    max-width: 500px;
    box-sizing: border-box;
    padding: 20px;
    border: 2px solid black;
}`
        )}

        <h2>Why Use Max-Width?</h2>

        <ul>
            <li>It helps create responsive layouts.</li>
            <li>It prevents elements from becoming too wide.</li>
            <li>It improves webpage readability.</li>
            <li>It is useful when designing layouts for different screen sizes.</li>
        </ul>

        <div class="page-navigation">
            <button onclick="renderDisplay()">Previous</button>
            <button onclick="renderPosition()">Next</button>
        </div>
    `;
}

function renderPosition() {
    content.innerHTML = `
        <h1>CSS Position</h1>

        <p>
            The CSS position property specifies how an element is positioned
            on a webpage.
        </p>

        <h2>The position Property</h2>

        <p>
            There are five main position values:
        </p>

        <ul>
            <li>static</li>
            <li>relative</li>
            <li>absolute</li>
            <li>fixed</li>
            <li>sticky</li>
        </ul>

        <h2>1. Static Position</h2>

        <p>
            Static is the default position value. Elements appear in their
            normal document flow.
        </p>

        ${createCssExample(
            "Static Position",
            "The element stays in its normal position.",
            `.box {
    position: static;
    background-color: lightblue;
}`
        )}

        <h2>2. Relative Position</h2>

        <p>
            A relatively positioned element can be moved from its normal
            position using top, right, bottom, or left.
        </p>

        ${createCssExample(
            "Relative Position",
            "The element moves 20 pixels down and 30 pixels to the right.",
            `.box {
    position: relative;
    top: 20px;
    left: 30px;
    background-color: lightgreen;
}`
        )}

        <h2>3. Absolute Position</h2>

        <p>
            An absolutely positioned element is positioned relative to its
            nearest positioned ancestor. If there is no positioned ancestor,
            it uses the initial containing block.
        </p>

        ${createCssExample(
            "Absolute Position",
            "The element is positioned using top and right values.",
            `.box {
    position: absolute;
    top: 50px;
    right: 30px;
    background-color: orange;
}`
        )}

        <h2>4. Fixed Position</h2>

        <p>
            A fixed element stays in the same position relative to the
            browser viewport, even when the page is scrolled.
        </p>

        ${createCssExample(
            "Fixed Position",
            "The element stays at the top-right corner of the viewport.",
            `.box {
    position: fixed;
    top: 10px;
    right: 10px;
    background-color: lightcoral;
    padding: 10px;
}`
        )}

        <h2>5. Sticky Position</h2>

        <p>
            A sticky element behaves like a relatively positioned element
            until it reaches a specified scrolling position. It then sticks
            within its scrolling container.
        </p>

        ${createCssExample(
            "Sticky Position",
            "The element sticks to the top when the scrolling position reaches it.",
            `.box {
    position: sticky;
    top: 0;
    background-color: lightyellow;
    padding: 10px;
}`
        )}

        <h2>Positioning Properties</h2>

        <p>
            The top, right, bottom, and left properties are used to control
            the position of positioned elements.
        </p>

        <div class="page-navigation">
            <button onclick="renderMaxWidth()">Previous</button>
            <button onclick="renderZIndex()">Next</button>
        </div>
    `;
}

function renderZIndex() {
    content.innerHTML = `
        <h1>CSS Z-Index</h1>

        <p>
            The CSS z-index property controls the stacking order of
            positioned elements. It determines which element appears
            in front of or behind another element.
        </p>

        <h2>1. Understanding Z-Index</h2>

        <p>
            An element with a higher z-index value generally appears
            in front of an element with a lower value when they overlap.
        </p>

        ${createCssExample(
            "Basic Z-Index",
            "The blue box has a higher z-index value.",
            `.box1 {
    position: absolute;
    left: 20px;
    top: 20px;
    width: 120px;
    height: 100px;
    background-color: red;
    z-index: 1;
}

.box2 {
    position: absolute;
    left: 60px;
    top: 50px;
    width: 120px;
    height: 100px;
    background-color: blue;
    z-index: 2;
}`
        )}

        <h2>2. Positive Z-Index Values</h2>

        <p>
            Positive z-index values can bring an element in front
            of other overlapping elements.
        </p>

        ${createCssExample(
            "Positive Z-Index",
            "The second element has a higher stacking priority.",
            `.front {
    position: relative;
    z-index: 10;
    background-color: lightgreen;
}

.back {
    position: relative;
    z-index: 1;
    background-color: lightblue;
}`
        )}

        <h2>3. Negative Z-Index Values</h2>

        <p>
            A negative z-index value can place an element behind
            other elements in the same stacking context.
        </p>

        ${createCssExample(
            "Negative Z-Index",
            "The background element has a negative z-index.",
            `.background {
    position: relative;
    z-index: -1;
    background-color: lightcoral;
}`
        )}

        <h2>4. Z-Index with Relative Position</h2>

        <p>
            The z-index property works on positioned elements,
            such as elements with relative positioning.
        </p>

        ${createCssExample(
            "Relative Position and Z-Index",
            "The element is positioned relatively and given a z-index.",
            `.box {
    position: relative;
    top: 20px;
    z-index: 5;
    background-color: orange;
}`
        )}

        <h2>5. Auto Z-Index</h2>

        <p>
            The auto value gives an element the default stacking
            behavior within its stacking context.
        </p>

        ${createCssExample(
            "Auto Z-Index",
            "The element uses the default stacking behavior.",
            `.box {
    position: relative;
    z-index: auto;
    background-color: lightblue;
}`
        )}

        <h2>Important Notes</h2>
        <ul>
            <li>A higher z-index usually places an element in front.</li>
            <li>Positioned elements can use z-index.</li>
            <li>Stacking contexts can affect how z-index values interact.</li>
        </ul>

        <div class="page-navigation">
            <button onclick="renderPosition()">Previous</button>
            <button onclick="renderOverflow()">Next</button>
        </div>
    `;
}

function renderOverflow() {
    content.innerHTML = `
        <h1>CSS Overflow</h1>

        <p>
            The CSS overflow property controls what happens when
            content is too large to fit inside an element's box.
        </p>

        <h2>1. Overflow: Visible</h2>

        <p>
            Visible is the default overflow value. Content can appear
            outside the element's box.
        </p>

        ${createCssExample(
            "Visible Overflow",
            "The extra content can extend outside the container.",
            `.container {
    width: 200px;
    height: 80px;
    overflow: visible;
    border: 2px solid black;
}`
        )}

        <h2>2. Overflow: Hidden</h2>

        <p>
            Hidden clips content that extends outside the element's box.
            The extra content is not visible.
        </p>

        ${createCssExample(
            "Hidden Overflow",
            "Extra content is clipped.",
            `.container {
    width: 200px;
    height: 80px;
    overflow: hidden;
    border: 2px solid black;
}`
        )}

        <h2>3. Overflow: Scroll</h2>

        <p>
            Scroll adds scrolling mechanisms so users can access
            content that does not fit inside the container.
        </p>

        ${createCssExample(
            "Scroll Overflow",
            "The container can be scrolled to see additional content.",
            `.container {
    width: 200px;
    height: 100px;
    overflow: scroll;
    border: 2px solid black;
}`
        )}

        <h2>4. Overflow: Auto</h2>

        <p>
            Auto adds scrolling only when the content needs it.
        </p>

        ${createCssExample(
            "Auto Overflow",
            "Scrolling is available when the content exceeds the container.",
            `.container {
    width: 200px;
    height: 100px;
    overflow: auto;
    border: 2px solid black;
}`
        )}

        <h2>5. Overflow-X and Overflow-Y</h2>

        <p>
            You can control horizontal and vertical overflow separately.
        </p>

        ${createCssExample(
            "Overflow X and Y",
            "Horizontal and vertical overflow can have different values.",
            `.container {
    width: 200px;
    height: 100px;
    overflow-x: auto;
    overflow-y: hidden;
    border: 2px solid black;
}`
        )}

        <h2>Overflow Values</h2>

        <ul>
            <li><b>visible:</b> Content can extend outside the box.</li>
            <li><b>hidden:</b> Extra content is clipped.</li>
            <li><b>scroll:</b> Scrolling mechanisms are provided.</li>
            <li><b>auto:</b> Scrolling is provided when necessary.</li>
        </ul>

        <div class="page-navigation">
            <button onclick="renderZIndex()">Previous</button>
            <button onclick="renderFloat()">Next</button>
        </div>
    `;
}

function renderFloat() {
    content.innerHTML = `
        <h1>CSS Float</h1>

        <p>
            The CSS float property is used to position an element
            to the left or right side of its container. Text and
            inline content can wrap around a floated element.
        </p>

        <h2>1. Float: Left</h2>

        <p>
            The float: left property places an element on the left
            side of its container.
        </p>

        ${createCssExample(
            "Float Left",
            "The element floats to the left.",
            `.box {
    float: left;
    width: 120px;
    height: 100px;
    background-color: lightblue;
    margin-right: 15px;
}`
        )}

        <h2>2. Float: Right</h2>

        <p>
            The float: right property places an element on the
            right side of its container.
        </p>

        ${createCssExample(
            "Float Right",
            "The element floats to the right.",
            `.box {
    float: right;
    width: 120px;
    height: 100px;
    background-color: lightgreen;
    margin-left: 15px;
}`
        )}

        <h2>3. Float: None</h2>

        <p>
            The float: none property prevents an element from floating.
            It is the default value.
        </p>

        ${createCssExample(
            "Float None",
            "The element stays in its normal document flow.",
            `.box {
    float: none;
    background-color: orange;
    padding: 15px;
}`
        )}

        <h2>4. Clear Property</h2>

        <p>
            The clear property controls whether an element can appear
            next to floated elements.
        </p>

        ${createCssExample(
            "Clear Both",
            "The paragraph moves below floated elements.",
            `.image {
    float: left;
    width: 100px;
    height: 80px;
    background-color: lightblue;
}

.text {
    clear: both;
}`
        )}

        <h2>5. Clearfix Technique</h2>

        <p>
            A clearfix can help a parent container contain its floated
            child elements.
        </p>

        ${createCssExample(
            "Clearfix",
            "The clearfix creates a pseudo-element after the floated content.",
            `.container::after {
    content: "";
    display: table;
    clear: both;
}

.box {
    float: left;
    width: 100px;
    height: 80px;
    background-color: lightcoral;
}`
        )}

        <h2>Common Float Values</h2>

        <ul>
            <li><b>left:</b> Floats an element to the left.</li>
            <li><b>right:</b> Floats an element to the right.</li>
            <li><b>none:</b> Prevents floating.</li>
        </ul>

        <div class="page-navigation">
            <button onclick="renderOverflow()">Previous</button>
            <button onclick="renderAlign()">Next</button>
        </div>
    `;
}


function renderAlign() {
    content.innerHTML = `
        <h1>CSS Align</h1>

        <p>
            CSS alignment properties are used to position and align
            elements horizontally and vertically on a webpage.
        </p>

        <h2>1. Center Align Text</h2>

        <p>
            The text-align property can be used to center text
            inside an element.
        </p>

        ${createCssExample(
            "Center Text",
            "The text is horizontally centered.",
            `.container {
    text-align: center;
    background-color: lightblue;
    padding: 20px;
}`
        )}

        <h2>2. Center a Block Element</h2>

        <p>
            You can use margin: auto to horizontally center a block
            element with a defined width.
        </p>

        ${createCssExample(
            "Center a Block",
            "The block element is centered horizontally.",
            `.box {
    width: 300px;
    margin: auto;
    background-color: lightgreen;
    padding: 20px;
}`
        )}

        <h2>3. Align an Element Using Position</h2>

        <p>
            Positioning properties can be used to place an element
            on the right side of its positioned container.
        </p>

        ${createCssExample(
            "Position Alignment",
            "The box is placed at the top-right of its positioned parent.",
            `.container {
    position: relative;
    height: 150px;
}

.box {
    position: absolute;
    top: 0;
    right: 0;
    background-color: orange;
    padding: 15px;
}`
        )}

        <h2>4. Center Using Flexbox</h2>

        <p>
            Flexbox can center items horizontally and vertically
            inside a container.
        </p>

        ${createCssExample(
            "Flexbox Center",
            "The child element is centered in both directions.",
            `.container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 200px;
    background-color: lightblue;
}

.box {
    background-color: lightcoral;
    padding: 20px;
}`
        )}

        <h2>5. Align Using CSS Grid</h2>

        <p>
            CSS Grid can center an item inside a grid container
            using place-items.
        </p>

        ${createCssExample(
            "Grid Center",
            "The grid item is centered horizontally and vertically.",
            `.container {
    display: grid;
    place-items: center;
    height: 200px;
    background-color: lightgreen;
}

.box {
    background-color: orange;
    padding: 20px;
}`
        )}

        <h2>Common Alignment Properties</h2>

        <ul>
            <li><b>text-align:</b> Aligns inline content horizontally.</li>
            <li><b>margin: auto:</b> Can center a block element horizontally.</li>
            <li><b>justify-content:</b> Aligns items along the main axis in Flexbox.</li>
            <li><b>align-items:</b> Aligns items along the cross axis in Flexbox.</li>
            <li><b>place-items:</b> Aligns items in a CSS Grid container.</li>
        </ul>

        <div class="page-navigation">
            <button onclick="renderFloat() ">Previous</button>
            <button onclick="renderInlineBlock()">Next</button>
        </div>
    `;
}

function renderInlineBlock() {
    content.innerHTML = `
        <h1>CSS Inline-Block</h1>

        <p>
            The display: inline-block property allows elements
            to appear next to each other while also allowing
            width and height to be set.
        </p>

        <h2>1. Basic Inline-Block</h2>

        <p>
            Inline-block elements appear on the same line when
            enough horizontal space is available.
        </p>

        ${createCssExample(
            "Basic Inline-Block",
            "The boxes can appear next to each other.",
            `.box {
    display: inline-block;
    background-color: lightblue;
    padding: 20px;
    margin: 5px;
}`
        )}

        <h2>2. Setting Width and Height</h2>

        <p>
            Unlike normal inline elements, inline-block elements
            allow you to set width and height.
        </p>

        ${createCssExample(
            "Width and Height",
            "Each inline-block element has a specific size.",
            `.box {
    display: inline-block;
    width: 120px;
    height: 100px;
    background-color: lightgreen;
    margin: 5px;
}`
        )}

        <h2>3. Creating Navigation Links</h2>

        <p>
            Inline-block is useful when creating horizontal navigation
            links.
        </p>

        ${createCssExample(
            "Navigation Links",
            "Navigation links can be displayed next to each other.",
            `a {
    display: inline-block;
    padding: 12px 20px;
    background-color: lightblue;
    text-decoration: none;
    margin-right: 5px;
}`
        )}

        <h2>4. Inline-Block Alignment</h2>

        <p>
            The vertical-align property can control the vertical
            alignment of inline-block elements.
        </p>

        ${createCssExample(
            "Vertical Alignment",
            "The elements are aligned vertically.",
            `.box {
    display: inline-block;
    width: 100px;
    height: 60px;
    background-color: orange;
    vertical-align: middle;
}`
        )}

        <h2>5. Hiding Elements with Display</h2>

        <p>
            You can use display: none to completely remove an
            element from the page layout.
        </p>

        ${createCssExample(
            "Display None",
            "The hidden element does not occupy space.",
            `.hidden {
    display: none;
}

.visible {
    display: inline-block;
    background-color: lightcoral;
    padding: 15px;
}`
        )}

        <h2>Display: Inline vs Inline-Block</h2>

        <ul>
            <li><b>Inline:</b> Does not allow width and height to be set normally.</li>
            <li><b>Inline-block:</b> Allows width and height while staying inline.</li>
        </ul>

        <div class="page-navigation">
            <button onclick="renderAlign()">Previous</button>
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

document.getElementById("howToLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderHowTo();
});

document.getElementById("commentsLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderComments();
});

document.getElementById("errorsLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderErrors();
});

document.getElementById("colorsLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderColors();
});

document.getElementById("backgroundsLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderBackgrounds();
});

document.getElementById("bordersLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderBorders();
});

document.getElementById("marginsLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderMargins();
});

document.getElementById("paddingLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderPadding();
});

document.getElementById("heightWidthLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderHeightWidth();
});

document.getElementById("boxModelLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderBoxModel();
});

document.getElementById("outlineLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderOutline();
});

document.getElementById("textLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderText();
});

document.getElementById("fontsLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderFonts();
});

document.getElementById("iconsLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderIcons();
});

document.getElementById("linksLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderLinks();
});

document.getElementById("listsLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderLists();
});

document.getElementById("tablesLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderTables();
});

document.getElementById("displayLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderDisplay();
});

document.getElementById("maxWidthLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderMaxWidth();
});

document.getElementById("positionLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderPosition();
});

document.getElementById("zIndexLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderZIndex();
});

document.getElementById("overflowLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderOverflow();
});

document.getElementById("floatLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderFloat();
});

document.getElementById("alignLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderAlign();
});

document.getElementById("inlineBlockLink").addEventListener("click", function(event) {
    event.preventDefault();
    renderInlineBlock();
});


// LOAD HOME PAGE INITIALLY
renderHome();