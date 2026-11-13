function renderHome(content){
    content.innerHTML = 
    `
    <h1>HTML</h1><br>
    <h3>Learn HTML from the beginning</h3><br>
    <p>HTML (HyperText Markup Language) is the foundation of every website. It is used to create the structure and content of web pages, such as headings, paragraphs, images, links, tables, forms, and more.</p><br>
    <p>With SchoolX, you can learn HTML step by step through simple explanations, examples, and practical exercises.</p><br>
    <h3>What you will learn:</h3>
    <ul>
        <li>HTML document structure</li>
        <li>Headings and paragraphs</li>
        <li>Links and images</li>
        <li>Lists and tables</li>
        <li>Forms and input fields</li>
        <li>Semantic HTML</li>
        <li>HTML attributes</li>
        <li>Building your first web page</li>
    </ul><br>
    <h3>Start learning HTML and build your first webpage today.</h3>

    `;
}


function renderIntro(content){
    content.innerHTML = 
    `
    <h1>Introduction to HTML</h1><br>
    <p>HTML stands for HyperText Markup Language. It is the standard language used to create and structure content on websites.</p><br>
    <p>Every website you visit uses HTML to define its basic structure. HTML tells the browser what each part of a webpage is, such as headings, paragraphs, images, links, lists, tables, and forms.</p><br>
    <h3>Why Learn HTML?</h3>
    <p>HTML is the first step in learning web development. It is simple to learn and provides the foundation for creating websites.</p>
    <p>By learning HTML, you will be able to:</p>
    <ul>
        <li>Create your own webpages</li>
        <li>Add text, images, and links</li>
        <li>Create lists and tables</li>
        <li>Build forms</li>
        <li>Structure webpage content</li>
        <li>Understand how websites are built</li>
    </ul><br>
    <h4>HTML creates the structure of a webpage.</h4>
    <h4>Your First HTML Page</h4>
    <p>Let's start with the basic structure of an HTML document and learn how each part works step by step.</p>

    `;
}


function renderDocument(content){
    content.innerHTML = 
    `
    <h1>HTML Document Structure</h1><br>
    <p>Every HTML webpage follows a basic structure. This structure helps the browser understand and display the webpage correctly.</p><br>

    <form action="../output.php" method="post" target="_blank">
        <textarea name="mcg" id="mcg" rows="10" cols="50">
            <!DOCTYPE html>
                <html>
                    <head>
                    <title>SchoolX</title>
                    </head>
                    <body>
                        <h1>Hello World</h1>
                        <p>Welcome to my webpage.</p>
                    </body>
                </html>
        </textarea>
        <br>
        <button type="submit" name="runHtml">Run</button>
    </form><br>

    <h3>Understanding the Structure</h3>
    <ul>
        <li>&lt;!DOCTYPE html&gt; tells the browser that the document uses HTML5.</li>
        <li>&lt;html&gt; is the root element of the webpage.</li>
        <li>&lt;head&gt; contains information about the webpage.</li>
        <li>&lt;title&gt; defines the title shown in the browser tab.</li>
        <li>&lt;body&gt; contains the visible content of the webpage.</li>
    </ul>

    <p>The &lt;body&gt; is where you will add headings, paragraphs, images, links, and other webpage content.</p>
    `;
}


function renderHedings(content){
    content.innerHTML = 
    `
    <h1>HTML Headings</h1><br>
    <p>Headings are used to give titles and organize the content of a webpage.</p>
    <p>HTML provides six levels of headings:</p>

    <form action="../output.php" method="post" target="_blank">
        <textarea name="mcg" id="mcg" rows="10" cols="50">
            <h1>Main Heading</h1>
            <h2>Heading 2</h2>
            <h3>Heading 3</h3>
            <h4>Heading 4</h4>
            <h5>Heading 5</h5>
            <h6>Heading 6</h6>
        </textarea>
        <br>
        <button type="submit" name="runHtml">Run</button>
    </form><br>

    <p>&lt;h1&gt; is the largest and most important heading, while &lt;h6&gt; is the smallest.</p><br>
    <h3>Example</h3>

    <form action="../output.php" method="post" target="_blank">
        <textarea name="mcg" id="mcg" rows="10" cols="50">
            <h1>Web Development</h1>
            <h2>HTML</h2>
            <h3>HTML Basics</h3>
        </textarea>
        <br>
        <button type="submit" name="runHtml">Run</button>
    </form><br>

    <p>Use headings to organize your webpage into clear sections.</p>
    <p>Tip: Normally, use one main &lt;h1&gt; for the main page title and use &lt;h2&gt; and &lt;h3&gt; for sub-sections.</p>
    <br><br><br>
    `;
}


function renderParagraphs(content){
    content.innerHTML = 
    `
    <h1>HTML Paragraphs</h1><br>
    <p>The &lt;p&gt; element is used to create paragraphs in HTML.</p><br>

    <form action="../output.php" method="post" target="_blank">
        <textarea name="mcg" id="mcg" rows="10" cols="50">
                
            <p>This is my first paragraph.</p>
               
        </textarea>
        <br>
        <button type="submit" name="runHtml">Run</button>
    </form><br>

    <p>You can create multiple paragraphs by using multiple &lt;p&gt; elements.</p><br>

    <form action="../output.php" method="post" target="_blank">
        <textarea name="mcg" id="mcg" rows="10" cols="50">

            <p>HTML is used to create webpages.</p>
            <p>CSS is used to style webpages.</p>
               
        </textarea>
        <br>
        <button type="submit" name="runHtml">Run</button>
    </form><br>

    <p>The browser automatically displays each paragraph on a new line.</p>
    <br>
    <h3>Line Breaks</h3>
    <p>The &lt;br&gt; tag is used to create a line break.</p>

    <form action="../output.php" method="post" target="_blank">
        <textarea name="mcg" id="mcg" rows="10" cols="50">

            Hello<br>
            Welcome to SchoolX
               
        </textarea>
        <br>
        <button type="submit" name="runHtml">Run</button>
        </form><br>

    <p>The &lt;br&gt; element does not need a closing tag.</p><br><br><br>
    `;
}


function renderLinks(content){
    content.innerHTML = 
    `
    <h1>HTML Links</h1><br>
    <p>Links allow users to move from one webpage to another webpage or website.</p>
    <p>The &lt;a&gt; element is used to create a link.</p><br>

    <form action="../output.php" method="post" target="_blank">
        <textarea name="mcg" id="mcg" rows="10" cols="50">

            <a href="https://www.google.com">Visit Google</a>
               
        </textarea>
        <br>
        <button type="submit" name="runHtml">Run</button>
    </form><br>

    <p>The href attribute specifies where the link should go.</p>

    <h3>Link to Another Page</h3>
    <p>You can also link to another page in your own website.</p>
    <p>&lt;a href="about.html"&gt; About Us &lt;/a&gt;</p>
    <p>When the user clicks the link, the browser opens the specified page.</p>
    <p>Links are an important part of website navigation.</p><br><br><br>
    `;
}


function renderImages(content){
    content.innerHTML = 
    `
    <h1>HTML Images</h1><br>
    <p>Images make webpages more attractive and help users understand content visually.</p><br>
    <p>The &lt;img&gt; element is used to display an image.</p><br>

    <form action="../output.php" method="post" target="_blank">
        <textarea name="mcg" id="mcg" rows="10" cols="50">

            <img src="school.png" alt="School">
               
        </textarea>
        <br>
        <button type="submit" name="runHtml">Run</button>
    </form><br>

    <h3>Important Attributes</h3><br>
    <p>The src attribute specifies the location of the image.</p>
    <p>The alt attribute provides alternative text for the image.</p><br>
    <p>You can also specify the width and height.</p><br>


    <form action="../output.php" method="post" target="_blank">
        <textarea name="mcg" id="mcg" rows="10" cols="50">

            <img src="school.png" alt="School" width="400" height="250">
               
        </textarea>
        <br>
        <button type="submit" name="runHtml">Run</button>
    </form><br>

    <p>The &lt;img&gt; element does not need a closing tag.</p>
    <p>Tip: Always use an alt attribute to describe your images.</p><br><br><br>
    `;
}


function renderLists(content){
    content.innerHTML = 
    `
    <h1>HTML Lists</h1><br>
    <p>Lists are useful for displaying a group of related items.</p><br>
    <p>HTML provides different types of lists.</p><br>
    <h3>Unordered List</h3>
    <p>An unordered list displays items using bullets.</p><br>

    <form action="../output.php" method="post" target="_blank">
        <textarea name="mcg" id="mcg" rows="10" cols="50">
            <ul>
                <li>HTML</li>
                <li>CSS</li>
                <li>JavaScript</li>
                <li>PHP</li>
            </ul>
        </textarea>
        <br>
        <button type="submit" name="runHtml">Run</button>
    </form><br>

    <h3>Ordered List</h3>
    <p>An ordered list displays items using numbers.</p><br>

    <form action="../output.php" method="post" target="_blank">
        <textarea name="mcg" id="mcg" rows="10" cols="50">
            <ol>
                <li>Learn HTML</li>
                <li>Learn CSS</li>
                <li>Learn JavaScript</li>
                <li>Learn PHP</li>
            </ol>
        </textarea>
        <br>
        <button type="submit" name="runHtml">Run</button>
    </form><br>

    <p>The &lt;li&gt; element is used for each item in both types of lists.</p><br><br><br>
    `;
}


function renderTables(content){
    content.innerHTML = 
    `
    <h1>HTML Tables</h1><br>
    <p>HTML tables are used to display information in rows and columns.</p><br>
    <p>A basic table uses &lt;table&gt;, &lt;tr&gt;, &lt;th&gt;, and &lt;td&gt; elements.</p>
    <br>

    <form action="../output.php" method="post" target="_blank">
        <textarea name="mcg" id="mcg" rows="10" cols="50">
            <table>
                <tr>
                    <th>Name</th>
                    <th>Age</th>
                </tr>
                <tr>
                    <td>Sachin</td>
                    <td>22</td>
                </tr>
            </table>
        </textarea>
        <br>
        <button type="submit" name="runHtml">Run</button>
    </form><br>

    <h3>Table Elements</h3>

    <ul>
        <li>&lt;table&gt; - Creates the table</li>
        <li>&lt;tr&gt; - Creates a table row</li>
        <li>&lt;th&gt; - Creates a table heading</li>
        <li>&lt;td&gt; - Creates a table data cell</li>
    </ul>
    <br>

    <p>Tables are useful for displaying structured information such as student marks, product details, and schedules.</p><br><br><br>
    `;
}


function renderForms(content){
    content.innerHTML = 
    `
    <h1>HTML Forms</h1><br>
    <p>Forms allow users to enter and submit information on a webpage.</p><br>
    <p>For example, forms can be used for registration, login, contact, and search pages.</p><br>


    <form action="../output.php" method="post" target="_blank">
        <textarea name="mcg" id="mcg" rows="10" cols="50">
            <form>
                <label>Name: </label>
                <input type="text">

                <label>Email: </label>
                <input type="email">

                <button type="submit">Submit</button>
             </form>
        </textarea>
        <br>
        <button type="submit" name="runHtml">Run</button>
    </form><br>

    <h3>Common Form Elements</h3>

    <ul>
        <li>&lt;form&gt; - Creates a form</li>
        <li>&lt;label&gt; - Adds a label</li>
        <li>&lt;input&gt; - Creates an input field</li>
        <li>&lt;textarea&gt; - Creates a larger text area</li>
        <li>&lt;select&gt; - Creates a dropdown list</li>
        <li>&lt;button&gt; - Creates a button</li>
    </ul>
    <br>

    <p>Forms are an important part of interactive websites.</p><br><br><br>
    `;
}


function renderAttributes(content){
    content.innerHTML = 
    `
    <h1>HTML Attributes</h1><br>
    <p>Attributes provide additional information about HTML elements.</p><br>
    <p>Attributes are written inside the opening tag.</p><br>
    <p>&lt;a href="https://www.google.com"&gt; Google &lt;/a&gt;</p>
    <p>Here, href is an attribute of the &lt;a&gt; element.</p><br>
    <h3>Common Attributes</h3>
    <p>Some commonly used HTML attributes are:</p>

    <ul>
        <li>href - Specifies a link destination</li>
        <li>src - Specifies an image or other resource</li>
        <li>alt - Provides alternative text</li>
        <li>width - Specifies width</li>
        <li>height - Specifies height</li>
        <li>id - Gives an element a unique identifier</li>
        <li>class - Groups elements for styling</li>
    </ul>
    <br>

    <p>Attributes help you control and provide additional information about HTML elements.</p><br><br><br>
    `;
}


function renderSemantic(content){
    content.innerHTML = 
    `
    <h1>HTML Semantic Elements</h1><br>
    <p>Semantic HTML elements clearly describe the purpose of their content.</p><br>
    <p>Instead of using &lt;div&gt; for everything, semantic elements help organize a webpage into meaningful sections.</p><br>
    <p>Common semantic elements include:</p><br>
    <p>&lt;header&gt; Header content &lt;/header&gt;</p><br>
    <p>&lt;nav&gt; Navigation links &lt;/nav&gt;</p><br>
    <p>&lt;main&gt; Main content &lt;/main&gt;</p><br>
    <p>&lt;section&gt; A section of content &lt;/section&gt;</p><br>
    <p>&lt;article&gt; An article &lt;/article&gt;</p><br>
    <p>&lt;footer&gt; Footer content &lt;/footer&gt;</p><br><br>

    <h3>Why Use Semantic HTML?</h3>
    <p>Semantic elements make your webpage:</p>

    <ul>
        <li>Easier to understand</li>
        <li>Easier to maintain</li>
        <li>More accessible</li>
        <li>Better organized</li>
    </ul>
    <br>

    <p>Using semantic HTML is an important part of writing clean and meaningful webpages.</p> <br><br><br>
    `;
}


function renderComments(content){
    content.innerHTML = 
    `
    <h1>HTML Comments</h1><br>
    <p>Comments are notes written inside HTML code. They are not displayed on the webpage.</p><br>
    <p>HTML comments are written like this:</p>
    <p>&lt;!-- This is a comment --&gt;</p><br>
    <p>You can also write comments across multiple lines:</p>
    <pre>
        &lt;!--
        This is a
        multi-line comment.
        --&gt;
    </pre><br>

    <h3>Why Use Comments?</h3>
    <p>Comments can help you:</p>

    <ul>
        <li>Explain your code</li>
        <li>Organize large HTML files</li>
        <li>Leave notes for yourself</li>
        <li>Temporarily disable code</li>
    </ul><br>

    <p>Comments are useful when working on larger projects or working with other developers.</p><br><br><br>
    `;
}



