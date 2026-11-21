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





document.querySelectorAll('.linkc').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const module = link.dataset.module;
    const content = document.getElementById('portalContent');


    

  

    if (module === 'home') {
       renderHome(content);
      
    } 
    else if (module === 'intro') {
       renderIntro(content);
      
    } 
    else if (module === 'syn') {
       renderSyn(content);
    }
  });
});


const content = document.getElementById('portalContent');
renderHome(content);