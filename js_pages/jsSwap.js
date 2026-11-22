function  renderHome(content){
    content.innerHTML = 
    `
        <h1>Welcome to the JavaScript Tutorial</h1><br>

        <p>JavaScript is the language that makes websites interactive. In this tutorial you will learn it step by step, with examples you can run yourself.</p><br>

        <h3>What is JavaScript?</h3><br>

        <p>JavaScript is a programming language used to make webpages interactive and dynamic. It runs inside your browser, so you do not need to install anything to start learning it.</p><br>

        <p>Every time you click a button, see a popup message, or watch a menu open on a website, JavaScript is usually doing the work.</p><br>

        <h3>HTML, CSS and JavaScript Together</h3><br>

        <ul>
            <li><b>HTML</b> - the content and structure (headings, paragraphs, buttons)</li>
            <li><b>CSS</b> - the design (colors, fonts, layout)</li>
            <li><b>JavaScript</b> - the behavior (what happens when you click or type)</li>
        </ul><br>

        <h3>Why Learn JavaScript?</h3><br>

        <p>JavaScript helps you to:</p>

        <ul>
            <li>Display messages and alerts</li>
            <li>Change HTML content</li>
            <li>Change CSS styles</li>
            <li>Respond to button clicks</li>
            <li>Validate form inputs</li>
            <li>Create interactive websites</li>
        </ul><br>

        <h3>What You Will Learn</h3><br>

        <ul>
            <li>What JavaScript is and how to write it</li>
            <li>Variables and data types</li>
            <li>Operators, conditions and loops</li>
            <li>Functions, arrays and objects</li>
            <li>Events and changing HTML on a page</li>
        </ul><br>

        <h3>How to Use This Tutorial</h3><br>

        <p>Pick a lesson from the menu on the left. Each lesson has an example. Press Run to see the result, then change the code and run it again. Practising like this is the fastest way to learn.</p><br>

        <h3>What's Next?</h3><br>

        <p>Click <b>Syntax</b> in the menu on the left to learn the basic rules for writing JavaScript code.</p>

<br>

<br>

`;
}

function  renderSyn(content){
    content.innerHTML = 

`
<h1>JavaScript Syntax</h1><br>

<p>JavaScript syntax is the set of rules for writing JavaScript programs. Just like English has grammar rules, JavaScript has rules about how code must be written. If you break a rule, the browser will not understand your code.</p><br>

<h3>JavaScript Statements</h3><br>

<p>A JavaScript statement is an instruction executed by the browser. A program is a list of statements, and the browser runs them one by one, from top to bottom.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode" rows="10" cols="50">
let name = "SchoolX";
let age = 20;

document.getElementById("result").innerHTML = name + " is " + age;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>The let keyword creates a variable. This example has three statements, and each one ends with a semicolon.</p><br>

<h3>Semicolons</h3><br>

<p>A semicolon (;) marks the end of a statement. JavaScript can sometimes work without them, but it is a good habit to always write them.</p><br>

<h3>JavaScript is Case Sensitive</h3><br>

<p>Uppercase and lowercase letters are different. The names <b>myName</b> and <b>myname</b> are two different variables.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode2" rows="10" cols="50">
let myName = "Nimal";
let myname = "Kamal";

document.getElementById("result").innerHTML = myName + " and " + myname;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>Both variables exist at the same time because the letter N is written differently.</p><br>

<h3>JavaScript Comments</h3><br>

<p>Comments are notes for people reading the code. The browser ignores them.</p>

<ul>
    <li><b>//</b> - a single-line comment</li>
    <li><b>/* ... */</b> - a comment that can cover many lines</li>
</ul><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode3" rows="10" cols="50">
// This line is a comment and is ignored
let price = 500;

/* This comment
   covers two lines */
document.getElementById("result").innerHTML = price;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>Only the value of price is shown. The comments do nothing.</p><br>

<h3>Naming Variables</h3><br>

<p>Variable names must follow these rules:</p>

<ul>
    <li>They can contain letters, digits, underscores (_) and dollar signs ($)</li>
    <li>They must start with a letter, an underscore or a dollar sign, not a digit</li>
    <li>They cannot be reserved words such as let, const or function</li>
</ul><br>

<p>A common style is <b>camelCase</b>: the first word is lowercase and every next word starts with a capital letter, for example <b>firstName</b> or <b>totalPrice</b>.</p><br>

<h3>Spaces</h3><br>

<p>JavaScript ignores extra spaces and blank lines. These two lines do the same thing, but the second one is easier to read:</p>

<ul>
    <li>let total=5+3;</li>
    <li>let total = 5 + 3;</li>
</ul><br>

<h3>What's Next?</h3><br>

<p>In the next lesson, you will learn more about variables. Click <b>Variables</b> in the menu on the left.</p>
`;
}


function  renderVars(content){
    content.innerHTML = 

`
<h1>JavaScript Variables</h1><br>

<p>Variables are containers for storing data values. You give the container a name, put a value inside it, and then use the name whenever you need the value.</p><br>

<h3>Declaring a Variable</h3><br>

<p>JavaScript has two main keywords for creating variables:</p>

<ul>
    <li><b>let</b> - creates a variable whose value can change later</li>
    <li><b>const</b> - creates a variable whose value cannot change</li>
</ul><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode" rows="10" cols="50">
let city = "Colombo";
const country = "Sri Lanka";

document.getElementById("result").innerHTML = city + ", " + country;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>The text inside the quotes is the value. The + sign joins the values together.</p><br>

<h3>Changing a Variable</h3><br>

<p>A variable created with let can get a new value at any time. Use the name and an equals sign, without writing let again.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode2" rows="10" cols="50">
let score = 10;
score = 25;

document.getElementById("result").innerHTML = "Score: " + score;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>The score starts as 10, then changes to 25. Only the latest value is shown.</p><br>

<h3>When to Use const</h3><br>

<p>Use const for values that should never change, such as a tax rate or a website name. If you try to change a const variable, JavaScript shows an error. A good habit is to use const by default and use let only when the value needs to change.</p><br>

<h3>Using Variables in Calculations</h3><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode3" rows="10" cols="50">
let price = 500;
let quantity = 3;
let total = price * quantity;

document.getElementById("result").innerHTML = "Total: " + total;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>The * sign multiplies two numbers. The result is stored in a new variable called total.</p><br>

<h3>The var Keyword</h3><br>

<p>Older JavaScript code uses the keyword <b>var</b> to create variables. It still works, but let and const are safer, so use them in new code.</p><br>

<h3>What's Next?</h3><br>

<p>In the next lesson, you will learn about data types. Click <b>Data Types</b> in the menu on the left once it is added.</p>
`;
}






document.querySelectorAll('.linkc').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const module = link.dataset.module;
    const content = document.getElementById('portalContent');


    

  

    if (module === 'home') {
       renderHome(content);
      
    } 
 
    else if (module === 'syn') {
       renderSyn(content);
    }

    else if (module === 'vars') {
       renderVars(content);
    }
    

    


  });
});


const content = document.getElementById('portalContent');
renderHome(content);