function  renderHome(content){
    content.innerHTML = 
    `
        <h2>Welcome to Java Script page</h2>

        
        <form action="../output.php" method="post" target="_blank">
            <textarea name="jscode" rows="10" cols="50">
                
                let x = 6;
                let y = 11;
                let total = x+y;
                document.getElementById("result").innerHTML = total;

            </textarea>
            <br>
            <button type="submit" name="runJs">Run JS</button>
        </form>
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