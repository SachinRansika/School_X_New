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

function renderVariables(content){
    content.innerHTML = 
    `
<h1>PHP Variables</h1>

<h3>What Are Variables?</h3>
<p>
Variables are used to store information in a program. In PHP, every variable starts with the dollar sign $.
</p>

<h3>Creating Variables</h3>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
               &lt;?php
                      $name = "John";
                      $age = 20;
                      
                      echo $name;
                      echo $age;
               ?&gt;
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
        </form>

<h3>Variable Naming Rules</h3>
<ul>
    <li>A variable must start with $.</li>
    <li>A variable name must start with a letter or underscore after $.</li>
    <li>A variable name cannot start with a number.</li>
    <li>Variable names are case-sensitive.</li>
    <li>Variable names cannot contain spaces.</li>
</ul>

<h3>PHP Variables Example</h3>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
               &lt;?php
                    $studentName = "Kamal";
                    $course = "Web Development";
                    
                    echo $studentName;
                    echo $course;
               ?&gt;
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
        </form>



    `;
}

function renderDataTypes(content){
    content.innerHTML = 
    `
<h1>PHP Data Types</h1>

<h3>What Are Data Types?</h3>
<p>
A data type defines the kind of value stored in a variable.<br>
PHP supports several data types.<br>
</p>

<h3>Main PHP Data Types</h3>
<ul>
    <li>String - Stores text.</li>
    <li>Integer - Stores whole numbers.</li>
    <li>Float - Stores decimal numbers.</li>
    <li>Boolean - Stores TRUE or FALSE.</li>
    <li>Array - Stores multiple values.</li>
    <li>Object - Stores data and methods.</li>
    <li>NULL - Represents a variable with no value.</li>
</ul>

<h3>Example</h3>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
               &lt;?php
                      $name = "SchoolX";
                      $age = 18;
                      $price = 99.50;
                      $isActive = true;
                      
                      var_dump($name);
                      var_dump($age);
                      var_dump($price);
                      var_dump($isActive);
               ?&gt;
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
        </form>
    `;
}

function renderStrings(content){
    content.innerHTML = 
    `
<h1>PHP Strings</h1>

<h3>What Is a String?</h3>
<p>
A string is a sequence of characters used to represent text.<br>
Strings can contain letters, numbers, spaces, and special characters.<br>
</p>

<h3>Creating Strings</h3>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
               &lt;?php
                    $name = "SchoolX";
                    $message = 'Welcome to PHP';
                    
                    echo $name;
                    echo $message;
               ?&gt;
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
        </form>

<h3>String Functions</h3>
<p>PHP provides built-in functions for working with strings.</p>
<ul>
    <li>strlen() – Returns the length of a string.</li>
    <li>str_word_count() – Counts the words in a string.</li>
    <li>strrev() – Reverses a string.</li>
    <li>strtoupper() – Converts text to uppercase.</li>
    <li>strtolower() – Converts text to lowercase.</li>
    <li>str_replace() – Replaces text within a string.</li>
</ul>

<h3>Example</h3>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
               &lt;?php
                    $text = "Learn PHP with SchoolX";
                    
                    echo strlen($text);
                    echo strtoupper($text);
               ?&gt;
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
        </form>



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
      renderDataTypes(content);
    }else if (module === 'strings') {
      renderStrings(content);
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