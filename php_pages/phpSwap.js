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
                    <!DOCTYPE html>
                    <html>
                    <body>
                    
                    <h1>Welcome to SchoolX</h1>
                    
                    <?php
                    echo "Hello, World!";
                    ?>
                    
                    </body>
                    </html>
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
                    <?php
                    echo "Welcome to PHP!";
                    ?>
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
                    <?php
                    // This is a single-line comment
                    echo "Hello!";
                    ?>
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
        </form>

<h4>Multi-line comments</h4>
<p>Used to write longer explanations.</p>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
                    <?php
                    /*
                    This is a multi-line comment.
                    It can contain several lines.
                    */
                    echo "Welcome!";
                    ?>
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
                    <?php
                      $name = "John";
                      $age = 20;
                      
                      echo $name;
                      echo $age;
                      ?>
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
                    <?php
                    $studentName = "Kamal";
                    $course = "Web Development";
                    
                    echo $studentName;
                    echo $course;
                    ?>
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
                    <?php
                      $name = "SchoolX";
                      $age = 18;
                      $price = 99.50;
                      $isActive = true;
                      
                      var_dump($name);
                      var_dump($age);
                      var_dump($price);
                      var_dump($isActive);
                      ?>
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
                    <?php
                    $name = "SchoolX";
                    $message = 'Welcome to PHP';
                    
                    echo $name;
                    echo $message;
                    ?>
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
                    <?php
                    $text = "Learn PHP with SchoolX";
                    
                    echo strlen($text);
                    echo strtoupper($text);
                    ?>
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
        </form>



    `;
}

function renderNumbers(content){
    content.innerHTML = 
    `
<h1>PHP Numbers</h1>

<h3>PHP Numbers</h3>
<p>
Numbers are used to perform mathematical calculations in PHP.<br>
PHP mainly supports two numerical types:<br>
</p>
<ul>
    <li>Integers</li>
    <li>Floating-point numbers</li>
</ul>

<h3>Integer Example</h3>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
                    <?php
                    $x = 100;
                    $y = 50;
                    
                    echo $x + $y;
                    ?>
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
        </form>

<h3>Float Example</h3>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
                    <?php
                    $price = 25.50;
                    $tax = 5.25;
                    
                    echo $price + $tax;
                    ?>
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
        </form>

<h3>Mathematical Functions</h3>
<p>PHP provides mathematical functions such as abs(), round(), sqrt(), max(), and min().</p>

    `;
}

function renderTypeCasting(content){
    content.innerHTML = 
    `
<h1>PHP Type Casting</h1>

<h3>What Is Type Casting?</h3>
<p>
Type casting means converting a value from one data type into another.<br>
PHP allows developers to convert values into different types when necessary.<br>
</p>

<h3>Common Type Casts</h3>
<ul>
    <li>(string) – Converts to a string.</li>
    <li>(int) – Converts to an integer.</li>
    <li>(float) – Converts to a float.</li>
    <li>(bool) – Converts to a Boolean.</li>
    <li>(array) – Converts to an array.</li>
</ul>

<h3>Example</h3>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
                    <?php
                    $number = "100";
                    
                    $convertedNumber = (int)$number;
                    
                    var_dump($convertedNumber);
                    ?>
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
        </form>
    `;
}

function renderContants(content){
    content.innerHTML = 
    `
<h1>PHP Constants</h1>

<h3>What Is a Constant?</h3>
<p>
A constant is an identifier for a value that cannot be changed after it has been defined.<br>
Constants are useful for storing fixed information such as application names and configuration values.<br>
</p>

<h3>Creating Constants</h3>
<p>PHP provides the define() function and the const keyword to create constants.</p>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
                    <?php
                    define("SITE_NAME", "SchoolX");
                    
                    echo SITE_NAME;
                    ?>
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
        </form>

<h3>Important Points</h3>
<ul>
    <li>Constants do not use the $ symbol.</li>
    <li>Constants cannot be changed after definition.</li>
    <li>Constants are useful for fixed values.</li>
</ul>

    `;
}

function renderOperators(content){
    content.innerHTML = 
    `
<h1>PHP Operators</h1>

<h3>What Are Operators?</h3>
<p>
Operators are symbols used to perform operations on variables and values.
</p>

<h3>Types of PHP Operators</h3>
<ul>
    <li>Arithmetic operators</li>
    <li>Assignment operators</li>
    <li>Comparison operators</li>
    <li>Increment and decrement operators</li>
    <li>Logical operators</li>
    <li>String operators</li>
    <li>Conditional operators></li>
</ul>

<h3>Arithmetic Operators</h3>
<p>Arithmetic operators are used to perform mathematical calculations.</p>

<table>
    <tr align="center">
        <th>Operator</th>
        <th>Description</th>
    </tr>
    <tr align="center">
        <td>+</td>
        <td>Addition</td>
    </tr>
    <tr align="center">
        <td>-</td>
        <td>Subtraction</td>
    </tr>
    <tr align="center">
        <td>*</td>
        <td>Multiplication</td>
    </tr>
    <tr align="center" >
        <td>/</td>
        <td>Division</td>
    </tr>
    <tr align="center">
        <td>%</td>
        <td>Modulus</td>
    </tr>
    <tr align="center">
        <td>**</td>
        <td>Exponentiation</td>
    </tr>
</table>

<h3>Example</h3>
<p>PHP provides the define() function and the const keyword to create constants.</p>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
                    <?php
                    $a = 20;
                    $b = 10;
                    
                    echo $a + $b;
                    echo $a - $b;
                    echo $a * $b;
                    ?>
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
        </form>



    `;
}

function renderIfElse(content){
    content.innerHTML = 
    `
<h1>PHP If...Else Statements</h1>

<h3>What Are Conditional Statements?</h3>
<p>
Conditional statements allow a program to make decisions based on conditions.<br>
PHP executes different blocks of code depending on whether a condition is true or false.<br>
</p>

<h3>Types of Conditional Statements</h3>
<ul>
    <li>if</li>
    <li>if...else</li>
    <li>if...elseif...else</li>
</ul>

<h3>Example</h3>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
                    <?php
                    $age = 18;
                    
                    if ($age >= 18) {
                        echo "You are an adult.";
                    } else {
                        echo "You are not an adult.";
                    }
                    ?>
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
        </form>



    `;
}

function renderSwitch(content){
    content.innerHTML = 
    `
<h1>PHP Switch Statement</h1>

<h3>What Is a Switch Statement?</h3>
<p>
The switch statement is used when a program needs to choose between multiple possible conditions.<br>
It compares an expression with different case values.<br>
</p>

<h3>Example</h3>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
                    <?php
                        $day = "Monday";
                        
                        switch ($day) {
                            case "Monday":
                                echo "Start of the week";
                                break;
                        
                            case "Friday":
                                echo "End of the working week";
                                break;
                        
                            default:
                                echo "Another day";
                        }
                    ?>
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
        </form>



    `;
}

function renderLoops(content){
    content.innerHTML = 
    `
<h1>PHP Loops</h1>

<h3>What Are Loops?</h3>
<p>
Loops are used to execute a block of code repeatedly while a condition is satisfied.
</p>

<h3>Types of PHP Loops</h3>
<ul>
    <li>while loop</li>
    <li>do...while loop/li>
    <li>for loop</li>
    <li>foreach loop</li>
</ul>

<h3>For Loop Example</h3>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
                    <?php
                    for ($i = 1; $i <= 5; $i++) {
                        echo $i;
                    }
                    ?>
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
        </form>

<h3>While Loop Example</h3>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
                    <?php
                    $i = 1;
                    
                    while ($i <= 5) {
                        echo $i;
                        $i++;
                    }
                    ?>
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
        </form>

    `;
}

function renderFunctions(content){
    content.innerHTML = 
    `
<h1>PHP Functions</h1>

<h3>What Is a Function?</h3>
<p>
A function is a reusable block of code that performs a specific task.<br>
Functions help developers organize programs and avoid repeating the same code.
</p>

<h3>Creating a Function</h3>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
                    <?php
                    function greeting() {
                        echo "Welcome to SchoolX!";
                    }
                    
                    greeting();
                    ?>
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
        </form>

<h3>Function Parameters</h3>
<p>Parameters allow information to be passed into a function.</p>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
                    <?php
                    function greet($name) {
                        echo "Hello " . $name;
                    }
                    
                    greet("John");
                    ?>
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
        </form>

    `;
}

function renderArrays(content){
    content.innerHTML = 
    `
<h1>PHP Arrays</h1>

<h3>What Is an Array?</h3>
<p>
An array is a variable that can store multiple values under a single name.<br>
PHP supports three main types of arrays.
</p>

<h3>Indexed Arrays</h3>
<p>Indexed arrays use numerical indexes to identify values.</p>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
                    <?php
                    $fruits = array("Apple", "Banana", "Orange");
                    
                    echo $fruits[0];
                    ?>
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
        </form>

<h3>Associative Arrays</h3>
<p>Associative arrays use named keys.</p>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
                    <?php
                    $student = array(
                        "name" => "John",
                        "age" => 20
                    );
                    
                    echo $student["name"];
                    ?>
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
            </form>

<h3>Multidimensional Arrays</h3>
<p>
Multidimensional arrays contain one or more arrays inside another array.<br>
They are useful for storing structured information.
</p>
    `;
}

function renderArraySorting(content){
    content.innerHTML = 
    `
<h1>PHP Array Sorting</h1>

<h3>What Is Array Sorting?</h3>
<p>
Array sorting means arranging array elements in a particular order.<br>
PHP provides built-in functions to sort arrays.
</p>

<h3>Common Sorting Functions</h3>
<ul>
    <li>sort() – Sorts an indexed array in ascending order.</li>
    <li>rsort() – Sorts an indexed array in descending order.</li>
    <li>asort() – Sorts an associative array by value in ascending order.</li>
    <li>arsort() – Sorts an associative array by value in descending order.</li>
    <li>ksort() – Sorts an associative array by key in ascending order.</li>
    <li>krsort() – Sorts an associative array by key in descending order.</li>
</ul>


    `;
}

function renderSuperglobals(content){
    content.innerHTML = 
    `
<h1>PHP Superglobals</h1>

<h3>What Are Superglobals?</h3>
<p>
Superglobals are built-in PHP variables that are available throughout a PHP script.<br>
They provide access to information from different parts of a web application.
</p>

<h3>Common Superglobals</h3>
<ul>
    <li>$_GET</li>
    <li>$_POST</li>
    <li>$_REQUEST</li>
    <li>$_SERVER</li>
    <li>$_SESSION</li>
    <li>$_COOKIE</li>
    <li>$_FILES</li>
    <li>$_ENV</li>
    <li>$GLOBALS</li>
</ul>

<h3>Example</h3>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
                    <?php
                    $name = "SchoolX";
                    
                    function showName() {
                        global $name;
                        echo $name;
                    }
                    
                    showName();
                    ?>
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
        </form>

    `;
}

function renderRegularExpressions(content){
    content.innerHTML = 
    `
<h1>PHP Regular Expressions</h1>

<h3>What Are Regular Expressions?</h3>
<p>
Regular expressions are patterns used to search, match, and replace text.<br>
They are useful for checking whether text follows a specific format.
</p>

<h3>Common PHP Regex Functions</h3>
<ul>
    <li>preg_match()</li>
    <li>preg_match_all()</li>
    <li>preg_replace()</li>
    
</ul>

<h3>Example</h3>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
                    <?php
                    $text = "Welcome to SchoolX";
                    
                    if (preg_match("/SchoolX/", $text)) {
                        echo "Text found!";
                    }
                    ?>
            </textarea>
            <br>
            <button type="submit" name="runPhp">Run PHP</button>
        </form>

    `;
}

function renderForms(content){
    content.innerHTML = 
    `
<h1>PHP Forms</h1>

<h3>What Are PHP Forms?</h3>
<p>
HTML forms allow users to enter information and submit it to a server.<br>
PHP can receive and process the submitted information.
</p>

<h3>GET Method</h3>
<p>
The GET method sends form information through the URL. It is suitable for non-sensitive information and search requests.
</p>

<h3>POST Method</h3>
<p>
The POST method sends form information in the HTTP request body. It is commonly used for registration and login forms.
</p>

<h3>Example</h3>
        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="phpcode" rows="10" cols="50">
                    <form method="post" action="">
                    Name:
                    <input type="text" name="username">
                    
                    <input type="submit" value="Submit">
                    </form>
                    
                    <?php
                    if ($_SERVER["REQUEST_METHOD"] == "POST") {
                        $name = htmlspecialchars($_POST["username"]);
                        echo "Welcome " . $name;
                    }
                    ?>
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
      renderNumbers(content);
    }else if (module === 'type_casting') {
      renderTypeCasting(content);
    }else if (module === 'constants') {
      renderContants(content);
    } else if (module === 'operators') {
      renderOperators(content);
    } else if (module === 'if_else') {
      renderIfElse(content);
    }else if (module === 'switch') {
      renderSwitch(content);
    }else if (module === 'loops') {
      renderLoops(content);
    }else if (module === 'functions') {
      renderFunctions(content);
    }else if (module === 'arrays') {
      renderArrays(content);
    }else if (module === 'array_sorting') {
      renderArraySorting(content);
    }else if (module === 'superglobals') {
      renderSuperglobals(content);
    }else if (module === 'regular_expressions') {
      renderRegularExpressions(content);
    }else if (module === 'forms') {
      renderForms(content);
    }

     
  });
 
});

 const content = document.getElementById('portalContent');

     renderHome(content);



