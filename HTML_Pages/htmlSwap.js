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



function renderFormatting(content) {
    content.innerHTML = `

    <h1>HTML Text Formatting</h1>

    <p>HTML provides different tags to format text. These tags help us make text bold, italic, highlighted, underlined and more.</p>

    <h3>1. Bold Text</h3>
    <p>The &lt;b&gt; tag makes text bold.</p>
    <p><b>This is bold text.</b></p>

    <h3>2. Important Text</h3>
    <p>The &lt;strong&gt; tag indicates important content. Browsers usually display it in bold.</p>
    <p><strong>This is important text.</strong></p>

    <h3>3. Italic Text</h3>
    <p>The &lt;i&gt; tag displays italic text.</p>
    <p><i>This is italic text.</i></p>

    <h3>4. Emphasized Text</h3>
    <p>The &lt;em&gt; tag adds emphasis to text.</p>
    <p><em>This text is emphasized.</em></p>

    <h3>5. Underlined Text</h3>
    <p>The &lt;u&gt; tag underlines text.</p>
    <p><u>This text is underlined.</u></p>

    <h3>6. Highlighted Text</h3>
    <p>The &lt;mark&gt; tag highlights text.</p>
    <p><mark>This text is highlighted.</mark></p>

    <h3>7. Small Text</h3>
    <p>The &lt;small&gt; tag displays smaller text.</p>
    <p><small>This is small text.</small></p>

    <h3>8. Deleted Text</h3>
    <p>The &lt;del&gt; tag represents deleted text.</p>
    <p><del>This text is deleted.</del></p>

    <h3>9. Inserted Text</h3>
    <p>The &lt;ins&gt; tag represents inserted text.</p>
    <p><ins>This text is inserted.</ins></p>

    <h3>10. Subscript Text</h3>
    <p>The &lt;sub&gt; tag displays text below the normal text line.</p>
    <p>Water formula: H<sub>2</sub>O</p>

    <h3>11. Superscript Text</h3>
    <p>The &lt;sup&gt; tag displays text above the normal text line.</p>
    <p>Mathematics: 10<sup>2</sup> = 100</p>

    <h3>Complete Example</h3>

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

        <h3>1. HTML Audio</h3>

        <p>The &lt;audio&gt; tag is used to add audio files to a webpage.</p>

        <p>Important audio attributes:</p>

        <ul>
            <li>controls - Displays audio controls.</li>
            <li>autoplay - Starts playing automatically when permitted.</li>
            <li>loop - Repeats the audio.</li>
            <li>muted - Starts the audio muted.</li>
        </ul>

        <h3>Audio Example</h3>

        <p>Add an audio file using the source element:</p>

        <audio controls>
            Your browser does not support audio.
        </audio>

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

        <h3>Video Example</h3>

        <video width="320" height="200" controls>Your browser does not support video.</video>

        <h3>3. The Source Element</h3>

        <p>The &lt;source&gt; tag specifies the media file location and type.</p>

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

        <p>Note: To play the media, provide valid audio.mp3 and video.mp4 files in the correct location.</p>
        <br><br><br>
    `;
}



function renderIframes(content) {
    content.innerHTML = 
    `
        <h1>HTML Iframes</h1>

        <p>An iframe (Inline Frame) is used to display another webpage inside the current webpage.</p>

        <h3>1. Creating an Iframe</h3>

        <p>The &lt;iframe&gt; tag is used to create an inline frame.</p>

        <p>Example:</p>

        <iframe
            src="https://example.com"
            width="400"
            height="250"
            title="Example Website">
        </iframe>

        <h3>2. Iframe Attributes</h3>

        <ul>
            <li>src - Specifies the webpage URL.</li>
            <li>width - Sets the frame width.</li>
            <li>height - Sets the frame height.</li>
            <li>title - Provides a description of the frame.</li>
            <li>loading - Controls when the frame loads.</li>
        </ul>

        <h3>3. Using an Iframe to Embed a Video</h3>

        <p>Iframes can also be used to embed videos from supported websites.</p>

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

        <p>Note: Some websites block iframe embedding. The example website may not load on every website.</p>
        <br><br><br>

    `;

}



function renderBlockInline(content) {
    content.innerHTML = 
    `
        <h1>HTML Block and Inline Elements</h1>

        <p>HTML elements can be classified into block-level elements and inline elements.</p>

        <h3>1. Block-Level Elements</h3>

        <p>Block-level elements normally start on a new line and take up the available width of their container.</p>

        <h3>Examples of Block Elements</h3>

        <ul>
            <li>&lt;div&gt;</li>
            <li>&lt;p&gt;</li>
            <li>&lt;h1&gt; to &lt;h6&gt;</li>
            <li>&lt;section&gt;</li>
            <li>&lt;article&gt;</li>
            <li>&lt;ul&gt;</li>
        </ul>

        <h3>Block Example</h3>

        <div style="background-color: lightblue; padding: 10px;">
            This is the first block element.
        </div>

        <div style="background-color: lightgreen; padding: 10px;">
            This is the second block element.
        </div>

        <h3>2. Inline Elements</h3>

        <p>Inline elements normally do not start on a new line. They take up only the space needed by their content.</p>

        <h3>Examples of Inline Elements</h3>

        <ul>
            <li>&lt;span&gt;</li>
            <li>&lt;a&gt;</li>
            <li>&lt;strong&gt;</li>
            <li>&lt;em&gt;</li>
            <li>&lt;img&gt;</li>
            <li>&lt;code&gt;</li>
        </ul>

        <h3>Inline Example</h3>

        <p>This is an <span style="color: red;">inline element</span> inside a paragraph.</p>

        <p>Here is another <span style="background-color: yellow;">inline example</span> inside the same paragraph.</p>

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

        <h3>HTML Class Syntax</h3>

        <p>Use the class attribute inside an HTML opening tag.</p>

        <div class="code-example">
            <pre><code>&lt;element class="classname"&gt;Content&lt;/element&gt;</code></pre>
        </div>

        <h3>Example</h3>

        <p>In this example, two elements use the same class name. Both elements receive the same CSS styling.</p>

        <div class="code-example">
            <pre><code>&lt;style&gt; <br>
                .city { <br>
                background-color: lightblue;<br>
                padding: 15px;<br>
                }<br>
            &lt;/style&gt;<br>

            &lt;h2 class="city"&gt;Colombo&lt;/h2&gt;<br>
            &lt;p class="city"&gt;Colombo is a city in Sri Lanka.&lt;/p&gt;</code></pre>
        </div>


        <form action="../output.php" method="post" target="_blank">
            <textarea name="mcg" id="mcg" rows="10" style="width:100%;">
                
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

        <h3>HTML ID Syntax</h3>

        <div class="code-example">
            <pre><code>&lt;element id="uniqueName"&gt;Content&lt;/element&gt;</code></pre>
        </div>

        <h3>Example</h3>

        <p>The following example uses an ID to style a heading.</p>

        <div class="code-example">
            <pre><code>&lt;style&gt;<br>
                #main-heading {<br>
                color: blue;<br>
                text-align: center;<br>
                }<br>
            &lt;/style&gt;<br>

            &lt;h1 id="main-heading"&gt;Welcome to HTML&lt;/h1&gt;</code></pre>
        </div>


        <form action="../output.php" method="post" target="_blank">
            <textarea name="mcg" id="mcg" rows="10" style="width:100%;">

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

        <h3>Using ID with JavaScript</h3>

        <p>JavaScript can access an element using the getElementById() method.</p>

        <div class="code-example">
            <pre><code>document.getElementById("demo");</code></pre>
        </div>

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

        <h3>HTML Div Syntax</h3>

        <div class="code-example">
            <pre><code>&lt;div&gt;<br>
                Content goes here<br>
            &lt;/div&gt;</code></pre>
        </div>

        <h3>Example</h3>

        <p>This example groups a heading and a paragraph inside a div element.</p>

        <div class="code-example">
            <pre><code>&lt;div style="background-color: lightblue; padding: 20px;"&gt;<br>
                &lt;h2&gt;About Us&lt;/h2&gt;<br>
                &lt;p&gt;Welcome to our website.&lt;/p&gt;<br>
            &lt;/div&gt;</code></pre>
        </div>

        <form action="../output.php" method="post" target="_blank">
            <textarea name="mcg" id="mcg" rows="10" style="width:100%;">

                <div style="background-color: lightblue; padding: 20px;">
                
                    <h2>About Us</h2>
    
                    <p>Welcome to our website.</p>

                </div>
            </textarea>
            <br>
            <button type="submit" name="runHtml">Run</button>
        </form>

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

        <h3>HTML Span Syntax</h3>

        <div class="code-example">
            <pre><code>&lt;span&gt;Content goes here&lt;/span&gt;</code></pre>
        </div>

        <h3>Example</h3>

        <p>The following example changes the color of a single word.</p>

        <div class="code-example">
            <pre><code>&lt;p&gt;
                Learning
                &lt;span style="color: red;"&gt;HTML&lt;/span&gt;
                is interesting.
            &lt;/p&gt;</code></pre>
        </div>

        <form action="../output.php" method="post" target="_blank">
            <textarea name="mcg" id="mcg" rows="8" style="width:100%;">
            
                <p>
                    Learning
                    <span style="color: red;">HTML</span>
                    is interesting.
                </p>
            </textarea>
            <br>
            <button type="submit" name="runHtml">Run</button>
        </form>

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

        <h3>Why Do We Need HTML Entities?</h3>

        <p>The less-than symbol (&lt;) is used to start an HTML tag. If we want to display it as normal text, we should use an HTML entity.</p>

        <h3>Example</h3>

        <div class="code-example">
            <pre><code>&lt;p&gt;5 &amp;lt; 10&lt;/p&gt;
            &lt;p&gt;10 &amp;gt; 5&lt;/p&gt;
            &lt;p&gt;Tom &amp;amp; Jerry&lt;/p&gt;
            &lt;p&gt;&amp;copy; 2026 My Website&lt;/p&gt;</code></pre>
        </div>

        <h3>Common HTML Entities</h3>

        <table border="1" cellpadding="10" style="border-collapse:collapse; width:100%;">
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

        <form action="../output.php" method="post" target="_blank">
            <textarea name="mcg" id="mcg" rows="10" style="width:100%;">

                <h3>HTML Entities</h3>
                
                <p>5 &lt; 10</p>

                <p>10 &gt; 5</p>

                <p>Tom &amp; Jerry</p>

                <p>&copy; 2026 My Website</p>
            </textarea>
            <br>
            <button type="submit" name="runHtml">Run</button>
        </form>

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

        <h3>Example</h3>

        <div class="code-example">
            <pre><code>&lt;p&gt;Euro: &amp;euro;&lt;/p&gt;
            &lt;p&gt;Trademark: &amp;trade;&lt;/p&gt;
            &lt;p&gt;Heart: &amp;hearts;&lt;/p&gt;
            &lt;p&gt;Arrow: &amp;rarr;&lt;/p&gt;
            &lt;p&gt;Check: &amp;#10003;&lt;/p&gt;</code></pre>
        </div>

        <h3>Common HTML Symbols</h3>

        <table border="1" cellpadding="10" style="border-collapse:collapse; width:100%;">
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

        <form action="../output.php" method="post" target="_blank">
            <textarea name="mcg" id="mcg" rows="10" style="width:100%;">
            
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

        <h3>Important Points</h3>

        <ul>
            <li>Symbols represent special characters.</li>
            <li>HTML entities can be used to display symbols.</li>
            <li>Unicode numeric codes can also display symbols.</li>
        </ul>
        <br><br><br>

    `;
}


