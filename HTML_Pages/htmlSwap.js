function renderHome(content) {
    content.innerHTML = 
    `
        <h1>Welcome to HTML Tutorial</h1>

        <p>Welcome to our HTML learning platform! This tutorial is designed to help beginners understand HTML and learn how to create their own webpages step by step.</p>

        <p>HTML is the foundation of almost every website. By learning HTML, you can understand how webpages are structured and how different elements work together.</p>

        <hr>

        <h3>What Will You Learn?</h3>

        <p>In this tutorial, you will learn the basic and advanced concepts of HTML with simple explanations and practical examples.</p>

        <ul>
            <li>Introduction to HTML</li>
            <li>HTML document structure</li>
            <li>Headings and paragraphs</li>
            <li>Links and images</li>
            <li>Lists and tables</li>
            <li>HTML forms and input elements</li>
            <li>HTML attributes</li>
            <li>Semantic HTML elements</li>
            <li>HTML comments and formatting</li>
            <li>Audio, video and other advanced features</li>
        </ul>

        <hr>

        <h3>Why Should You Learn HTML?</h3>

        <ul>
            <li>HTML is easy to learn for beginners.</li>
            <li>It is the foundation of web development.</li>
            <li>It helps you create the structure of websites.</li>
            <li>It works together with CSS and JavaScript.</li>
            <li>It is useful for frontend and full-stack development.</li>
        </ul>

        <hr>

        <h3>How to Use This Tutorial</h3>

        <ol>
            <li>Select a topic from the sidebar.</li>
            <li>Read the explanation carefully.</li>
            <li>Study the HTML syntax and examples.</li>
            <li>Try the examples using the Run Code button.</li>
            <li>Complete the practice exercises.</li>
        </ol>

        <hr>

        <h3>What Do You Need to Start?</h3>

        <p>You only need a computer, a web browser and a text editor to start learning HTML.</p>

        <ul>
            <li><strong>Text Editor:</strong> Visual Studio Code or Notepad.</li>
            <li><strong>Web Browser:</strong> Google Chrome, Firefox or Edge.</li>
            <li><strong>Basic Knowledge:</strong> No previous programming experience is required.</li>
        </ul>

        <hr>

        <h3>How HTML Works with Other Technologies</h3>

        <table border="1">
            <tr>
                <th>Technology</th>
                <th>Purpose</th>
            </tr>
            <tr>
                <td>HTML</td>
                <td>Creates the structure of a webpage.</td>
            </tr>
            <tr>
                <td>CSS</td>
                <td>Controls the appearance and design.</td>
            </tr>
            <tr>
                <td>JavaScript</td>
                <td>Adds interactivity and dynamic behavior.</td>
            </tr>
        </table>
        <br><br>

        <strong>Remember:</strong>HTML builds the structure, CSS styles the webpage, and JavaScript makes the webpage interactive.

        <hr>

        <h3>Start Learning Today!</h3>

        <p>Choose Introduction from the sidebar and begin your journey into web development.</p>
        <br><br><br><br>

    `;
}


function renderIntro(content) {
    content.innerHTML = 
    `
        <h1>Introduction to HTML</h1>

            <p>HTML stands for HyperText Markup Language. It is the standard markup language used to create and structure webpages.</p>

            <p>HTML tells the web browser how to organize and display content such as headings, paragraphs, images, links, tables and forms.</p>

            <hr>

            <h3>1. What Is HTML?</h3>

            <p>HTML is a markup language, not a programming language. It uses predefined elements and tags to describe the structure of a webpage.</p>

            <p>A browser reads HTML documents and converts their elements into the visual webpage that users see.</p>

            <strong>Important:</strong>
            HTML does not perform programming logic like calculations, loops or conditions by itself. JavaScript is used for those tasks.

            <hr>

            <h3>2. Meaning of HyperText Markup Language</h3>

            <h4>HyperText</h4>
            <p>HyperText refers to text that contains links to other pages or resources. These links allow users to navigate between webpages.</p>

            <h4>Markup</h4>
            <p>Markup means using tags to identify and organize different parts of a document.</p>

            <h4>Language</h4>
            <p>HTML provides a standard set of elements and rules that browsers understand.</p>

            <hr>

            <h3>3. Basic HTML Example</h3>

            <p>Here is a simple HTML document:</p>

            <pre>
                &lt;!DOCTYPE html&gt;
                &lt;html&gt;
                    &lt;head&gt;
                        &lt;title&gt;My First Webpage&lt;/title&gt;
                    &lt;/head&gt;
                    &lt;body&gt;
                        &lt;h1&gt;Hello World!&lt;/h1&gt;
                        &lt;p&gt;This is my first webpage.&lt;/p&gt;
                    &lt;/body&gt;
                &lt;/html&gt;
            </pre>

            <h4>Output:</h4>

            <h1>Hello World!</h1>
            <p>This is my first webpage.</p>

            <p>Explanation of the elements:</p>

            <table border="1">
                <tr>
                    <th>Element</th>
                    <th>Purpose</th>
                </tr>
                <tr>
                    <td>&lt;!DOCTYPE html&gt;</td>
                    <td>Declares the document as HTML5.</td>
                </tr>
                <tr>
                    <td>&lt;html&gt;</td>
                    <td>Root element of the HTML document.</td>
                </tr>
                <tr>
                    <td>&lt;head&gt;</td>
                    <td>Contains document information and resources.</td>
                </tr>
                <tr>
                    <td>&lt;title&gt;</td>
                    <td>Defines the browser tab title.</td>
                </tr>
                <tr>
                    <td>&lt;body&gt;</td>
                    <td>Contains visible webpage content.</td>
                </tr>
                <tr>
                    <td>&lt;h1&gt;</td>
                    <td>Defines a main heading.</td>
                </tr>
                <tr>
                    <td>&lt;p&gt;</td>
                    <td>Defines a paragraph.</td>
                </tr>
            </table>

            <hr>

            <h3>4. What Are HTML Tags?</h3>

            <p>HTML tags are keywords written inside angle brackets. They tell the browser what type of content an element represents.</p>

            <p>Most HTML elements have an opening tag and a closing tag.</p>

            <pre>
                &lt;p&gt;This is a paragraph.&lt;/p&gt;
            </pre>

            <ul>
                <li><code>&lt;p&gt;</code> is the opening tag.</li>
                <li><code>This is a paragraph.</code> is the content.</li>
                <li><code>&lt;/p&gt;</code> is the closing tag.</li>
            </ul>

            <hr>

            <h3>5. What Are HTML Elements?</h3>

            <p>An HTML element usually consists of an opening tag, content and a closing tag.</p>

            <pre>&lt;h2&gt;About HTML&lt;/h2&gt;</pre>

            <p>However, some HTML elements are empty elements and do not require closing tags.</p>

            <pre>
                &lt;br&gt;
                &lt;hr&gt;
                &lt;img src="photo.jpg" alt="A photo"&gt;
            </pre>

            <hr>

            <h3>6. HTML Is Not Case-Sensitive</h3>

            <p>HTML tag names are not case-sensitive. This means browsers recognize uppercase and lowercase tag names.</p>

            <pre>
                &lt;P&gt;Hello World&lt;/P&gt;

                &lt;p&gt;Hello World&lt;/p&gt;
            </pre>

            <p>Both examples are interpreted as paragraph elements. However, lowercase tags are the recommended convention.</p>

            <hr>

            <h3>7. What Is an HTML File?</h3>

            <p>An HTML document is saved using the .html or .htm file extension.</p>

            <pre>
                index.html
                about.html
                contact.html
            </pre>

            <p>The browser opens these files and displays their webpage content.</p>

            <hr>

            <h3>8. Advantages of HTML</h3>

            <ul>
                <li>Easy to learn and understand.</li>
                <li>Free and supported by all modern browsers.</li>
                <li>Provides a standard structure for webpages.</li>
                <li>Works with CSS and JavaScript.</li>
                <li>Supports images, audio, video and hyperlinks.</li>
            </ul>

            <h3>9. HTML Limitations</h3>

            <ul>
                <li>HTML alone cannot create advanced interactive applications.</li>
                <li>It does not control the complete visual design.</li>
                <li>It cannot independently store or process database information.</li>
            </ul>

            <hr>

            <h3>10. Try It Yourself</h3>

            <p>Create a simple webpage with a heading, paragraph and a link.</p>

            <form action="../output.php" method="post" target="_blank">
                <textarea name="mcg" id="mcg" rows="13" cols="50">
                    <!DOCTYPE html>
                    <html>
                        <head>
                            <title>My First Webpage</title>
                        </head>
                        <body>
                            <h1>Welcome to HTML</h1>

                            <p>HTML is used to create webpages.</p>

                            <a href="https://www.w3schools.com">
                                Learn More
                            </a>
                        </body>
                    </html>
                </textarea>
                <br>
                <button type="submit" name="runHtml">Run</button>
            </form>

            <hr>

            <h3>11. Practice Questions</h3>

            <ol>
                <li>What does HTML stand for?</li>
                <li>Why is HTML called a markup language?</li>
                <li>Is HTML a programming language? Explain.</li>
                <li>What is the purpose of an HTML tag?</li>
                <li>What is the difference between an HTML tag and an element?</li>
                <li>What is the purpose of the body element?</li>
                <li>What is the file extension of an HTML document?</li>
                <li>Name three technologies used in frontend development.</li>
            </ol>

            <strong>Remember:</strong>
            HTML provides the structure of a webpage using predefined tags and elements.
            <br><br><br>

    `;
}


function renderDocument(content) {
    content.innerHTML = 
    `
        <h1>HTML Document Structure</h1>

            <p>Every HTML webpage follows a basic document structure. This structure helps browsers understand how the webpage should be organized and displayed.</p>

            <hr>

            <h3>1. Basic Structure of an HTML Document</h3>

            <p>A standard HTML5 document contains a DOCTYPE declaration, an HTML root element, a head section and a body section.</p>

            <pre>
                &lt;!DOCTYPE html&gt;
                &lt;html lang="en"&gt;

                    &lt;head&gt;
                        &lt;meta charset="UTF-8"&gt;
                        &lt;meta name="viewport"
                        content="width=device-width, initial-scale=1.0"&gt;
                        &lt;title&gt;My Webpage&lt;/title&gt;
                    &lt;/head&gt;

                    &lt;body&gt;
                        &lt;h1&gt;Welcome to My Website&lt;/h1&gt;
                        &lt;p&gt;This is my first webpage.&lt;/p&gt;
                    &lt;/body&gt;

                &lt;/html&gt;
            </pre>

            <hr>

            <h3>2. Understanding Each Part</h3>

            <h4>DOCTYPE Declaration</h4>

            <pre>&lt;!DOCTYPE html&gt;</pre>

            <p>The DOCTYPE declaration tells the browser that the document uses HTML5.</p>

            <ul>
                <li>It is written at the beginning of the document.</li>
                <li>It is not an HTML element.</li>
                <li>It helps the browser render the document in standards mode.</li>
            </ul>

            <h4>HTML Root Element</h4>

            <pre>
                &lt;html lang="en"&gt;
                    ...
                &lt;/html&gt;
            </pre>

            <p>The HTML element is the root element of the entire document. All other HTML elements are placed inside it.</p>

            <p>The lang attribute specifies the primary language of the webpage. Here, "en" represents English.</p>

            <h4>Head Section</h4>

            <pre>
                &lt;head&gt;
                    &lt;title&gt;My Webpage&lt;/title&gt;
                &lt;/head&gt;
            </pre>

            <p>The head element contains metadata and resources about the webpage. Most of its content is not displayed directly inside the webpage.</p>

            <p>It commonly contains:</p>

            <ul>
                <li>Page title.</li>
                <li>Character encoding information.</li>
                <li>Viewport settings.</li>
                <li>CSS stylesheet links.</li>
                <li>Metadata for search engines.</li>
            </ul>

            <h4>Body Section</h4>

            <pre>
                &lt;body&gt;
                    &lt;h1&gt;Welcome&lt;/h1&gt;
                    &lt;p&gt;This is a webpage.&lt;/p&gt;
                &lt;/body&gt;
            </pre>

            <p>The body element contains the visible content of a webpage, including headings, paragraphs, images, links, tables and forms.</p>

            <hr>

            <h3>3. Important Elements Inside the Head</h3>

            <h4>Character Encoding</h4>

            <pre>
                &lt;meta charset="UTF-8"&gt;
            </pre>

            <p>This specifies the character encoding used by the document. UTF-8 supports many characters from different languages and symbols.</p>

            <h4>Viewport Meta Tag</h4>

            <pre>
                &lt;meta name="viewport"
                    content="width=device-width, initial-scale=1.0"&gt;
            </pre>

            <p>This helps webpages display correctly on different screen sizes, especially mobile devices.</p>

            <h4>Title Element</h4>

            <pre>&lt;title&gt;My First Website&lt;/title&gt;</pre>

            <p>The title element defines the title displayed in the browser tab.</p>

            <hr>

            <h3>4. Difference Between Head and Body</h3>

            <table border="1">
                <tr>
                    <th>Head</th>
                    <th>Body</th>
                </tr>
                <tr>
                    <td>Contains metadata and resource references.</td>
                    <td>Contains webpage content.</td>
                </tr>
                <tr>
                    <td>Usually not displayed as page content.</td>
                    <td>Displayed in the browser window.</td>
                </tr>
                <tr>
                    <td>Contains title and meta elements.</td>
                    <td>Contains headings, paragraphs and images.</td>
                </tr>
            </table>

            <hr>

            <h3>5. Nested HTML Elements</h3>

            <p>HTML elements can be placed inside other elements. This is called nesting.</p>

            <pre>
                &lt;div&gt;
                    &lt;h2&gt;About Us&lt;/h2&gt;
                    &lt;p&gt;We are learning HTML.&lt;/p&gt;
                &lt;/div&gt;
            </pre>

            <p>In this example, the heading and paragraph are nested inside the div element.</p>

            <strong>Important:</strong>
            Always close elements in the correct order when nesting HTML elements.

            <hr>

            <h3>6. HTML Indentation</h3>

            <p>Indentation means adding spaces at the beginning of lines to make code easier to read.</p>

            <h4>Without Proper Indentation</h4>

            <pre>
                &lt;html&gt;
                    &lt;body&gt;
                    &lt;h1&gt;Hello&lt;/h1&gt;
                    &lt;p&gt;Welcome&lt;/p&gt;
                    &lt;/body&gt;
                &lt;/html&gt;
            </pre>

            <h4>With Proper Indentation</h4>

            <pre>
                &lt;html&gt;
                    &lt;body&gt;
                        &lt;h1&gt;Hello&lt;/h1&gt;
                        &lt;p&gt;Welcome&lt;/p&gt;
                    &lt;/body&gt;
                &lt;/html&gt;
            </pre>

            <p>Both examples work the same way, but proper indentation makes the code easier to understand and maintain.</p>

            <hr>

            <h3>7. Common Mistakes</h3>

            <ul>
                <li>Forgetting the DOCTYPE declaration.</li>
                <li>Forgetting to close HTML elements.</li>
                <li>Placing visible webpage content inside the head element.</li>
                <li>Using incorrect nesting of elements.</li>
                <li>Forgetting important metadata such as character encoding.</li>
            </ul>

            <hr>

            <p>Create a complete HTML document using the correct structure. Add a title, heading and paragraph.</p>

            <form action="../output.php" method="post" target="_blank">
                <textarea name="mcg" id="mcg" rows="10" cols="50">
                    <!DOCTYPE html>
                    <html lang="en">
                        <head>
                            <meta charset="UTF-8">
                            <meta name="viewport"
                            content="width=device-width, initial-scale=1.0">
                            <title>My HTML Document</title>
                        </head>
                        <body>

                            <h1>My First Website</h1>

                            <p>I am learning HTML document structure.</p>

                        </body>
                    </html>
                </textarea>

                <br>

                <button type="submit" name="runHtml">Run</button>
            </form>

            <br><br><br>
    `;
}


function renderHedings(content){
    content.innerHTML = 
    `
        <h1>HTML Headings</h1>

        <p>HTML headings are used to define titles and subtitles on a webpage. They help organize content into different sections and make information easier to understand.</p>

        <p>HTML provides six heading levels, starting from &lt;h1&gt; (the most important heading) to &lt;h6&gt; (the least important heading).</p>

        <hr>

        <h3>1. What Are HTML Headings?</h3>

        <p>Headings are HTML elements used to introduce topics and sections of a webpage. They help users quickly understand what each section is about.</p>

        <p>Headings also create a logical structure for webpage content, making it easier for users and search engines to understand the information.</p>

        <strong>Remember:</strong>
        HTML provides six heading elements:
        &lt;h1&gt;, &lt;h2&gt;, &lt;h3&gt;, &lt;h4&gt;, &lt;h5&gt; and &lt;h6&gt;.

        <hr>

        <h3>2. Six Levels of HTML Headings</h3>

        <p>Each heading level represents a different level of importance in the content hierarchy.</p>

        <table border="1">
            <tr>
                <th>Heading</th>
                <th>Description</th>
            </tr>
            <tr>
                <td>&lt;h1&gt;</td>
                <td>Main heading of the page.</td>
            </tr>
            <tr>
                <td>&lt;h2&gt;</td>
                <td>Major section heading.</td>
            </tr>
            <tr>
                <td>&lt;h3&gt;</td>
                <td>Subsection heading under h2.</td>
            </tr>
            <tr>
                <td>&lt;h4&gt;</td>
                <td>Subsection under h3.</td>
            </tr>
            <tr>
                <td>&lt;h5&gt;</td>
                <td>Lower-level heading.</td>
            </tr>
            <tr>
                <td>&lt;h6&gt;</td>
                <td>Lowest-level heading.</td>
            </tr>
        </table>

        <br><hr>

        <h3>3. HTML Heading Example</h3>

        <p>The following example demonstrates all six heading levels in one HTML document.</p>

        <pre>
            &lt;h1&gt;Main Heading&lt;/h1&gt;
            &lt;h2&gt;Second Heading&lt;/h2&gt;
            &lt;h3&gt;Third Heading&lt;/h3&gt;
            &lt;h4&gt;Fourth Heading&lt;/h4&gt;
            &lt;h5&gt;Fifth Heading&lt;/h5&gt;
            &lt;h6&gt;Sixth Heading&lt;/h6&gt;
        </pre>

        <h4>Output:</h4>

        <h1>Main Heading</h1>
        <h2>Second Heading</h2>
        <h3>Third Heading</h3>
        <h4>Fourth Heading</h4>
        <h5>Fifth Heading</h5>
        <h6>Sixth Heading</h6>

        <p>As shown above, browsers normally display different heading levels with different font sizes and styles. The h1 heading is usually the largest, while h6 is usually the smallest.</p>

        <strong>Important:</strong>
        The default heading sizes are provided by the browser. You can change their appearance using CSS.

        <hr>

        <h3>4. Understanding the Heading Hierarchy</h3>

        <p>Headings should be arranged in a logical order. A webpage normally starts with its main heading, followed by section headings and smaller subsections.</p>

        <pre>
            &lt;h1&gt;Web Development&lt;/h1&gt;

            &lt;h2&gt;HTML&lt;/h2&gt;
                &lt;h3&gt;HTML Introduction&lt;/h3&gt;
                &lt;h3&gt;HTML Elements&lt;/h3&gt;

            &lt;h2&gt;CSS&lt;/h2&gt;
                &lt;h3&gt;CSS Introduction&lt;/h3&gt;
                &lt;h3&gt;CSS Selectors&lt;/h3&gt;

            &lt;h2&gt;JavaScript&lt;/h2&gt;
                &lt;h3&gt;JavaScript Basics&lt;/h3&gt;
        </pre>

        <p>Here, Web Development is the main topic. HTML, CSS and JavaScript are major sections. Their individual concepts are subsections.</p>

        <p>Following a logical heading order helps readers understand the relationship between different sections of a webpage.</p>

        <hr>

        <h3>5. Importance of HTML Headings</h3>

        <p>HTML headings provide several benefits:</p>

            <ul>
                <li>
                    <strong>Content Organization:</strong>
                    They divide webpage content into meaningful sections.
                </li>
                <li>
                    <strong>Readability:</strong>
                    They help users scan a webpage and find information quickly.
                </li>
                <li>
                    <strong>Accessibility:</strong>
                    Screen readers can use headings to help users
                    navigate different sections.
                </li>
                <li>
                    <strong>SEO:</strong>
                    Descriptive headings help search engines
                    understand the structure and topics of a page.
                </li>
                <li>
                    <strong>Navigation:</strong>
                    Proper heading structures make long pages easier
                    to explore.
                </li>
            </ul>

        <hr>
        
        <h3>6. Best Practices for HTML Headings</h3>

        <ul>
            <li>Use meaningful and descriptive heading text.</li>
            <li>Start with a suitable main heading.</li>
            <li>Organize sections using h2, h3 and other levels.</li>
            <li>Keep the heading order logical.</li>
            <li>Do not use heading tags only for styling.</li>
            <li>Use CSS to control the visual appearance.</li>
            <li>Avoid unnecessary or empty headings.</li>
        </ul>

        <hr>

        <p>Create a webpage using all six heading levels. Add a paragraph below some headings and experiment with the structure.</p>

        <form action="../output.php" method="post" target="_blank">
            <textarea name="mcg" id="mcg" rows="10" cols="50">
                <!DOCTYPE html>
                <html>
                    <head>
                        <title>HTML Headings Example</title>
                    </head>
                    <body>

                        <h1>Web Development</h1>

                        <p>Learn the basics of web development.</p>

                        <h2>HTML</h2>
                        <p>HTML creates webpage structure.</p>

                        <h3>HTML Headings</h3>

                        <h4>Heading Levels</h4>

                        <h5>Important Concepts</h5>

                        <h6>Smallest Heading</h6>

                    </body>
                </html>
            </textarea>
            <br>
            <button type="submit" name="runHtml">Run</button>

        </form>
        <br><br><br>
    
    `;
}


function renderParagraphs(content){
    content.innerHTML = 
    `
    <h1>HTML Paragraphs</h1>

    <p>HTML paragraphs are used to display blocks of text on a webpage. They help organize information into readable sections.</p>

    <hr>

    <h3>1. What Are HTML Paragraphs?</h3>

    <p>The HTML paragraph element is represented by the &lt;p&gt; tag. It defines a paragraph of text. Browsers normally add some space before and after each paragraph.</p>

    <pre>
        &lt;p&gt;This is my first paragraph.&lt;/p&gt;
        &lt;p&gt;This is my second paragraph.&lt;/p&gt;
    </pre>

    <h4>Output:</h4>

    <p>This is my first paragraph.</p>
    <p>This is my second paragraph.</p>

    <hr>

    <h3>2. Paragraph Opening and Closing Tags</h3>

    <p>A paragraph normally has an opening tag, content and a closing tag.</p>

    <pre>
        &lt;p&gt;Learning HTML is interesting.&lt;/p&gt;
    </pre>
   
    <ul>
        <li>&lt;p&gt; - Opening tag.</li>
        <li>Learning HTML is interesting. - Content.</li>
        <li>&lt;/p&gt; - Closing tag.</li>
    </ul>

    <hr>

    <h3>3. HTML Paragraphs and Automatic Spacing</h3>

    <p>Browsers automatically display paragraphs as separate blocks and normally add vertical margins.</p>

    <pre>
        &lt;p&gt;First paragraph.&lt;/p&gt;
        &lt;p&gt;Second paragraph.&lt;/p&gt;
        &lt;p&gt;Third paragraph.&lt;/p&gt;
    </pre>

    <p>You do not need to add extra spaces between paragraph tags to separate them visually.</p>

    <hr>

    <h3>4. HTML Line Breaks</h3>

    <p>The &lt;br&gt; element creates a line break. It moves the following content to a new line without starting a new paragraph.</p>

    <pre>
        &lt;p&gt;
            My name is John.&lt;br&gt;
            I am learning HTML.&lt;br&gt;
            Welcome to my webpage!
        &lt;/p&gt;
    </pre>

    <h4>Output:</h4>

    <p>
        My name is John.<br>
        I am learning HTML.<br>
        Welcome to my webpage!
    </p>
    
    <strong>Remember:</strong>
    The br element is an empty element. It does not need a separate closing tag.

    <hr>

    <h3>5. HTML Horizontal Rules</h3>

    <p>The &lt;hr&gt; element creates a thematic br between sections of content. Browsers normally display it as a horizontal line.</p>

    <pre>
        &lt;h2&gt;Introduction&lt;/h2&gt;
        &lt;p&gt;This is the introduction section.&lt;/p&gt;

        &lt;hr&gt;

        &lt;h2&gt;Conclusion&lt;/h2&gt;
        &lt;p&gt;This is the conclusion section.&lt;/p&gt;
    </pre>
          
    <h4>Output:</h4>

    <h2>Introduction</h2>
    <p>This is the introduction section.</p>
    <hr>
    <h2>Conclusion</h2>
    <p>This is the conclusion section.</p>

    <hr>

    <h3>6. HTML Preformatted Text</h3>

    <p>The &lt;pre&gt; element displays text while preserving spaces and line breaks as written in the HTML source.</p>

    <pre>
        &lt;pre&gt;
            Name: John
            Age:  20
            City: Colombo
        &lt;/pre&gt;
    </pre>

    <h4>Output:</h4>

    <pre>
        Name: John
        Age:  20
        City: Colombo
    </pre>

    <p>Unlike normal paragraph text, the pre element preserves consecutive spaces and line breaks. Browsers commonly display it using a monospace font.</p>

    <hr>

    <h3>7. Difference Between p, br, hr and pre</h3>

            <table border="1">
                <tr>
                    <th>Element</th>
                    <th>Purpose</th>
                </tr>
                <tr>
                    <td>&lt;p&gt;</td>
                    <td>Defines a paragraph.</td>
                </tr>
                <tr>
                    <td>&lt;br&gt;</td>
                    <td>Creates a line break.</td>
                </tr>
                <tr>
                    <td>&lt;hr&gt;</td>
                    <td>Creates a thematic break.</td>
                </tr>
                <tr>
                    <td>&lt;pre&gt;</td>
                    <td>Preserves spaces and line breaks.</td>
                </tr>
            </table>

    <hr>

    <h3>8. Best Practices</h3>

            <ul>
                <li>Use paragraphs to organize related text.</li>
                <li>Keep paragraphs clear and readable.</li>
                <li>Use br only when a line break is meaningful.</li>
                <li>Use CSS for spacing and alignment.</li>
                <li>Use pre when preserving whitespace is important.</li>
            </ul>

    <hr>

    <p>Create a webpage with two paragraphs, a line break, a horizontal rule and a preformatted text section.</p>

    <form action="../output.php" method="post" target="_blank">
        <textarea name="mcg" id="mcg" rows="10" cols="50">
            <!DOCTYPE html>
            <html>
                <head>
                    <title>HTML Paragraphs</title>
                </head>
                <body>

                    <h1>My Introduction</h1>

                    <p>My name is Alex.</p>

                    <p>
                        I am a student.<br>
                        I enjoy learning web development.
                    </p>

                    <hr>

                    <h2>My Details</h2>

                    <pre>
                        Name: Alex
                        Age:  20
                        City: Galle
                    </pre>

                </body>
            </html>
        </textarea>
        <br>
        <button type="submit" name="runHtml">Run</button>
    </form>

    <hr>

            
    <strong>Remember:</strong>
    Use p for paragraphs, br for line breaks, hr for thematic breaks and pre for preformatted text.
    <br><br><br>

    `;
}


function renderLinks(content){
    content.innerHTML = 
    `
    <h1>HTML Links</h1>

    <p>HTML links allow users to navigate from one webpage to another webpage or resource. Links are also known as hyperlinks.</p>

    <p>By clicking a link, users can open websites, visit another page, send an email or move to a particular section of the same webpage.</p>

    <hr>

    <h3>1. What Are HTML Links?</h3>

    <p>HTML links are created using the anchor element, represented by the &lt;a&gt; tag.</p>

    <p>The href attribute specifies the destination of the link.</p>

    <pre>
        &lt;a href="https://www.google.com"&gt;
            Visit Google
        &lt;/a&gt;
    </pre>

    <h4>Output:</h4>

    <a href="https://www.google.com" target="_blank">
        Visit Google
    </a>

    <p>When a user clicks the link, the browser navigates to the destination specified by href.</p>

    <hr>

    <h3>2. Understanding the Anchor Element</h3>

    <pre>
        &lt;a href="https://example.com"&gt;
            Visit Website
        &lt;/a&gt;
    </pre>

    <ul>
        <li>&lt;a&gt; - Opening anchor tag.</li>
        <li>href - Specifies the destination.</li>
        <li>Visit Website - Clickable link text.</li>
        <li>&lt;/a&gt; - Closing anchor tag.</li>
    </ul>

    <hr>

    <h3>3. Absolute URLs</h3>

    <p>An absolute URL contains the complete web address of a resource, including its protocol and domain.</p>

    <pre>
        &lt;a href="https://www.wikipedia.org"&gt;
            Visit Wikipedia
        &lt;/a&gt;
    </pre>

    <p>Absolute URLs are commonly used to link to external websites.</p>

    <hr>

    <h3>4. Relative URLs</h3>

    <p>A relative URL specifies a resource location relative to the current document or its base URL.</p>

    <p>It is commonly used to link between pages within the same website.</p>

    <pre>
        &lt;a href="about.html"&gt;
            About Us
        &lt;/a&gt;

        &lt;a href="pages/contact.html"&gt;
            Contact Us
        &lt;/a&gt;
    </pre>

    <p>The actual destination depends on the folder structure of the website.</p>

    <hr>

    <h3>5. Opening Links in a New Tab</h3>

    <p>The target attribute specifies where the linked document should open.</p>

    <pre>
        &lt;a href="https://www.google.com" target="_blank"&gt;
            Open Google
        &lt;/a&gt;
    </pre>

    <p>Common target values:</p>

            <table border="1>
                <tr>
                    <th>Value</th>
                    <th>Purpose</th>
                </tr>
                <tr>
                    <td>_self</td>
                    <td>Opens in the current browsing context. This is the default.</td>
                </tr>
                <tr>
                    <td>_blank</td>
                    <td>Opens in a new tab or window.</td>
                </tr>
                <tr>
                    <td>_parent</td>
                    <td>Opens in the parent browsing context.</td>
                </tr>
                <tr>
                    <td>_top</td>
                    <td>Opens in the top-level browsing context.</td>
                </tr>
            </table>

    <hr>

    <h3>6. Linking to an Email Address</h3>

    <p>The mailto scheme allows users to open their default email application with a recipient address.</p>

    <pre>
        &lt;a href="mailto:info@example.com"&gt;
            Send an Email
        &lt;/a&gt;
    </pre>

    <h4>Output:</h4>

    <a href="mailto:info@example.com">Send an Email</a>

    <hr>

    <h3>7. Linking to a Phone Number</h3>

    <p>The tel scheme creates a link that can be used to call a phone number on supported devices.</p>

    <pre>
        &lt;a href="tel:+94112345678"&gt;
            Call Us
        &lt;/a&gt;
    </pre>

    <hr>

    <h3>8. Linking to a Specific Section</h3>

    <p>You can create links that move users to a particular section of the same webpage using an element ID.</p>

    <pre>
        &lt;a href="#contact"&gt;
            Go to Contact Section
        &lt;/a&gt;

        &lt;h2 id="contact"&gt;Contact Us&lt;/h2&gt;
        &lt;p&gt;You can contact us here.&lt;/p&gt;
    </pre>

    <p>The href value starts with # followed by the ID of the destination element.</p>

    <hr>

    <h3>9. Using an Image as a Link</h3>

    <p>An image can be placed inside an anchor element to make the image clickable.</p>

    <pre>
        &lt;a href="https://www.example.com"&gt;
            &lt;img src="logo.png" alt="Website logo" width="150"&gt;
        &lt;/a&gt;
    </pre>

    <p>When a user clicks the image, the browser opens the linked destination.</p>

    <hr>

    <h3>10. Download Links</h3>

    <p>The download attribute suggests that the browser download the linked resource instead of navigating to it.</p>

    <pre>
        &lt;a href="files/notes.pdf" download&gt;
            Download Notes
        &lt;/a&gt;
    </pre>

    <p>The behavior can depend on browser security rules and the origin of the linked file.</p>

    <hr>

    <h3>11. Important Link Attributes</h3>

            <table border="1">
                <tr>
                    <th>Attribute</th>
                    <th>Purpose</th>
                </tr>
                <tr>
                    <td>href</td>
                    <td>Specifies the destination URL.</td>
                </tr>
                <tr>
                    <td>target</td>
                    <td>Specifies where the destination opens.</td>
                </tr>
                <tr>
                    <td>rel</td>
                    <td>Describes the relationship with the linked resource.</td>
                </tr>
                <tr>
                    <td>download</td>
                    <td>Suggests downloading the linked resource.</td>
                </tr>
                <tr>
                    <td>title</td>
                    <td>Provides additional advisory information.</td>
                </tr>
            </table>

    <hr>

    <h3>12. Common Mistakes</h3>

    <ul>
        <li>Forgetting to include the href attribute when a destination is required.</li>
        <li>Using an incorrect URL or file path.</li>
        <li>Forgetting to close the anchor element.</li>
        <li>Using unclear link text such as "Click here" everywhere.</li>
        <li>Using target="_blank" without considering security and user experience.</li>
    </ul>

    <hr>

    <h3>13. Best Practices</h3>

    <ul>
        <li>Use meaningful link text.</li>
        <li>Check that the destination URL works.</li>
        <li>Use relative URLs for pages within your own website when appropriate.</li>
        <li>Use absolute URLs for external websites.</li>
        <li>Use descriptive titles when they provide useful extra information.</li>
        <li>Make links easy to identify and use.</li>
    </ul>

    <hr>

    <p>Create a webpage containing an external link, an email link, a phone link and a link to a section within the same page.</p>

    <form action="../output.php" method="post" target="_blank">
        <textarea name="mcg" id="mcg" rows="10" cols="50">
            <!DOCTYPE html>
            <html>
                <head>
                    <title>HTML Links</title>
                </head>
                <body>

                    <h1>My Useful Links</h1>

                    <p>
                        <a href="https://www.google.com" target="_blank">
                            Visit Google
                        </a>
                    </p>

                    <p>
                        <a href="mailto:info@example.com">
                            Send an Email
                        </a>
                    </p>

                    <p>
                        <a href="tel:+94112345678">
                            Call Us
                        </a>
                    </p>

                    <a href="#contact">Go to Contact</a>

                    <h2 id="contact">Contact Section</h2>
                    <p>Welcome to our contact section.</p>

                </body>
            </html>
        </textarea>
        <br>
        <button type="submit" name="runHtml">Run</button>
    </form>
    <br><br><br>

    `;
}


function renderImages(content){
    content.innerHTML = 
    `
    <h1>HTML Images</h1>

    <p>HTML images allow us to display pictures, graphics, illustrations and other visual content on webpages. Images make websites more attractive and help users understand information visually.</p>

    <hr>

    <h3>1. What Are HTML Images?</h3>

    <p>Images are added using the &lt;img&gt; element. It is an empty element, meaning it does not require a closing tag.</p>

    <pre>
        &lt;img src="flower.jpg" alt="A beautiful flower"&gt;
    </pre>

    <ul>
        <li><strong>img:</strong> Defines an image.</li>
        <li><strong>src:</strong> Specifies the image location.</li>
        <li><strong>alt:</strong> Provides alternative text.</li>
    </ul>

    <hr>

    <h3>2. The src Attribute</h3>

    <p>The src attribute specifies the path or URL of the image that should be displayed.</p>

    <pre>
        &lt;img src="images/nature.jpg" alt="Green nature"&gt;
    </pre>

    <p>The image can be stored in the same folder, another folder or an external website.</p>

    <hr>

    <h3>3. The alt Attribute</h3>

    <p>The alt attribute provides alternative text describing an image. It is useful for screen reader users and when an image cannot be displayed.</p>

    <pre>
        &lt;img src="cat.jpg" alt="A cat sitting on a chair"&gt;
    </pre>

    <p>If an image is purely decorative and does not provide meaningful information, an empty alt attribute can be used: alt="".</p>

    <strong>Remember:</strong>
    Always provide appropriate alt text for meaningful images. Do not use filenames as descriptions.

    <hr>

    <h3>4. Setting Image Width and Height</h3>

    <p>The width and height attributes specify the dimensions of an image.</p>

    <pre>
        &lt;img src="flower.jpg" alt="Flower" width="300" height="200"&gt;
    </pre>

    <p>You can also use CSS to control image dimensions. Keeping the correct aspect ratio prevents images from looking stretched.</p>

    <hr>

    <h3>5. Common Image Formats</h3>

            <table border="1">
                <tr>
                    <th>Format</th>
                    <th>Common Use</th>
                </tr>
                <tr>
                    <td>JPEG / JPG</td>
                    <td>Photographs and complex images.</td>
                </tr>
                <tr>
                    <td>PNG</td>
                    <td>Images requiring transparency or lossless quality.</td>
                </tr>
                <tr>
                    <td>GIF</td>
                    <td>Simple animations.</td>
                </tr>
                <tr>
                    <td>SVG</td>
                    <td>Scalable logos and vector graphics.</td>
                </tr>
                <tr>
                    <td>WebP</td>
                    <td>Web images with efficient compression.</td>
                </tr>
                <tr>
                    <td>AVIF</td>
                    <td>Modern compressed images.</td>
                </tr>
            </table>

    <hr>

    <h3>6. Using an Image as a Link</h3>

    <p>Place an img element inside an anchor element to make the image clickable.</p>

    <pre>
        &lt;a href="https://www.example.com"&gt;
            &lt;img src="logo.png" alt="Website logo"&gt;
        &lt;/a&gt;
    </pre>

    <hr>

    <h3>7. Common Mistakes</h3>

        <ul>
            <li>Using an incorrect image file path.</li>
            <li>Forgetting the src attribute.</li>
            <li>Leaving out useful alternative text.</li>
            <li>Using very large images without optimization.</li>
            <li>Stretching images by setting unsuitable width and height values.</li>
        </ul>

    <hr>

    <h3>8. Best Practices</h3>

            <ul>
                <li>Use descriptive alt text.</li>
                <li>Choose suitable image formats.</li>
                <li>Compress images to improve loading speed.</li>
                <li>Use responsive CSS such as max-width: 100%.</li>
                <li>Organize images in a dedicated folder.</li>
            </ul>

    <hr>

    <p>Add an image to your webpage and experiment with different dimensions and alternative text.</p>

    <form action="../output.php" method="post" target="_blank">
        <textarea name="mcg" id="mcg" rows="10" cols="50">
            <!DOCTYPE html>
            <html>
                <head>
                    <title>HTML Images</title>
                </head>
                <body>

                    <h1>My Image Gallery</h1>

                    <img src="https://placehold.co/300x180" alt="Sample placeholder image" width="300" height="180">

                    <p>This is an example image.</p>

                    <img src="https://placehold.co/200x100" alt="Another sample image" style="max-width:100%;height:auto;">

                </body>
            </html>
        </textarea>
        <br>
        <button type="submit" name="runHtml">Run</button>
    </form>
    <br><br><br>

    `;

}


function renderLists(content){
    content.innerHTML = 
    `
    <h1>HTML Lists</h1>

    <p>HTML lists are used to group related information into an organized format. They make information easier to read and understand.</p>

    <p> HTML provides three main types of lists: ordered lists, unordered lists and description lists.</p>

    <hr>

    <h3>1. What Are HTML Lists?</h3>

    <p>A list contains multiple items grouped together. Each list item is represented using the &lt;li&gt; element in ordered and unordered lists.</p>

    <hr>

    <h3>2. Unordered Lists</h3>

    <p>An unordered list displays items using bullet points. It is useful when the order of items is not important.</p>

    <pre>
        &lt;ul&gt;
            &lt;li&gt;HTML&lt;/li&gt;
            &lt;li&gt;CSS&lt;/li&gt;
            &lt;li&gt;JavaScript&lt;/li&gt;
        &lt;/ul&gt;
    </pre>

    <h4>Output:</h4>

    <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
    </ul>

    <p>The ul element creates the list, while each li element represents an individual list item.</p>

    <hr>

    <h3>3. Ordered Lists</h3>

    <p>An ordered list displays items in a specific sequence. Browsers normally number the list items automatically.</p>

    <pre>
        &lt;ol&gt;
            &lt;li&gt;Open your editor&lt;/li&gt;
            &lt;li&gt;Write HTML code&lt;/li&gt;
            &lt;li&gt;Save the file&lt;/li&gt;
        &lt;/ol&gt;
    </pre>

    <h4>Output:</h4>

    <ol>
        <li>Open your editor</li>
        <li>Write HTML code</li>
        <li>Save the file</li>
    </ol>

    <hr>

    <h3>4. Ordered List Types</h3>

    <p>The type attribute changes the numbering style of an ordered list.</p>

            <table border="1>
                <tr>
                    <th>Value</th>
                    <th>Numbering Style</th>
                </tr>
                <tr>
                    <td>1</td>
                    <td>Numbers: 1, 2, 3</td>
                </tr>
                <tr>
                    <td>A</td>
                    <td>Uppercase letters: A, B, C</td>
                </tr>
                <tr>
                    <td>a</td>
                    <td>Lowercase letters: a, b, c</td>
                </tr>
                <tr>
                    <td>I</td>
                    <td>Uppercase Roman numerals: I, II, III</td>
                </tr>
                <tr>
                    <td>i</td>
                    <td>Lowercase Roman numerals: i, ii, iii</td>
                </tr>
            </table>

    <pre>
        &lt;ol type="A"&gt;
            &lt;li&gt;Apple&lt;/li&gt;
            &lt;li&gt;Banana&lt;/li&gt;
            &lt;li&gt;Orange&lt;/li&gt;
        &lt;/ol&gt;
    </pre>

    <h4>Output:</h4>

    <ol type="A">
        <li>Apple</li>
        <li>Banana</li>
        <li>Orange</li>
    </ol>

    <hr>

    <h3>5. Start and Reversed Attributes</h3>

    <p>The start attribute specifies the starting number of an ordered list.</p>

    <pre>
        &lt;ol start="5"&gt;
            &lt;li&gt;Five&lt;/li&gt;
            &lt;li&gt;Six&lt;/li&gt;
            &lt;li&gt;Seven&lt;/li&gt;
        &lt;/ol&gt;
    </pre>

    <p>The reversed attribute displays the list numbering in descending order.</p>

    <pre>
        &lt;ol reversed&gt;
            &lt;li&gt;Three&lt;/li&gt;
            &lt;li&gt;Two&lt;/li&gt;
            &lt;li&gt;One&lt;/li&gt;
        &lt;/ol&gt;
    </pre>

    <hr>

    <h3>6. Description Lists</h3>

    <p>A description list is used to display terms and their explanations.</p>

    <p>It uses three elements:</p>

    <ul>
        <li><strong>dl:</strong> Defines the description list.</li>
        <li><strong>dt:</strong> Defines a term.</li>
        <li><strong>dd:</strong> Describes the term.</li>
    </ul>

    <pre>
        &lt;dl&gt;
            &lt;dt&gt;HTML&lt;/dt&gt;
                &lt;dd&gt;Structures webpages.&lt;/dd&gt;

            &lt;dt&gt;CSS&lt;/dt&gt;
                &lt;dd&gt;Styles webpages.&lt;/dd&gt;
        &lt;/dl&gt;
    </pre>

    <h4>Output:</h4>

    <dl>
        <dt>HTML</dt>
        <dd>Structures webpages.</dd>
        <dt>CSS</dt>
        <dd>Styles webpages.</dd>
    </dl>

    <hr>

    <h3>7. Nested Lists</h3>

    <p>A nested list is a list placed inside another list item. It is useful for organizing main topics and their subtopics.</p>

    <pre>
        &lt;ul&gt;
            &lt;li&gt;Frontend
                &lt;ul&gt;
                    &lt;li&gt;HTML&lt;/li&gt;
                    &lt;li&gt;CSS&lt;/li&gt;
                &lt;/ul&gt;
            &lt;/li&gt;

            &lt;li&gt;Backend
                &lt;ul&gt;
                    &lt;li&gt;PHP&lt;/li&gt;
                    &lt;li&gt;Java&lt;/li&gt;
                &lt;/ul&gt;
            &lt;/li&gt;
        &lt;/ul&gt;
    </pre>

    <h4>Output:</h4>

    <ul>
        <li>Frontend
            <ul>
                <li>HTML</li>
                <li>CSS</li>
            </ul>
        </li>
        <li>Backend
            <ul>
                <li>PHP</li>
                <li>Java</li>
            </ul>
        </li>
    </ul>

    <hr>

    <h2>9. Difference Between List Types</h2>

    <table border="1">
        <tr>
            <th>List</th>
            <th>Element</th>
            <th>Purpose</th>
        </tr>
        <tr>
            <td>Unordered</td>
            <td>ul</td>
            <td>Items without a required sequence.</td>
        </tr>
        <tr>
            <td>Ordered</td>
            <td>ol</td>
            <td>Items in a meaningful sequence.</td>
        </tr>
        <tr>
            <td>Description</td>
            <td>dl</td>
            <td>Terms and their descriptions.</td>
        </tr>
    </table>

    <hr>

    <h3>10. Common Mistakes</h3>

    <ul>
        <li>Using ul when a numbered sequence is required.</li>
        <li>Forgetting to place list items inside the correct list element.</li>
        <li>Using dt and dd outside a description list.</li>
        <li>Incorrectly nesting list elements.</li>
        <li>Using headings instead of list elements to organize list items.</li>
    </ul>

    <hr>

    <p>Create an unordered list of your favorite subjects, an ordered list of daily activities and a description list of web technologies.</p>

    <form action="../output.php" method="post" target="_blank">
        <textarea name="mcg" id="mcg" rows="10" cols="50">
            <!DOCTYPE html>
            <html>
                <head>
                    <title>HTML Lists</title>
                </head>
                <body>

                    <h1>My Favorite Subjects</h1>

                    <ul>
                        <li>Programming</li>
                        <li>Mathematics</li>
                        <li>Networking</li>
                    </ul>

                    <h2>My Daily Activities</h2>

                    <ol>
                        <li>Wake up</li>
                        <li>Attend lectures</li>
                        <li>Study HTML</li>
                    </ol>

                    <h2>Web Technologies</h2>

                    <dl>
                        <dt>HTML</dt>
                        <dd>Structures webpages.</dd>

                        <dt>CSS</dt>
                        <dd>Styles webpages.</dd>
                    </dl>

                </body>
            </html>
        </textarea>
        <br>
        <button type="submit" name="runHtml">Run</button>
    </form>

    <hr>

    <strong>Remember:</strong>
    Use ul for unordered lists, ol for ordered lists, and dl for description lists.
    <br><br><br>

    `;

}


function renderTables(content){
    content.innerHTML = 
    `
    <h1>HTML Tables</h1>

    <p>HTML tables are used to organize information into rows and columns. They are useful for displaying structured data such as student marks, schedules, prices and reports.</p>

    <hr>

    <h3>1. What Are HTML Tables?</h3>

    <p>An HTML table is created using the table element. It contains rows, and each row contains cells.</p>

    <p>Main table elements:</p>

        <ul>
            <li><strong>table:</strong> Creates a table.</li>
            <li><strong>tr:</strong> Creates a table row.</li>
            <li><strong>th:</strong> Defines a header cell.</li>
            <li><strong>td:</strong> Defines a normal data cell.</li>
        </ul>

    <hr>

    <h3>2. Creating a Simple Table</h3>

    <pre>
        &lt;table&gt;
            &lt;tr&gt;
                &lt;th&gt;Name&lt;/th&gt;
                &lt;th&gt;Age&lt;/th&gt;
            &lt;/tr&gt;
            &lt;tr&gt;
                &lt;td&gt;John&lt;/td&gt;
                &lt;td&gt;20&lt;/td&gt;
            &lt;/tr&gt;
            &lt;tr&gt;
                &lt;td&gt;Mary&lt;/td&gt;
                &lt;td&gt;21&lt;/td&gt;
            &lt;/tr&gt;
        &lt;/table&gt;
    </pre>

    <h4>Output:</h4>

    <table>
        <tr><th>Name</th><th>Age</th></tr>
        <tr><td>John</td><td>20</td></tr>
        <tr><td>Mary</td><td>21</td></tr>
    </table>

    <hr>

    <h3>3. Table Headings and Data Cells</h3>

    <p>The th element defines a header cell, while the td element defines a normal data cell.</p>

            <table border="1">
                <tr>
                    <th>Element</th>
                    <th>Purpose</th>
                </tr>
                <tr>
                    <td>th</td>
                    <td>Identifies a heading cell.</td>
                </tr>
                <tr>
                    <td>td</td>
                    <td>Stores normal table data.</td>
                </tr>
            </table>

    <hr>

    <h3>4. Table Caption</h3>

    <p>The caption element provides a title or description for the table.</p>

    <pre>
        &lt;table&gt;
            &lt;caption&gt;Student Details&lt;/caption&gt;
            &lt;tr&gt;
                &lt;th&gt;Name&lt;/th&gt;
                &lt;th&gt;Course&lt;/th&gt;
            &lt;/tr&gt;
            &lt;tr&gt;
                &lt;td&gt;Alex&lt;/td&gt;
                &lt;td&gt;Computer Science&lt;/td&gt;
            &lt;/tr&gt;
        &lt;/table&gt;
    </pre>

    <hr>

    <h3>5. Colspan Attribute</h3>

    <p>The colspan attribute allows one cell to span across multiple columns.</p>

    <pre>
        &lt;table border="1"&gt;
            &lt;tr&gt;
                &lt;th colspan="2"&gt;Student Information&lt;/th&gt;
            &lt;/tr&gt;
            &lt;tr&gt;
                &lt;td&gt;Name&lt;/td&gt;
                &lt;td&gt;Alex&lt;/td&gt;
            &lt;/tr&gt;
        &lt;/table&gt;
    </pre>

    <h4>Output:</h4>

    <table border="1">
        <tr><th colspan="2">Student Information</th></tr>
        <tr><td>Name</td><td>Alex</td></tr>
    </table>

    <hr>

    <h3>6. Rowspan Attribute</h3>

    <p>The rowspan attribute allows a cell to span across multiple rows.</p>

    <pre>
        &lt;table border="1"&gt;
            &lt;tr&gt;
                &lt;td rowspan="2"&gt;Computer Science&lt;/td&gt;
                &lt;td&gt;Programming&lt;/td&gt;
            &lt;/tr&gt;
            &lt;tr&gt;
                &lt;td&gt;Networking&lt;/td&gt;
            &lt;/tr&gt;
        &lt;/table&gt;
    </pre>

    <h4>Output:</h4>

    <table border="1">
        <tr><td rowspan="2">Computer Science</td><td>Programming</td></tr>
        <tr><td>Networking</td></tr>
    </table>

    <hr>

    <h3>7. Common Mistakes</h3>

    <ul>
        <li>Using td instead of th for table headers.</li>
        <li>Creating rows with different numbers of cells unintentionally.</li>
        <li>Using tables to design the entire webpage layout.</li>
        <li>Forgetting to check colspan and rowspan values.</li>
        <li>Creating tables without meaningful headings.</li>
    </ul>

    <strong>Important:</strong>
    HTML tables should be used for tabular data, not for general webpage layout. Use CSS layout techniques such as Flexbox and Grid for page design.

    <hr>

    <p>Create a student marks table containing three students and their subject marks.</p>

    <form action="../output.php" method="post" target="_blank">
        <textarea name="mcg" id="mcg" rows="10" cols="50">
            <!DOCTYPE html>
            <html>
                <head>
                    <title>Student Marks Table</title>
                </head>
                <body>

                    <h1>Student Marks</h1>

                    <table border="1">
                        <caption>Examination Results</caption>

                        <tr>
                            <th>Name</th>
                            <th>Subject</th>
                            <th>Marks</th>
                        </tr>

                        <tr>
                            <td>Alex</td>
                            <td>HTML</td>
                            <td>85</td>
                        </tr>

                        <tr>
                            <td>Mary</td>
                            <td>CSS</td>
                            <td>90</td>
                        </tr>

                        <tr>
                            <td>John</td>
                            <td>JavaScript</td>
                            <td>78</td>
                        </tr>
                    </table>

                </body>
            </html>
        </textarea>
        <br>
        <button type="submit" name="runHtml">Run</button>
    </form>

    <hr>

    <strong>Remember:</strong>
    Use table to create a table, tr for rows, th for headings and td for data cells.
    <br><br><br>

    `;

}


function renderForms(content){
    content.innerHTML = 
    `
    <h1>HTML Forms</h1>

    <p>HTML forms are used to collect information from users. They allow users to enter details, select options, upload files and submit information to a server.</p>

    <hr>

    <h3>1. What Are HTML Forms?</h3>

    <p>An HTML form is created using the &lt;form&gt; element. It acts as a container for different input controls.</p>

    <pre>
        &lt;form&gt;
            &lt;label&gt;Name:&lt;/label&gt;
            &lt;input type="text"&gt;

            &lt;button type="submit"&gt;Submit&lt;/button&gt;
        &lt;/form&gt;
    </pre>

    <hr>

    <h3>2. The Form Element</h3>

    <p>The form element groups input elements and defines how submitted information is processed.</p>

    <p>Two important form attributes are:</p>

    <ul>
        <li><strong>action:</strong> Specifies where form data is sent.</li>
        <li><strong>method:</strong> Specifies how form data is sent.</li>
    </ul>

    <pre>
        &lt;form action="process.php" method="post"&gt;
            ...
        &lt;/form&gt;
    </pre>

    <hr>

    <h3>3. Text Input</h3>

    <p>A text input allows users to enter a single line of text, such as a name or city.</p>

    <pre>
        &lt;label for="name"&gt;Name:&lt;/label&gt;
        &lt;input type="text" id="name" name="username"&gt;
    </pre>

    <h4>Output:</h4>

    <label>Name:</label>
    <input type="text" placeholder="Enter your name"/>

    <hr>

    <h3>4. Password Input</h3>

    <p>Password inputs are used to enter passwords. The browser normally masks the characters on screen.</p>

    <pre>
        &lt;label for="password"&gt;Password:&lt;/label&gt;
        &lt;input type="password" id="password" name="password"&gt;
    </pre>

    <hr>

    <h3>5. Radio Buttons</h3>

    <p>Radio buttons allow users to select one option from a group. Options in the same group should share the same name attribute.</p>

    <pre>
        &lt;input type="radio" name="gender" value="male"&gt;
            Male

        &lt;input type="radio" name="gender" value="female"&gt;
            Female
    </pre>

    <h4>Output:</h4>

    <label><input type="radio" name="demoGender"/> Male</label>
    <label><input type="radio" name="demoGender"/> Female</label>

    <hr>

    <h3>6. Checkboxes</h3>

    <p>Checkboxes allow users to select one or more options independently.</p>

    <pre>
        &lt;input type="checkbox" name="skill" value="html"&gt;
            HTML

        &lt;input type="checkbox" name="skill" value="css"&gt;
            CSS
    </pre>

    <h4>Output:</h4>

    <label><input type="checkbox"/> HTML</label>
    <label><input type="checkbox"/> CSS</label>
    <label><input type="checkbox"/> JavaScript</label>

    <hr>

    <h3>7. Dropdown Lists</h3>

    <p>The select element creates a dropdown list. Each available option is defined using the option element.</p>

    <pre>
        &lt;select name="city"&gt;
            &lt;option value="galle"&gt;Galle&lt;/option&gt;
            &lt;option value="colombo"&gt;Colombo&lt;/option&gt;
            &lt;option value="kandy"&gt;Kandy&lt;/option&gt;
        &lt;/select&gt;
    </pre>

    <h4>Output:</h4>

    <select>
        <option>Galle</option>
        <option>Colombo</option>
        <option>Kandy</option>
    </select>

    <hr>

    <h3>8. Textarea</h3>

    <p>A textarea allows users to enter multiple lines of text. It is commonly used for messages and comments.</p>

    <pre>
        &lt;textarea name="message"
          rows="4"
          cols="30"&gt;
        &lt;/textarea&gt;
    </pre>

    <hr>

    <h3>9. Form Buttons</h3>

    <p>HTML forms commonly use three button types:</p>

            <table border="1">
                <tr>
                    <th>Button Type</th>
                    <th>Purpose</th>
                </tr>
                <tr>
                    <td>submit</td>
                    <td>Submits the form.</td>
                </tr>
                <tr>
                    <td>reset</td>
                    <td>Resets form controls to their initial values.</td>
                </tr>
                <tr>
                    <td>button</td>
                    <td>Creates a general button without automatic form submission.</td>
                </tr>
            </table>

    <pre>
        &lt;button type="submit"&gt;Submit&lt;/button&gt;
        &lt;button type="reset"&gt;Reset&lt;/button&gt;
        &lt;button type="button"&gt;Click Me&lt;/button&gt;
    </pre>
    
    <hr>

    <h3>10. GET and POST Methods</h3>

    <p>The method attribute controls how form information is sent to the server.</p>

    <h3>GET Method</h3>

    <p>GET sends form data as part of the URL query string. It is useful for searches and requests that retrieve data.</p>

    <pre>
        &lt;form action="search.php" method="get"&gt;
            &lt;input type="text" name="query"&gt;
            &lt;button type="submit"&gt;Search&lt;/button&gt;
        &lt;/form&gt;
    </pre>

    <h3>POST Method</h3>

    <p>POST sends form data in the request body. It is commonly used when submitting or changing information on a server.</p>

    <pre>
        &lt;form action="register.php" method="post"&gt;
            &lt;input type="text" name="username"&gt;
            &lt;button type="submit"&gt;Register&lt;/button&gt;
        &lt;/form&gt;
    </pre>

            <table border="1">
                <tr>
                    <th>GET</th>
                    <th>POST</th>
                </tr>
                <tr>
                    <td>Data is included in the URL.</td>
                    <td>Data is sent in the request body.</td>
                </tr>
                <tr>
                    <td>Useful for retrieving or searching data.</td>
                    <td>Commonly used to submit or change data.</td>
                </tr>
                <tr>
                    <td>Not suitable for sensitive information.</td>
                    <td>Does not automatically encrypt data.</td>
                </tr>
            </table>
            <br><br>

    <strong>Security reminder:</strong>
    POST does not encrypt information. Use HTTPS and appropriate server-side validation to protect submitted data.

    <hr>

    <h3>11. Labels and Form Accessibility</h3>

    <p>Labels describe the purpose of form controls. The for attribute of a label should match the id of its related input.</p>

    <pre>
        &lt;label for="email"&gt;Email Address:&lt;/label&gt;
        &lt;input type="email"
            id="email"
            name="email"&gt;
    </pre>

    <hr>

    <h3>12. Common Mistakes</h3>

    <ul>
        <li>Forgetting the name attribute on controls that must submit data.</li>
        <li>Using different names for radio buttons in the same group.</li>
        <li>Forgetting to connect labels to their inputs.</li>
        <li>Using the wrong form method.</li>
        <li>Assuming browser validation replaces server-side validation.</li>
    </ul>

    <hr>

    <h3>13. Best Practices</h3>

            <ul>
                <li>Use labels for all form controls.</li>
                <li>Choose suitable input types.</li>
                <li>Use required when a field must be completed.</li>
                <li>Use meaningful name attributes.</li>
                <li>Validate submitted information on the server.</li>
                <li>Provide clear instructions and error messages.</li>
            </ul>

    <hr>

    <p>Create a student registration form containing name, email, password, gender, course and a message.</p>

    <form action="../output.php" method="post" target="_blank">
        <textarea name="mcg" id="mcg" rows="10" cols="50">
            <!DOCTYPE html>
            <html>
                <head>
                    <title>Student Registration</title>
                </head>
                <body>

                    <h1>Student Registration Form</h1>

                    <form action="#" method="post">

                        <label for="name">Full Name:</label>
                        <input type="text" id="name" name="name" required>

                        <br><br>

                        <label for="email">Email:</label>
                        <input type="email" id="email" name="email" required>

                        <br><br>

                        <label for="password">Password:</label>
                        <input type="password" id="password" name="password">

                        <br><br>

                        <p>Gender:</p>
                        <input type="radio" name="gender" value="male"> Male
                        <input type="radio" name="gender" value="female"> Female

                        <br><br>

                        <label for="course">Course:</label>
                        <select id="course" name="course">
                            <option>Computer Science</option>
                            <option>Information Technology</option>
                        </select>

                        <br><br>

                        <label for="message">About Me:</label>
                        <textarea id="message" name="message"></textarea>

                        <br><br>

                        <button type="submit">Register</button>
                        <button type="reset">Clear</button>

                    </form>

                </body>
            </html>
        </textarea>
        <br>
        <button type="submit" name="runHtml">Run</button>
    </form>

    <hr>

    <strong>Remember:</strong>
    HTML forms collect user information. The form element groups controls, and the action and method attributes determine how the data is submitted.
    <br><br><br>

    `;

}


function renderFormAttributes(content) {
    content.innerHTML =
    `
        <h1>HTML Form Attributes</h1>

        <p>HTML form attributes control how form data is submitted to a server.</p>

        <p>They help specify where the data should go and how it should be sent.</p>

        <hr>

        <h3>Example</h3>

        <pre>
            &lt;form action="submit.php" method="post"&gt;
                &lt;input type="text" name="username"&gt;
                &lt;input type="email" name="email"&gt;
                &lt;button type="submit"&gt;Submit&lt;/button&gt;
            &lt;/form&gt;
        </pre>

        <hr>

        <h3>Common Form Attributes</h3>

        <table border="1">
            <tr>
                <th>Attribute</th>
                <th>Description</th>
            </tr>
            <tr>
                <td>action</td>
                <td>Specifies where form data is sent.</td>
            </tr>
            <tr>
                <td>method</td>
                <td>Specifies the HTTP method.</td>
            </tr>
            <tr>
                <td>target</td>
                <td>Specifies where the response is displayed.</td>
            </tr>
            <tr>
                <td>autocomplete</td>
                <td>Controls automatic form completion.</td>
            </tr>
            <tr>
                <td>enctype</td>
                <td>Specifies how form data is encoded.</td>
            </tr>
            <tr>
                <td>novalidate</td>
                <td>Disables built-in form validation.</td>
            </tr>
        </table>

        <hr>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="mcg" id="mcg" rows="10" cols="50">
                <form action="#" method="get">
                    <label>Enter your name:</label>
                    <input type="text" name="username">
                    <button type="submit">Submit</button>
                </form>
            </textarea>
            <br>
            <button type="submit" name="runHtml">Run</button>
        </form>

        <hr>

        <h3>Important Points</h3>

        <ul>
            <li>The action attribute defines the submission destination.</li>
            <li>The method attribute commonly uses GET or POST.</li>
            <li>GET sends form data in the URL.</li>
            <li>POST sends form data in the request body.</li>
            <li>Use POST for sensitive or larger submissions, together with appropriate server-side security.</li>
        </ul>
        <br><br><br>

    `;
}


function renderInputTypes(content) {
    content.innerHTML =
    `
        <h1>HTML Input Types</h1>

        <p>The HTML input element is used to create input fields inside forms.</p>

        <p>The type attribute specifies what kind of input field should be displayed.</p>

        <hr>
        
        <h3>Example</h3>

        <pre>
            &lt;form&gt;
                &lt;label&gt;Name:&lt;/label&gt;
                &lt;input type="text"&gt;

                &lt;label&gt;Email:&lt;/label&gt;
                &lt;input type="email"&gt;

                &lt;label&gt;Password:&lt;/label&gt;
                &lt;input type="password"&gt;
            &lt;/form&gt;
        </pre>

        <hr>

        <h3>Common Input Types</h3>

        <table border="1">
            <tr>
                <th>Input Type</th>
                <th>Purpose</th>
            </tr>
            <tr>
                <td>text</td>
                <td>Single-line text</td>
            </tr>
            <tr>
                <td>password</td>
                <td>Password input</td>
            </tr>
            <tr>
                <td>email</td>
                <td>Email address</td>    
            </tr>
            <tr>
                <td>number</td>
                <td>Numeric value</td>
            </tr>
            <tr>
                <td>date</td>
                <td>Date selection</td>
            </tr>
            <tr>
                <td>radio</td>
                <td>Select one option</td>
            </tr>
            <tr>
                <td>checkbox</td>
                <td>Select multiple options</td>
            </tr>
            <tr>
                <td>files</td>
                <td>Upload a file</td>
            </tr>
            <tr>
                <td>range</td>
                <td>Select a value from a range</td>
            </tr>
            <tr>
                <td>submit</td>
                <td>Submit the form</td>
            </tr>
            <tr>
                <td>reset</td>
                <td>Reset form values</td>
            </tr>
        </table>

        <hr>

        <form action="../output.php" method="post" target="_blank">
            <textarea name="mcg" id="mcg" rows="10" cols="50">
                <form>
                    <label>Name:</label>
                    <input type="text">

                    <br><br>

                    <label>Email:</label>
                    <input type="email">

                    <br><br>

                    <label>Password:</label>
                    <input type="password">

                    <br><br>

                    <label>Date:</label>
                    <input type="date">

                    <br><br>

                    <label>Age:</label>
                    <input type="number">

                    <br><br>

                    <input type="submit" value="Submit">
                </form>
            </textarea>
            <br>
            <button type="submit" name="runHtml">Run</button>
        </form>

        <hr>

        <h3>Important Points</h3>

        <ul>
            <li>Input types control the appearance and behavior of input fields.</li>
            <li>Different input types are suitable for different data.</li>
            <li>The input element is commonly used inside forms.</li>
        </ul>
        <br><br><br>

    `;
}


function renderInputAttributes(content) {
    content.innerHTML =
    `
        <h1>HTML Input Attributes</h1>

        <p>HTML input attributes provide additional information and control the behavior of input elements.</p>

        <hr>
        
        <h3>Example</h3>

        <pre>
            &lt;form&gt;
                &lt;input type="text" placeholder="Enter your name" required&gt;

                &lt;button type="submit"&gt;Submit&lt;/button&gt;
            &lt;/form&gt;
        </pre>

        <hr>

        <h3>Common Input Attributes</h3>

        <table border="1">
            <tr>
                <th>Attribute</th>
                <th>Description</th>
            </tr>
            <tr>
                <td>value</td>
                <td>Specifies the initial value.</td>
            </tr>
            <tr>
                <td>placeholder</td>
                <td>Displays a hint inside the input.</td>
            </tr>
            <tr>
                <td>required</td>
                <td>Makes the field compulsory.</td>
            </tr>
            <tr>
                <td>readonly</td>
                <td>Makes the field read-only.</td>
            </tr>
            <tr>
                <td>disabled</td>
                <td>Disables the input field.</td>
            </tr>
            <tr>
                <td>maxlength</td>
                <td>Sets the maximum text length.</td>
            </tr>
            <tr>
                <td>min / max</td>
                <td>Sets minimum and maximum values for number inputs.</td>
            </tr>
            <tr>
                <td>checked</td>
                <td>Selects a checkbox or radio button by default.</td>
            </tr>
            <tr>
                <td>multiple</td>
                <td>Allows multiple values where supported.</td>
            </tr>
        </table>

        <hr>

        <form action="../output.php" method="post" target="_blank">
            <textarea name="mcg" id="mcg" rows="10" cols="50">
                <form>
                    <label>Username:</label>
                    <input type="text" placeholder="Enter your username" required>

                    <br><br>

                    <button type="submit">Submit</button>
                </form>
            </textarea>
            <br>
            <button type="submit" name="runHtml">Run</button>
        </form>

        <hr>

        <h3>Important Points</h3>

        <ul>
            <li>Attributes provide extra control over input elements.</li>
            <li>Required prevents submission when a required field is empty.</li>
            <li>Min and max control numeric or date ranges where supported.</li>
            <li>Readonly and disabled have different behaviors.</li>
        </ul>
        <br><br><br>

    `;
}


function renderInputFormAttributes(content) {
    content.innerHTML =
    `
        <h1>HTML Input Form Attributes</h1>

        <p>Input form attributes allow input elements to control form submission behavior.</p>

        <p>They can also connect input elements to forms even when the inputs are outside the form element.</p>

        <hr>
        
        <h3>Example</h3>

        <pre>
            &lt;form id="studentForm" action="submit.php" method="post"&gt;
                &lt;input type="text" name="studentName"&gt;
            &lt;/form&gt;

            &lt;input type="submit" form="studentForm" value="Submit"&gt;
        </pre>

        <hr>

        <h3>Common Input Form Attributes</h3>

        <table border="1">
            <tr>
                <th>Attribute</th>
                <th>Description</th>
            </tr>
            <tr>
                <td>form</td>
                <td>Connects an input to a form.</td>
            </tr>
            <tr>
                <td>formaction</td>
                <td>Overrides the form action.</td>
            </tr>
            <tr>
                <td>formenctype</td>
                <td>Overrides the form encoding type.</td>
            </tr>
            <tr>
                <td>formmethod</td>
                <td>Overrides the form method.</td>
            </tr>
            <tr>
                <td>formtarget</td>
                <td>Overrides the form target.</td>
            </tr>
            <tr>
                <td>formnovalidate</td>
                <td>Disables validation for that submission.</td>
            </tr>
        </table>

        <hr>

        <form action="../output.php" method="post" target="_blank">
            <textarea name="mcg" id="mcg" rows="10" cols="50">
                <form id="studentForm" action="#">
                    <label>Student Name:</label>
                    <input type="text" name="studentName">
                </form>

                <input type="submit" form="studentForm" value="Submit">
            </textarea>
            <br>
            <button type="submit" name="runHtml">Run</button>
        </form>

        <hr>

        <h3>Important Points</h3>

        <ul>
            <li>The form attribute connects an input to a form using its ID.</li>
            <li>Form submission attributes can override the parent form settings.</li>
            <li>These attributes are useful when organizing complex forms.</li>
        </ul>
        <br><br><br>

    `;
}


function renderAttributes(content){
    content.innerHTML = 
    `
    <h1>HTML Attributes</h1>

    <p>HTML attributes provide additional information about HTML elements. They can control an element's behavior, identify it, define its destination or provide extra details.</p>

    <hr>

    <h3>1. What Are HTML Attributes?</h3>

    <p>Attributes are written inside the opening tag of an HTML element. They usually consist of a name and a value.</p>

    <pre>
        &lt;a href="https://www.google.com"&gt;
            Visit Google
        &lt;/a&gt;
    </pre>

    <p>In this example, href is the attribute name, and the website address is its value.</p>

    <hr>

    <h3>2. Basic Attribute Syntax</h3>

    <pre>
        &lt;element attribute="value"&gt;
            Content
        &lt;/element&gt;
    </pre>

    <p>Important points:</p>

            <ul>
                <li>Attributes are normally written in the opening tag.</li>
                <li>Most attributes use a name and a value.</li>
                <li>Attribute values should normally be enclosed in quotes.</li>
                <li>An element can contain multiple attributes.</li>
            </ul>

    <hr>

    <h3>3. The href Attribute</h3>

    <p>The href attribute specifies the destination of a hyperlink.</p>

    <pre>
        &lt;a href="https://www.wikipedia.org"&gt;
            Visit Wikipedia
        &lt;/a&gt;
    </pre>

    <hr>

    <h3>4. The src Attribute</h3>

    <p>The src attribute specifies the location of an external resource, such as an image.</p>

    <pre>
        &lt;img src="photo.jpg" alt="A photo"&gt;
    </pre>

    <hr>

    <h3>5. The alt Attribute</h3>

    <p>The alt attribute provides alternative text for an image. It helps users understand image content when the image cannot be displayed and supports screen reader accessibility.</p>

    <pre>
        &lt;img src="dog.jpg" alt="A brown dog"&gt;
    </pre>

    <hr>

    <h3>6. The width and height Attributes</h3>

    <p>These attributes specify the dimensions of an image.</p>

    <pre>
        &lt;img src="photo.jpg"
            alt="A photo"
            width="300"
            height="200"&gt;
        </pre>

            <hr>

    <h3>7. The title Attribute</h3>

    <p>The title attribute provides advisory information about an element. Browsers commonly display it as a tooltip when users hover over the element.</p>

    <pre>
        &lt;p title="This is additional information"&gt;
            Hover over this text.
        &lt;/p&gt;
    </pre>

    <hr>

    <h3>8. The style Attribute</h3>

    <p>The style attribute applies inline CSS directly to an HTML element.</p>

    <pre>
        &lt;p style="color:blue; font-size:20px;"&gt;
            Styled paragraph
        &lt;/p&gt;
    </pre>

    <hr>

    <h3>9. Common Mistakes</h3>

            <ul>
                <li>Writing attributes outside the opening tag.</li>
                <li>Using incorrect attribute names.</li>
                <li>Forgetting required attribute values.</li>
                <li>Using the same id on multiple elements.</li>
                <li>Using an incorrect image or link path.</li>
                <li>Assuming every attribute works with every element.</li>
            </ul>

    <hr>

    <p>Create a webpage using href, src, alt, title, id, class and style attributes.</p>

    <form action="../output.php" method="post" target="_blank">
        <textarea name="mcg" id="mcg" rows="10" cols="50">
            <!DOCTYPE html>
            <html lang="en">
                <head>
                    <title>HTML Attributes</title>
                </head>
                <body>

                    <h1 id="main-title" style="color:blue;">
                        Learning HTML Attributes
                    </h1>

                    <p class="info" title="Additional information">
                        Attributes provide extra information.
                    </p>

                    <img src="https://placehold.co/200x120"
                        alt="Sample image"
                        width="200"
                        height="120">

                    <br><br>

                    <a href="https://www.google.com"
                        target="_blank"
                        rel="noopener">
                            Visit Google
                    </a>

                </body>
            </html>
        </textarea>
        <br>
        <button type="submit" name="runHtml">Run</button>
    </form>

    <hr>

    <strong>Remember:</strong>
    Attributes provide additional information or functionality to HTML elements. They are written inside the opening tag.
    <br><br><br>

    `;

}


function renderSemantic(content){
    content.innerHTML = 
    `
    <h1>HTML Semantic Elements</h1>

    <p>Semantic HTML elements clearly describe the meaning and purpose of the content they contain. They help browsers, developers, search engines and assistive technologies understand webpage structure.</p>

    <hr>

    <h3>1. What Are Semantic Elements?</h3>

    <p>Semantic elements are HTML elements that describe the role of their content.</p>

    <p>For example, the header element represents introductory content, while the footer element represents footer information.</p>

    <hr>

    <h3>2. What Are Non-Semantic Elements?</h3>

    <p>Non-semantic elements do not describe the specific meaning of their content.</p>

    <p>Common examples are:</p>

    <ul>
        <li><strong>div:</strong> A general block-level container.</li>
        <li><strong>span:</strong> A general inline container.</li>
    </ul>

    <pre>
        &lt;div&gt;
            &lt;h2&gt;About Us&lt;/h2&gt;
            &lt;p&gt;Welcome to our website.&lt;/p&gt;
        &lt;/div&gt;
    </pre>

    <p>The div groups content but does not describe the specific meaning of that section.</p>

    <hr>

    <h3>3. Header Element</h3>

    <p>The header element represents introductory content for a page or a section. It may contain a logo, heading or navigation-related content.</p>

    <pre>
        &lt;header&gt;
            &lt;h1&gt;My Website&lt;/h1&gt;
            &lt;p&gt;Welcome to my website.&lt;/p&gt;
        &lt;/header&gt;
    </pre>

    <hr>

    <h3>4. Navigation Element</h3>

    <p>The nav element represents a section containing major navigation links.</p>

    <pre>
        &lt;nav&gt;
            &lt;a href="index.html"&gt;Home&lt;/a&gt;
            &lt;a href="about.html"&gt;About&lt;/a&gt;
            &lt;a href="contact.html"&gt;Contact&lt;/a&gt;
        &lt;/nav&gt;
    </pre>

    <hr>

    <h3>5. Main Element</h3>

    <p>The main element represents the main content of the document. A page should normally have one main element.</p>

    <pre>
        &lt;main&gt;
            &lt;h2&gt;Main Content&lt;/h2&gt;
            &lt;p&gt;This is the main page content.&lt;/p&gt;
        &lt;/main&gt;
    </pre>

    <hr>

    <h3>6. Section Element</h3>

    <p>The section element groups related content into a thematic section. It usually has a heading.</p>

    <pre>
        &lt;section&gt;
            &lt;h2&gt;About HTML&lt;/h2&gt;
            &lt;p&gt;HTML structures webpages.&lt;/p&gt;
        &lt;/section&gt;
    </pre>

    <hr>

    <h3>7. Article Element</h3>

    <p>The article element represents independent, self-contained content that could be distributed or reused separately.</p>

    <pre>
        &lt;article&gt;
            &lt;h2&gt;Latest Technology News&lt;/h2&gt;
            &lt;p&gt;Technology is changing rapidly.&lt;/p&gt;
        &lt;/article&gt;
    </pre>

    <hr>

    <h3>8. Aside Element</h3>

    <p>The aside element represents content that is indirectly related to the main content, such as a sidebar or related information.</p>

    <pre>
        &lt;aside&gt;
            &lt;h3&gt;Related Articles&lt;/h3&gt;
            &lt;p&gt;Read more about web development.&lt;/p&gt;
        &lt;/aside&gt;
    </pre>

    <hr>

    <h3>9. Footer Element</h3>

    <p>The footer element represents footer information for a page or a section. It may contain copyright details, contact information or related links.</p>

    <pre>
        &lt;footer&gt;
            &lt;p&gt;Copyright 2026 My Website.&lt;/p&gt;
        &lt;/footer&gt;
    </pre>

    <hr>

    <h3>10. Figure and Figcaption</h3>

    <p>The figure element groups self-contained content, such as an image, diagram or illustration. The figcaption element provides a caption for it.</p>

    <pre>
        &lt;figure&gt;
            &lt;img src="nature.jpg" alt="Green forest"&gt;
            &lt;figcaption&gt;
                A beautiful green forest.
            &lt;/figcaption&gt;
        &lt;/figure&gt;
    </pre>

    <hr>

    <h3>11. Details and Summary Elements</h3>

    <p>The details element creates a disclosure section that users can open or close. The summary element provides its visible heading.</p>

    <pre>
        &lt;details&gt;
            &lt;summary&gt;What is HTML?&lt;/summary&gt;
            &lt;p&gt;HTML structures webpages.&lt;/p&gt;
        &lt;/details&gt;
    </pre>

    <h4>Output:</h4>

    <details>
        <summary>What is HTML?</summary>
        <p>HTML structures webpages.</p>
    </details>

    <hr>

    <h3>7. Complete Semantic HTML Layout</h3>

    <p>The following example demonstrates how different semantic elements can work together to organize a webpage.</p>

    <pre>
        &lt;header&gt;
            &lt;h1&gt;My Website&lt;/h1&gt;
        &lt;/header&gt;

        &lt;nav&gt;
            &lt;a href="#home"&gt;Home&lt;/a&gt;
            &lt;a href="#about"&gt;About&lt;/a&gt;
        &lt;/nav&gt;

        &lt;main&gt;
            &lt;section id="home"&gt;
                &lt;h2&gt;Welcome&lt;/h2&gt;
                &lt;p&gt;Welcome to my website.&lt;/p&gt;
            &lt;/section&gt;

            &lt;article&gt;
                &lt;h2&gt;Latest News&lt;/h2&gt;
                &lt;p&gt;This is an article.&lt;/p&gt;
            &lt;/article&gt;

            &lt;aside&gt;
                Related information
            &lt;/aside&gt;
        &lt;/main&gt;

        &lt;footer&gt;
            Copyright 2026
        &lt;/footer&gt;
    </pre>

    <hr>

    <h3>13. Semantic vs Non-Semantic Elements</h3>

            <table border="1">
                <tr>
                    <th>Semantic Elements</th>
                    <th>Non-Semantic Elements</th>
                </tr>
                <tr>
                    <td>header</td>
                    <td>div</td>
                </tr>
                <tr>
                    <td>nav</td>
                    <td>span</td>
                </tr>
                <tr>
                    <td>main</td>
                    <td>div</td>
                </tr>
                <tr>
                    <td>article</td>
                    <td>div</td>
                </tr>
                <tr>
                    <td>section</td>
                    <td>div</td>
                </tr>
            </table>

    <hr>

    <h3>14. Advantages of Semantic HTML</h3>

            <ul>
                <li>Improves webpage structure and organization.</li>
                <li>Makes HTML easier for developers to understand.</li>
                <li>Supports accessibility and screen reader navigation.</li>
                <li>Helps search engines understand webpage content.</li>
                <li>Makes large websites easier to maintain.</li>
            </ul>

    <hr>

    <h3>15. Common Mistakes</h3>

            <ul>
                <li>Using section for every generic container.</li>
                <li>Using nav for every group of links instead of major navigation sections.</li>
                <li>Using article for content that is not independent or self-contained.</li>
                <li>Using main for repeated page content such as site-wide headers and footers.</li>
                <li>Choosing semantic elements only for their default appearance.</li>
            </ul>

    <hr>

    <p>Create a simple webpage using header, nav, main, section, article, aside and footer.</p>

    <form action="../output.php" method="post" target="_blank">
        <textarea name="mcg" id="mcg" rows="10" cols="50">
            <!DOCTYPE html>
            <html>
                <head>
                    <title>Semantic HTML</title>
                </head>
                <body>

                    <header>
                        <h1>My Website</h1>
                    </header>

                    <nav>
                        <a href="#home">Home</a>
                        <a href="#about">About</a>
                    </nav>

                    <main>
                        <section id="home">
                            <h2>Welcome</h2>
                            <p>Welcome to my website.</p>
                        </section>

                        <article id="about">
                            <h2>About Us</h2>
                            <p>We are learning HTML.</p>
                        </article>

                        <aside>
                            <h3>Related Information</h3>
                            <p>Learn more about web development.</p>
                        </aside>
                    </main>

                    <footer>
                        <p>Copyright 2026</p>
                    </footer>

                </body>
            </html>
        </textarea>
        <br>
        <button type="submit" name="runHtml">Run</button>
    </form>

    <hr>

    <strong>Remember:</strong>
    Semantic elements describe the meaning and role of webpage content. Use them to create a clear, meaningful HTML structure.
    <br><br><br>

    `;

}


function renderComments(content){
    content.innerHTML = 
    `
    <h1>HTML Comments</h1>

    <p>HTML comments are used to add notes and explanations inside HTML source code. They help developers understand, organize and maintain their code.</p>

    <hr>

    <h3>1. What Are HTML Comments?</h3>

    <p>Comments are text written inside special HTML comment symbols. Browsers do not display comments as normal webpage content.</p>

    <p>Comments are useful for:</p>

    <ul>
        <li>Explaining sections of code.</li>
        <li>Providing notes for other developers.</li>
        <li>Organizing large HTML documents.</li>
        <li>Temporarily disabling parts of HTML.</li>
        <li>Making source code easier to understand.</li>
    </ul>

    <hr>

    <h3>2. HTML Comment Syntax</h3>

    <p>HTML comments begin with &lt;!-- and end with --&gt;.</p>

    <pre>&lt;!-- This is an HTML comment --&gt;</pre>

    <p>Everything between the opening and closing comment symbols is treated as a comment.</p>

    <hr>

    <h3>3. Single-Line Comments</h3>

    <p>A single-line comment contains a short explanation written on one line.</p>

    <pre>
        &lt;!-- Main heading --&gt;
        &lt;h1&gt;Welcome to My Website&lt;/h1&gt;
    </pre>

    <h4>Output:</h4>

    <h1>Welcome to My Website</h1>

    <p>The comment is ignored during normal rendering, so only the heading is displayed.</p>

    <hr>

    <h3>4. Multi-Line Comments</h3>

    <p>Comments can also contain multiple lines. This is useful when writing longer explanations.</p>

    <pre>
        &lt;!--
            This is a multi-line comment.
            It explains the main section
            of this webpage.
        --&gt;

        &lt;h2&gt;About Us&lt;/h2&gt;
    </pre>

    <hr>

    <h3>5. Hiding HTML Elements Using Comments</h3>

    <p>You can temporarily prevent an HTML element from being displayed by placing it inside a comment.</p>

    <pre>
        &lt;h1&gt;My Website&lt;/h1&gt;

        &lt;!--
        &lt;p&gt;This paragraph is hidden.&lt;/p&gt;
        --&gt;

        &lt;p&gt;This paragraph is visible.&lt;/p&gt;
    </pre>

    <h4>Output:</h4>

    <h1>My Website</h1>
    <p>This paragraph is visible.</p>

    <p>The first paragraph is not displayed because it is inside the comment.</p>

    <strong>Important:</strong>
    Comments do not provide security. Users can inspect the page source and read comments. Never store passwords or confidential information inside HTML comments.

    <hr>

    <h3>6. Using Comments to Organize Code</h3>

    <p>Developers often use comments to identify different sections of a webpage.</p>

    <pre>
        &lt;!-- Website Header --&gt;
        &lt;header&gt;
            &lt;h1&gt;My Website&lt;/h1&gt;
        &lt;/header&gt;

        &lt;!-- Main Content --&gt;
        &lt;main&gt;
            &lt;p&gt;Welcome to my website.&lt;/p&gt;
        &lt;/main&gt;

        &lt;!-- Website Footer --&gt;
        &lt;footer&gt;
            &lt;p&gt;Copyright 2026&lt;/p&gt;
        &lt;/footer&gt;
    </pre>

    <hr>

    <h3>7. HTML Comments and Whitespace</h3>

    <p>Comments can appear between HTML elements. They do not normally create visible content on the webpage.</p>

    <pre>
        &lt;p&gt;First paragraph.&lt;/p&gt;

        &lt;!-- This comment explains the next section --&gt;

        &lt;p&gt;Second paragraph.&lt;/p&gt;
    </pre>

    <hr>

    <h3>8. Important Rules for HTML Comments</h3>

    <ul>
        <li>Start comments with &lt;!--.</li>
        <li>End comments with --&gt;.</li>
        <li>Comments can contain multiple lines.</li>
        <li>Comments are not displayed as normal page content.</li>
        <li>Avoid placing sensitive information inside comments.</li>
        <li>Avoid unnecessary comments.</li>
        <li>Do not use nested HTML comments.</li>
    </ul>

    <hr>

    <h3>9. Common Mistakes</h3>

    <h4>Incorrect Syntax</h4>

    <pre>&lt;! This is not correct comment syntax &gt;</pre>

    <h4>Correct Syntax</h4>

    <pre>&lt;!-- This is a correct comment --&gt;</pre>

    <p>Always use the correct opening and closing comment symbols.</p>

    <hr>

    <h3>10. Comments vs Visible HTML Content</h3>

            <table border="1">
                <tr>
                    <th>HTML Comments</th>
                    <th>Normal HTML Content</th>
                </tr>
                <tr>
                    <td>Not displayed as normal page content.</td>
                    <td>Displayed on the webpage.</td>
                </tr>
                <tr>
                    <td>Used to explain source code.</td>
                    <td>Used to show information to users.</td>
                </tr>
                <tr>
                    <td>Written using comment symbols.</td>
                    <td>Written using HTML elements.</td>
                </tr>
            </table>

    <hr>

    <h3>11. Best Practices</h3>

            <ul>
                <li>Write short and meaningful comments.</li>
                <li>Explain complex sections when necessary.</li>
                <li>Use comments to separate major sections.</li>
                <li>Remove outdated or unnecessary comments.</li>
                <li>Never use comments to store confidential information.</li>
            </ul>

    <hr>

     <p>Create an HTML page with a main heading, a visible paragraph and a hidden paragraph using HTML comments.</p>

    <form action="../output.php" method="post" target="_blank">
        <textarea name="mcg" id="mcg" rows="10" cols="50">
            <!DOCTYPE html>
            <html>
                <head>
                    <title>HTML Comments</title>
                </head>
                <body>

                    <!-- Main heading -->
                    <h1>Learning HTML Comments</h1>

                    <!-- Visible paragraph -->
                    <p>Welcome to our HTML tutorial!</p>

                    <!--
                    This paragraph is hidden
                    because it is inside a comment.
                    <p>Hidden paragraph</p>
                    -->

                    <!-- End of webpage content -->

                </body>
            </html>
        </textarea>
        <br>
        <button type="submit" name="runHtml">Run</button>
    </form>

    <hr>

    <strong>Remember:</strong>
    HTML comments help developers explain and organize source code. They are ignored during normal webpage rendering, but they are not a security feature.
    <br><br><br>

    `;

}



function renderFormatting(content) {
    content.innerHTML = 
    `

    <h1>HTML Text Formatting</h1>

    <p>HTML provides different tags to format text. These tags help us make text bold, italic, highlighted, underlined and more.</p>

    <hr>
    
    <h3>1. Bold Text</h3>
    <p>The &lt;b&gt; tag makes text bold.</p>
    <p><b>This is bold text.</b></p>

    <hr>

    <h3>2. Important Text</h3>
    <p>The &lt;strong&gt; tag indicates important content. Browsers usually display it in bold.</p>
    <p><strong>This is important text.</strong></p>

    <hr>

    <h3>3. Italic Text</h3>
    <p>The &lt;i&gt; tag displays italic text.</p>
    <p><i>This is italic text.</i></p>

    <hr>

    <h3>4. Emphasized Text</h3>
    <p>The &lt;em&gt; tag adds emphasis to text.</p>
    <p><em>This text is emphasized.</em></p>

    <hr>

    <h3>5. Underlined Text</h3>
    <p>The &lt;u&gt; tag underlines text.</p>
    <p><u>This text is underlined.</u></p>

    <hr>

    <h3>6. Highlighted Text</h3>
    <p>The &lt;mark&gt; tag highlights text.</p>
    <p><mark>This text is highlighted.</mark></p>

    <hr>

    <h3>7. Small Text</h3>
    <p>The &lt;small&gt; tag displays smaller text.</p>
    <p><small>This is small text.</small></p>

    <hr>

    <h3>8. Deleted Text</h3>
    <p>The &lt;del&gt; tag represents deleted text.</p>
    <p><del>This text is deleted.</del></p>

    <hr>

    <h3>9. Inserted Text</h3>
    <p>The &lt;ins&gt; tag represents inserted text.</p>
    <p><ins>This text is inserted.</ins></p>

    <hr>

    <h3>10. Subscript Text</h3>
    <p>The &lt;sub&gt; tag displays text below the normal text line.</p>
    <p>Water formula: H<sub>2</sub>O</p>

    <hr>

    <h3>11. Superscript Text</h3>
    <p>The &lt;sup&gt; tag displays text above the normal text line.</p>
    <p>Mathematics: 10<sup>2</sup> = 100</p>

    <hr>

    <form action="../output.php" method="post" target="_blank">

        <textarea name="mcg" id="mcg" rows="10" cols="50">
            <p><b>Bold Text</b></p>
            <p><strong>Important Text</strong></p>
            <p><i>Italic Text</i></p>
            <p><em>Emphasized Text</em></p>
            <p><u>Underlined Text</u></p>
            <p><mark>Highlighted Text</mark></p>
            <p><small>Small Text</small></p>
            <p><del>Deleted Text</del></p>
            <p><ins>Inserted Text</ins></p>
            <p>H<sub>2</sub>O</p>
            <p>10<sup>2</sup> = 100</p>
        </textarea>
        <br>
        <button type="submit" name="runHtml">Run</button>

    </form>
    <br><br><br>

    `;
}


function renderMedia(content) {
    content.innerHTML = 
    `

        <h1>HTML Audio and Video</h1>

        <p>HTML allows us to add audio and video content directly to a webpage.</p>

        <hr>
        
        <h3>1. HTML Audio</h3>

        <p>The &lt;audio&gt; tag is used to add audio files to a webpage.</p>

        <p>Important audio attributes:</p>

        <ul>
            <li>controls - Displays audio controls.</li>
            <li>autoplay - Starts playing automatically when permitted.</li>
            <li>loop - Repeats the audio.</li>
            <li>muted - Starts the audio muted.</li>
        </ul>

        <hr>

        <h3>Audio Example</h3>

        <p>Add an audio file using the source element:</p>

        <audio controls>
            Your browser does not support audio.
        </audio>

        <hr>

        <h3>2. HTML Video</h3>

        <p>The &lt;video&gt; tag is used to display video files on a webpage.</p>

        <p>Important video attributes:</p>

        <ul>
            <li>controls - Displays video controls.</li>
            <li>width - Sets the video width.</li>
            <li>height - Sets the video height.</li>
            <li>poster - Displays an image before playback.</li>
            <li>loop - Repeats the video.</li>
        </ul>

        <hr>

        <h3>Video Example</h3>

        <video width="320" height="200" controls>Your browser does not support video.</video>

        <hr>

        <h3>3. The Source Element</h3>

        <p>The &lt;source&gt; tag specifies the media file location and type.</p>

        <hr>

        <form action="../output.php" method="post" target="_blank">

            <textarea name="mcg" id="mcg" rows="10" cols="50">
                <h3>My Audio</h3>
                
                <audio controls>
                    <source src="audio.mp3" type="audio/mpeg">Your browser does not support audio.
                </audio>

                <h3>My Video</h3>

                <video width="400" controls>
                    <source src="video.mp4" type="video/mp4">Your browser does not support video.
                </video>
            </textarea>
            <br>
            <button type="submit" name="runHtml">Run</button>

        </form>

        <hr>

        <p>Note: To play the media, provide valid audio.mp3 and video.mp4 files in the correct location.</p>
        <br><br><br>
    `;
}



function renderIframes(content) {
    content.innerHTML = 
    `
        <h1>HTML Iframes</h1>

        <p>An iframe (Inline Frame) is used to display another webpage inside the current webpage.</p>

        <hr>
        
        <h3>1. Creating an Iframe</h3>

        <p>The &lt;iframe&gt; tag is used to create an inline frame.</p>

        <p>Example:</p>

        <iframe
            src="https://example.com"
            width="400"
            height="250"
            title="Example Website">
        </iframe>

        <hr>

        <h3>2. Iframe Attributes</h3>

        <ul>
            <li>src - Specifies the webpage URL.</li>
            <li>width - Sets the frame width.</li>
            <li>height - Sets the frame height.</li>
            <li>title - Provides a description of the frame.</li>
            <li>loading - Controls when the frame loads.</li>
        </ul>

        <hr>

        <h3>3. Using an Iframe to Embed a Video</h3>

        <p>Iframes can also be used to embed videos from supported websites.</p>

        <hr>

        <form action="../output.php" method="post" target="_blank">

            <textarea name="mcg" id="mcg" rows="10" cols="50">
            
                <h3>My Embedded Website</h3>

                <iframe
                    src="https://example.com"
                    width="400"
                    height="250"
                    title="Example Website">
                </iframe>
            </textarea>
            <br>            
            <button type="submit" name="runHtml">Run</button>

        </form>

        <hr>

        <p>Note: Some websites block iframe embedding. The example website may not load on every website.</p>
        <br><br><br>

    `;

}



function renderBlockInline(content) {
    content.innerHTML = 
    `
        <h1>HTML Block and Inline Elements</h1>

        <p>HTML elements can be classified into block-level elements and inline elements.</p>

        <hr>
        
        <h3>1. Block-Level Elements</h3>

        <p>Block-level elements normally start on a new line and take up the available width of their container.</p>

        <hr>

        <h3>Examples of Block Elements</h3>

        <ul>
            <li>&lt;div&gt;</li>
            <li>&lt;p&gt;</li>
            <li>&lt;h1&gt; to &lt;h6&gt;</li>
            <li>&lt;section&gt;</li>
            <li>&lt;article&gt;</li>
            <li>&lt;ul&gt;</li>
        </ul>

        <hr>

        <h3>Block Example</h3>

        <div style="background-color: lightblue; padding: 10px;">
            This is the first block element.
        </div>

        <div style="background-color: lightgreen; padding: 10px;">
            This is the second block element.
        </div>

        <hr>

        <h3>2. Inline Elements</h3>

        <p>Inline elements normally do not start on a new line. They take up only the space needed by their content.</p>

        <hr>

        <h3>Examples of Inline Elements</h3>

        <ul>
            <li>&lt;span&gt;</li>
            <li>&lt;a&gt;</li>
            <li>&lt;strong&gt;</li>
            <li>&lt;em&gt;</li>
            <li>&lt;img&gt;</li>
            <li>&lt;code&gt;</li>
        </ul>

        <hr>

        <h3>Inline Example</h3>

        <p>This is an <span style="color: red;">inline element</span> inside a paragraph.</p>

        <p>Here is another <span style="background-color: yellow;">inline example</span> inside the same paragraph.</p>

        <hr>

        <h3>3. Difference Between Block and Inline</h3>

        <table border="1" cellpadding="8">
            <tr>
                <th>Block Elements</th>
                <th>Inline Elements</th>
            </tr>
            <tr>
                <td>Normally start on a new line.</td>
                <td>Normally remain on the same line.</td>
            </tr>
            <tr>
                <td>Usually take the available width.</td>
                <td>Take only the required width.</td>
            </tr>
            <tr>
                <td>Examples: div, p, h1.</td>
                <td>Examples: span, a, strong.</td>
            </tr>
        </table>

        <hr>


        <form action="../output.php" method="post" target="_blank">

            <textarea name="mcg" id="mcg" rows="10" cols="50">
            
                <h3>Block Element</h3>
                
                <div style="background-color: lightblue; padding: 10px;">First block</div>

                <div style="background-color: lightgreen; padding: 10px;">Second block</div>

                <h3>Inline Element</h3>
        
                <p>Hello<span style="color: red;">World</span>!</p>
            </textarea>
            <br>
            <button type="submit" name="runHtml">Run</button>

        </form>
        <br><br><br>

    `;
}


function renderClasses(content) {
    content.innerHTML = 
    `
        <h1>HTML Classes</h1>

        <p>The HTML class attribute is used to specify one or more class names for an HTML element.</p>

        <p>Classes are mainly used to apply CSS styles to multiple elements or to select elements using JavaScript.</p>

        <hr>
        
        <h3>HTML Class Syntax</h3>

        <p>Use the class attribute inside an HTML opening tag.</p>

        <pre>&lt;element class="classname"&gt;Content&lt;/element&gt;</pre>

        <hr>
        
        <h3>Example</h3>

        <p>In this example, two elements use the same class name. Both elements receive the same CSS styling.</p>

        <pre>
            &lt;style&gt;
                .city {
                background-color: lightblue;
                padding: 15px;
                }
            &lt;/style&gt;

            &lt;h2 class="city"&gt;Colombo&lt;/h2&gt;
            &lt;p class="city"&gt;Colombo is a city in Sri Lanka.&lt;/p&gt;
        </pre>

        <hr>


        <form action="../output.php" method="post" target="_blank">
            <textarea name="mcg" id="mcg" rows="10" cols="50">
                
                <style>
                    .city {
                    background-color: lightblue;
                    padding: 15px;
                    }
                </style>

                <h2 class="city">Colombo</h2>
            
                <p class="city">Colombo is a city in Sri Lanka.</p>
            
            </textarea>
            <br>
            <button type="submit" name="runHtml">Run</button>
        </form>

        <hr>

        <h3>Important Points</h3>

        <ul>
            <li>Multiple HTML elements can share the same class.</li>
            <li>One element can have multiple class names.</li>
            <li>Classes are commonly used with CSS and JavaScript.</li>
            <li>CSS uses a dot (.) to select a class.</li>
        </ul>
        <br><br><br>

    `;
}


function renderId(content) {
    content.innerHTML = 
    `
        <h1>HTML ID</h1>

        <p>The HTML id attribute is used to give a unique identity to an HTML element.</p>

        <p>An ID helps identify a specific element when applying CSS styles or accessing it using JavaScript.</p>

        <hr>
        
        <h3>HTML ID Syntax</h3>

        <pre>&lt;element id="uniqueName"&gt;Content&lt;/element&gt;</pre>

        <hr>
        
        <h3>Example</h3>

        <p>The following example uses an ID to style a heading.</p>

        <pre>
            &lt;style&gt;
                #main-heading {
                color: blue;
                text-align: center;
                }
            &lt;/style&gt;

            &lt;h1 id="main-heading"&gt;Welcome to HTML&lt;/h1&gt;
        </pre>

        <hr>


        <form action="../output.php" method="post" target="_blank">
            <textarea name="mcg" id="mcg" rows="10" cols="50">

                <style>
                    #main-heading {
                    color: blue;
                    text-align: center;
                    }
                </style>

                <h1 id="main-heading">Welcome to HTML</h1>
            </textarea>
            <br>
            <button type="submit" name="runHtml">Run</button>
        </form>

        <hr>

        <h3>Using ID with JavaScript</h3>

        <p>JavaScript can access an element using the getElementById() method.</p>

        <pre>document.getElementById("demo");</pre>

        <hr>

        <h3>Important Points</h3>
        
        <ul>
            <li>An ID should be unique within an HTML page.</li>
            <li>CSS uses the # symbol to select an ID.</li>
            <li>JavaScript can access elements using getElementById().</li>
            <li>IDs are useful for identifying specific elements.</li>
        </ul>
        <br><br><br>

    `;
}


function renderDiv(content) {
    content.innerHTML = 
    `
        <h1>HTML Div Element</h1>

        <p>The HTML div element is a container used to group other HTML elements.</p>

        <p>It is commonly used to organize webpage layouts and apply CSS styles to groups of elements.</p>

        <hr>
        
        <h3>HTML Div Syntax</h3>

        <pre>
            &lt;div&gt;
                Content goes here
            &lt;/div&gt;
        </pre>

        <hr>

        <h3>Example</h3>

        <p>This example groups a heading and a paragraph inside a div element.</p>

        <pre>
            &lt;div style="background-color: lightblue; padding: 20px;"&gt;
                &lt;h2&gt;About Us&lt;/h2&gt;
                &lt;p&gt;Welcome to our website.&lt;/p&gt;
            &lt;/div&gt;
        </pre>

        <hr>

        <form action="../output.php" method="post" target="_blank">
            <textarea name="mcg" id="mcg" rows="10" cols="50">

                <div style="background-color: lightblue; padding: 20px;">
                
                    <h2>About Us</h2>
    
                    <p>Welcome to our website.</p>

                </div>
            </textarea>
            <br>
            <button type="submit" name="runHtml">Run</button>
        </form>

        <hr>

        <h3>Important Points</h3>
        
        <ul>
            <li>Div is a block-level element by default.</li>
            <li>It does not have a special meaning by itself.</li>
            <li>It is commonly used for webpage layouts.</li>
            <li>CSS can be applied to div elements.</li>
        </ul>
        <br><br><br>

    `;
}


function renderSpan(content) {
    content.innerHTML = 
    `
        <h1>HTML Span Element</h1>

        <p>The HTML span element is an inline container used to group a small part of text or other inline content.</p>

        <p>It is mainly used to apply styles to specific words or sections inside a sentence.</p>

        <hr>
        
        <h3>HTML Span Syntax</h3>

        <pre>&lt;span&gt;Content goes here&lt;/span&gt;</pre>

        <hr>
        
        <h3>Example</h3>

        <p>The following example changes the color of a single word.</p>

        <pre>
            &lt;p&gt;
                Learning
                &lt;span style="color: red;"&gt;HTML&lt;/span&gt;
                is interesting.
            &lt;/p&gt;
        </pre>

        <hr>

        <form action="../output.php" method="post" target="_blank">
            <textarea name="mcg" id="mcg" rows="8" cols="50">
            
                <p>
                    Learning
                    <span style="color: red;">HTML</span>
                    is interesting.
                </p>
            </textarea>
            <br>
            <button type="submit" name="runHtml">Run</button>
        </form>

        <hr>

        <h3>Important Points</h3>

        <ul>
            <li>Span is an inline element by default.</li>
            <li>It does not start on a new line.</li>
            <li>It is useful for styling part of a sentence.</li>
            <li>It is commonly used with CSS and JavaScript.</li>
        </ul>
        <br><br><br>

    `;
}


function renderEntities(content) {
    content.innerHTML = 
    `
        <h1>HTML Entities</h1>

        <p>HTML entities are special codes used to display reserved characters and special symbols in HTML.</p>

        <p>Some characters have special meanings in HTML. Entities help display these characters correctly.</p>

        <hr>
        
        <h3>Why Do We Need HTML Entities?</h3>

        <p>The less-than symbol (&lt;) is used to start an HTML tag. If we want to display it as normal text, we should use an HTML entity.</p>

        <hr>
        
        <h3>Example</h3>

        <pre>
            &lt;p&gt;5 &amp;lt; 10&lt;/p&gt;
            &lt;p&gt;10 &amp;gt; 5&lt;/p&gt;
            &lt;p&gt;Tom &amp;amp; Jerry&lt;/p&gt;
            &lt;p&gt;&amp;copy; 2026 My Website&lt;/p&gt;
        </pre>

        <hr>
        
        <h3>Common HTML Entities</h3>

        <table border="1">
            <tr>
                <th>Entity</th>
                <th>Display</th>
            </tr>

            <tr>
                <td>&amp;lt;</td>
                <td>&lt;</td>
            </tr>

            <tr>
                <td>&amp;gt;</td>
                <td>&gt;</td>
            </tr>

            <tr>
                <td>&amp;amp;</td>
                <td>&amp;</td>
            </tr>

            <tr>
                <td>&amp;quot;</td>
                <td>"</td>
            </tr>

            <tr>
                <td>&amp;nbsp;</td>
                <td>Non-breaking space</td>
            </tr>

            <tr>
                <td>&amp;copy;</td>
                <td>&copy;</td>
            </tr>

            <tr>
                <td>&amp;reg;</td>
                <td>&reg;</td>
            </tr>
        </table>

        <hr>

        <form action="../output.php" method="post" target="_blank">
            <textarea name="mcg" id="mcg" rows="10" cols="50">

                <h3>HTML Entities</h3>
                
                <p>5 &lt; 10</p>

                <p>10 &gt; 5</p>

                <p>Tom &amp; Jerry</p>

                <p>&copy; 2026 My Website</p>
            </textarea>
            <br>
            <button type="submit" name="runHtml">Run</button>
        </form>

        <hr>

        <h3>Important Points</h3>

        <ul>
            <li>Entities start with an ampersand (&amp;) and end with a semicolon (;).</li>
            <li>They are used to display reserved characters.</li>
            <li>They can display special symbols and characters.</li>
            <li>Numeric character references can also be used.</li>
        </ul>
        <br><br><br>

    `;
}


function renderSymbols(content) {
    content.innerHTML = 
    `
        <h1>HTML Symbols</h1>

        <p>HTML symbols are special characters that can be displayed on webpages using HTML entity codes or Unicode values.</p>

        <p>They can represent currency, mathematics, arrows, and other special characters.</p>

        <hr>
        
        <h3>Example</h3>

        <pre>
            &lt;p&gt;Euro: &amp;euro;&lt;/p&gt;
            &lt;p&gt;Trademark: &amp;trade;&lt;/p&gt;
            &lt;p&gt;Heart: &amp;hearts;&lt;/p&gt;
            &lt;p&gt;Arrow: &amp;rarr;&lt;/p&gt;
            &lt;p&gt;Check: &amp;#10003;&lt;/p&gt;
        </pre>

        <hr>

        <h3>Common HTML Symbols</h3>

        <table border="1">
            <tr>
                <th>Symbol</th>
                <th>Entity</th>
                <th>Description</th>
            </tr>
            <tr>
                <td>&euro;</td>
                <td>&amp;euro;</td>
                <td>Euro</td>
            </tr>
            <tr>
                <td>&pound;</td>
                <td>&amp;pound;</td>
                <td>Pound</td>
            </tr>
            <tr>
                <td>&yen;</td>
                <td>&amp;yen;</td>
                <td>Yen</td>
            </tr>
            <tr>
                <td>&copy;</td>
                <td>&amp;copy;</td>
                <td>Copyright</td>
            </tr>
            <tr>
                <td>&trade;</td>
                <td>&amp;trade;</td>
                <td>Trademark</td>
            </tr>
            <tr>
                <td>&hearts;</td>
                <td>&amp;hearts;</td>
                <td>Heart</td>
            </tr>
            <tr>
                <td>&rarr;</td>
                <td>&amp;rarr;</td>
                <td>Right Arrow</td>
            </tr>
        </table>

        <hr>

        <form action="../output.php" method="post" target="_blank">
            <textarea name="mcg" id="mcg" rows="10" cols="50">
            
                <h3>Special Symbols</h3>
                    
                <p>Euro: &euro;</p>

                <p>Trademark: &trade;</p>

                <p>Heart: &hearts;</p>

                <p>Arrow: &rarr;</p>

                <p>Check: &#10003;</p>
            </textarea>
            <br>
            <button type="submit" name="runHtml">Run</button>
        </form>

        <hr>

        <h3>Important Points</h3>

        <ul>
            <li>Symbols represent special characters.</li>
            <li>HTML entities can be used to display symbols.</li>
            <li>Unicode numeric codes can also display symbols.</li>
        </ul>
        <br><br><br>

    `;
}



document.querySelectorAll('.linkb').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const module = link.dataset.module;
    const content = document.getElementById('portalContent');  

  

    if (module === 'home') {
       renderHome(content);
      
    } else if (module === 'intro') {
      renderIntro(content);
    } else if (module === 'document') {
      renderDocument(content);
    }else if (module === 'headings') {
      renderHedings(content);
    }else if (module === 'paragraphs') {
      renderParagraphs(content);
    }else if (module === 'links') {
      renderLinks(content);
    }else if (module === 'images') {
      renderImages(content);
    }else if (module === 'lists') {
      renderLists(content);
    }else if (module === 'tables') {
      renderTables(content);
    }else if (module === 'forms') {
      renderForms(content);
    }else if (module === 'formAttributes') {
      renderFormAttributes(content);
    }else if (module === 'inputTypes') {
      renderInputTypes(content);
    }else if (module === 'inputAttributes') {
      renderInputAttributes(content);
    }else if (module === 'inputFormAttributes') {
      renderInputFormAttributes(content);
    }else if (module === 'attributes') {
      renderAttributes(content);
    }else if (module === 'semantic') {
      renderSemantic(content);
    }else if (module === 'comments') {
      renderComments(content);
    }else if (module === 'formatting') {
      renderFormatting(content);
    }else if (module === 'media') {
      renderMedia(content);
    }else if (module === 'iframes') {
      renderIframes(content);
    }else if (module === 'blockInline') {
      renderBlockInline(content);
    }else if (module === 'classes') {
      renderClasses(content);
    }else if (module === 'id') {
      renderId(content);
    }else if (module === 'div') {
      renderDiv(content);
    }else if (module === 'span') {
      renderSpan(content);
    }else if (module === 'entities') {
      renderEntities(content);
    }else if (module === 'symbols') {
      renderSymbols(content);
    }
  });
});


const content = document.getElementById('portalContent');
renderHome(content);

