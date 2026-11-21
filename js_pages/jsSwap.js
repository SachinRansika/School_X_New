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

function  renderIntro(content){
    content.innerHTML = 
  `
  <h1>Introduction to JavaScript</h1><br>

<p>JavaScript is a programming language used to make webpages interactive and dynamic.</p><br>

<p>HTML creates the structure of a webpage, CSS styles the webpage, and JavaScript adds functionality.</p><br>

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

<h3>Your First JavaScript Example</h3><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode" rows="10" cols="50">
alert("Hello, World!");
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>This example displays a popup message saying Hello, World!</p>
  `;
}

function  renderSyn(content){
    content.innerHTML = 

`
<h1>JavaScript Syntax</h1><br>

<p>JavaScript syntax refers to the rules used to write JavaScript programs.</p><br>

<h3>JavaScript Statements</h3><br>

<p>A JavaScript statement is an instruction executed by the browser.</p><br>

<h3>Example</h3><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode" rows="10" cols="50">
let name = "SchoolX";
let age = 20;

console.log(name);
console.log(age);
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>The let keyword declares variables. The console.log() method displays values in the browser console.</p>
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