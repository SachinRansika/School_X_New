function  renderHome(content){
    content.innerHTML = 
    `
<h1>PHP</h1>
<h4>Learn PHP from the beginning</h4>

<h3>What is PHP?</h3>
<p>
PHP is a popular server-side scripting language used to develop dynamic websites and web applications.<br>
PHP stands for Hypertext Preprocessor. It is an open-source language that can be embedded into HTML.<br>
PHP code runs on a web server, and the generated output is sent to the user's browser.<br>
</p>

<h3>What Can PHP Do?</h3>
<ul>
    <li>Generate dynamic page content.</li>
    <li>Create, open, read, write, and close files.</li>
    <li>Collect form data.</li>
    <li>Send and receive cookies.</li>
    <li>Manage user sessions.</li>
    <li>Connect to databases.</li>
    <li>Create login and registration systems.</li>
</ul>

<h3>Why Learn PHP?</h3>
<p>
PHP is easy to learn for beginners and is widely used in web development. It works with many databases and supports popular web servers.
</p>
    `;
}

function renderIntro(content){
    content.innerHTML = 
    `
<h1>Introduction to PHP</h1>

<h3>What is PHP?</h3>
<p>
PHP is a server-side programming language designed mainly for web development.<br>
Unlike HTML, which describes the structure of a webpage, PHP can process information and generate dynamic content.<br>
</p>

<h3>How Does PHP Work?</h3>
<p>
When a user requests a PHP webpage, the web server processes the PHP code. The server then sends the generated HTML output to the browser.
</p>

<h3>PHP Example</h3>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
               &lt;<!DOCTYPE html>
                    <html>
                    <body>
                    
                    <h1>Welcome to SchoolX</h1>
                    
                    <?php
                    echo "Hello, World!";
                    ?>
                    
                    </body>
                    </html>
               ?&gt;
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
        </form>

<h3>PHP Requirements</h3>
<p>
To run PHP programs locally, you need:
</p>
<ul>
    <li>PHP installed on your computer.</li>
    <li>A web server such as Apache.</li>
    <li>A code editor such as Visual Studio Code.</li>
    <li>A browser to view the output.</li>
</ul>

    `;
}

function renderSyntax(content){
    content.innerHTML = 
    `
<h1>PHP Syntax</h1>

<h3>PHP Syntax</h3>
<p>
PHP syntax refers to the rules used to write PHP programs.<br>
A PHP script starts with the <?php opening tag. PHP statements usually end with a semicolon.<br>
</p>

<h3>PHP Example</h3>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
               &lt;?php
                    echo "Welcome to PHP!";
               ?&gt;
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
        </form>

<h3>PHP Case Sensitivity</h3>
<p>
PHP variable names are case-sensitive. This means $name and $Name are treated as different variables.
</p>

<h3>Important Points</h3>
<ul>
    <li>PHP code is written inside PHP tags.</li>
    <li>Statements usually end with semicolons.</li>
    <li>PHP can be embedded inside HTML.</li>
    <li>PHP files normally use the .php extension.</li>
</ul>

    `;
}

function renderComments(content){
    content.innerHTML = 
    `
<h1>PHP Comments</h1>

<h3>What Are Comments?</h3>
<p>
Comments are notes written inside a program to explain the code. They are ignored when the program executes.
</p>

<h3>Types of PHP Comments</h3>

<h4>Single-line comments</h4>
<p>Used to write short explanations.</p>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
               &lt;?php
                    // This is a single-line comment
                    echo "Hello!";
               ?&gt;
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
        </form>

<h4>Multi-line comments</h4>
<p>Used to write longer explanations.</p>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
               &lt;?php
                    /*
                    This is a multi-line comment.
                    It can contain several lines.
                    */
                    echo "Welcome!";
               ?&gt;
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
        </form>

<h3>Why Use Comments?</h3>
<ul>
    <li>Explain complicated code.</li>
    <li>Improve code readability.</li>
    <li>Help developers understand programs.</li>
    <li>Make code maintenance easier.</li>
</ul>

    `;
}

document.querySelectorAll('.linkd').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const module = link.dataset.module;
    const content = document.getElementById('portalContent');


    if (module === 'home') {
       renderHome(content);
      
    } else if (module === 'intro') {
      renderIntro(content);
    } else if (module === 'syntax') {
      renderSyntax(content);
    }else if (module === 'comments') {
      renderComments(content);
    }else if (module === 'variables') {
      renderVariables(content);
    }else if (module === 'data_types') {
      renderLinks(content);
    }else if (module === 'strings') {
      renderImages(content);
    }else if (module === 'numbers') {
      renderLists(content);
    }else if (module === 'type_casting') {
      renderTables(content);
    }else if (module === 'constants') {
      renderForms(content);
    } 
  });
});


const content = document.getElementById('portalContent');
renderHome(content);