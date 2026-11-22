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


function renderTypes(content){
    content.innerHTML =

    `
    <h1> JavaScript Data Types </h1></br>

    <p> A data type tells JavaScript what kind of value a variable holds. A name is text, an age is a number, and a yes/no answer is true or false. JavaScript treats each kind differently. <p>

    </br>

    <h3> The Main Data Types </h3>

    <ul>

       <li><b> String </b> - text that written inside quotes </li>
       <li><b> Number </b> - whole numbers and decimal numbers </li>
       <li><b> Boolean </b> - true or false </li>
       <li><b> Array </b> - a list of values </li>
       <li><b> Object </b> - a collection of named values </li>
       <li><b>  Undefined </b> - a variable that has no value yet </li>
       <li> <b> Null </b> - a variable that has no value at all </li>

       </ul> 

       <br>


       <h3>Strings</h3><br>

<p>A string is text. Write it inside double quotes or single quotes.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode" rows="10" cols="50">
let firstName = "Nimal";
let lastName = 'Perera';

document.getElementById("result").innerHTML = firstName + " " + lastName;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>Both quote styles work. Just end the string with the same quote you started with.</p><br>



<h3>Numbers</h3><br>

<p>Numbers are written without quotes. They can be whole numbers or have decimals.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode2" rows="10" cols="50">
let age = 20;
let height = 5.8;

document.getElementById("result").innerHTML = age + height;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>JavaScript adds the two numbers together and shows 25.8.</p><br>

<h3>Numbers vs Strings</h3><br>

<p>A number in quotes is a string, not a number. This changes how the + sign works:</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode3" rows="10" cols="50">
let a = 10;
let b = "10";

document.getElementById("result").innerHTML = (a + a) + " and " + (b + b);
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>With numbers, + adds them and gives 20. With strings, + joins them and gives 1010.</p><br>




<h3>Booleans</h3><br>

<p>A boolean has only two possible values: true or false. Booleans are written without quotes and are used in conditions, which you will learn later.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode4" rows="10" cols="50">
let isStudent = true;
let isLoggedIn = false;

document.getElementById("result").innerHTML = isStudent + " and " + isLoggedIn;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>


<h3>Arrays and Objects</h3><br>

<p>An array stores a list of values inside square brackets. An object stores named values inside curly brackets.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode5" rows="10" cols="50">
let fruits = ["Apple", "Banana", "Mango"];
let student = { name: "Kamal", age: 18 };

document.getElementById("result").innerHTML = fruits[0] + " and " + student.name;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>fruits[0] gets the first item of the array. student.name gets the name from the object. You will study both in their own lessons.</p><br>

<h3>Finding a Data Type with typeof</h3><br>

<p>The typeof operator tells you what type a value is.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode6" rows="10" cols="50">
let text = "Hello";
let num = 25;
let flag = true;

document.getElementById("result").innerHTML =
    typeof text + ", " + typeof num + ", " + typeof flag;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>The result is string, number, boolean.</p><br>




<h3>Undefined and Null</h3><br>

<p>A variable that is created without a value is <b>undefined</b>. <b>null</b> is a value you set yourself to say "there is nothing here".</p><br>

<h3>What's Next?</h3><br>

<p>In the next lesson, you will learn about operators, which let you calculate and compare values. Click <b>Operators</b> in the menu on the left once it is added.</p>

`
}


function rendereOperators (content){
    content.innerHTML =
    `

    <h1> JavaScript Operators </h1></br>
    
    <p>Operators are symbols that perform actions on values. You already used some of them, such as + to add numbers or join text. In this lesson you will learn the most important ones.</p><br>

    <h3>Types of Operators</h3><br>

    <ul>
      
       <li><b>Arithmetic</b> - do calculations (+, -, *, /, %)</li>
       <li><b>Assignment</b> - store or update a value in a variable (=, +=, -=)</li>
       <li><b>Comparison</b> - compare two values (==, ===, !=, &gt;, &lt;)</li>
       <li><b>Logical</b> - combine conditions (&amp;&amp;, ||, !)</li>

    </ul>

    <br>




    <h3>Arithmetic Operators</h3><br>

<ul>

    <li><b>+</b> addition</li>
    <li><b>-</b> subtraction</li>
    <li><b>*</b> multiplication</li>
    <li><b>/</b> division</li>
    <li><b>%</b> remainder (what is left after dividing)</li>
</ul>

<br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode" rows="10" cols="50">
let a = 12;
let b = 5;

document.getElementById("result").innerHTML =
    "Sum: " + (a + b) + "<br>" +
    "Difference: " + (a - b) + "<br>" +
    "Product: " + (a * b) + "<br>" +
    "Division: " + (a / b) + "<br>" +
    "Remainder: " + (a % b);
    </textarea>
    
    <br>

    <button type="submit" name="runJs">Run</button>
</form><br>

<p>12 divided by 5 is 2 with 2 left over, so the remainder is 2. The remainder operator is often used to check if a number is even or odd.</p><br>



<h3>Assignment Operators</h3><br>

<p>The = sign does not mean "equal to" here. It means "store the value on the right in the variable on the left". Shortcuts like += change a variable using its own value.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode2" rows="10" cols="50">
let score = 10;

score += 5;
score -= 3;

document.getElementById("result").innerHTML = "Score: " + score;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form>

<br>

<p>score += 5 means "add 5 to score", which makes 15. Then score -= 3 makes 12.</p><br>



<h3>Comparison Operators</h3><br>

<p>Comparison operators compare two values and give a boolean result, either true or false.</p><br>

<ul>

    <li><b>==</b> equal in value</li>
    <li><b>===</b> equal in value and type</li>
    <li><b>!=</b> not equal</li>
    <li><b>&gt;</b> greater than</li>
    <li><b>&lt;</b> less than</li>
    <li><b>&gt;=</b> greater than or equal to</li>
    <li><b>&lt;=</b> less than or equal to</li>

    </ul>

<br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode3" rows="10" cols="50">
let x = 5;

document.getElementById("result").innerHTML =
    "x > 3: " + (x > 3) + "<br>" +
    "x == '5': " + (x == "5") + "<br>" +
    "x === '5': " + (x === "5");
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form>

<br>

<p>The number 5 and the text "5" have the same value, so == gives true. They are different types, so === gives false. Using === is safer because it avoids surprises.</p><br>



<h3>Logical Operators</h3><br>

<p>Logical operators combine true/false results.</p><br>

<ul>
    <li><b>&amp;&amp;</b> AND - true only if both sides are true</li>
    <li><b>||</b> OR - true if at least one side is true</li>
    <li><b>!</b> NOT - turns true into false and false into true</li>
</ul><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode4" rows="10" cols="50">
let age = 20;
let hasId = false;

document.getElementById("result").innerHTML =
    "AND: " + (age >= 18 && hasId) + "<br>" +
    "OR: " + (age >= 18 || hasId) + "<br>" +
    "NOT: " + (!hasId);
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>The person is over 18 but has no ID. AND gives false because one side is false. OR gives true because one side is true. NOT turns false into true.</p><br>

<h3>Joining Text with +</h3><br>

<p>When the + sign is used with text, it joins the pieces together instead of adding. You saw this in earlier lessons, for example "Hello " + "World" gives Hello World.</p><br>

<h3>What's Next?</h3><br>

<p>In the next lesson, you will use these comparison and logical operators to make decisions in your code. Click <b>Conditions</b> in the menu on the left once it is added.</p>

   
`
}





function  renderConditions(content){
    content.innerHTML = 

`
<h1>JavaScript Conditions</h1><br>

<p>Conditions let your program make decisions. The code checks if something is true or false, and then chooses what to do. For example: if the user is 18 or older, allow entry, otherwise do not.</p><br>

<h3>Conditional Statements</h3><br>

<ul>
    <li><b>if</b> - runs code only if a condition is true</li>
    <li><b>else</b> - runs code if the condition is false</li>
    <li><b>else if</b> - checks another condition if the first one is false</li>
    <li><b>switch</b> - chooses one of many blocks of code</li>
</ul>

<br>

<h3>The if Statement</h3><br>

<p>Write the condition inside round brackets. The code inside the curly brackets runs only when the condition is true.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode" rows="10" cols="50">
let age = 20;

if (age >= 18) {
    document.getElementById("result").innerHTML = "You are an adult.";
}
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form>

<br>

<p>The condition age &gt;= 18 is true, so the message is shown. Change age to 15 and run it again. Nothing is shown, because the condition is false.</p><br>

<h3>The else Statement</h3><br>

<p>Use else to run different code when the condition is false.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode2" rows="10" cols="50">
let marks = 40;

if (marks >= 50) {
    document.getElementById("result").innerHTML = "Pass";
} else {
    document.getElementById("result").innerHTML = "Fail";
}
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form>
<br>

<p>Only one of the two blocks runs. Since 40 is less than 50, the else block runs and shows Fail.</p><br>

<h3>The else if Statement</h3><br>

<p>Use else if when you have more than two choices. JavaScript checks the conditions from top to bottom and runs the first one that is true.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode3" rows="10" cols="50">
let score = 72;
let grade;

if (score >= 75) {
    grade = "A";
} else if (score >= 65) {
    grade = "B";
} else if (score >= 50) {
    grade = "C";
} else {
    grade = "F";
}

document.getElementById("result").innerHTML = "Grade: " + grade;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form>

<br>

<p>72 is not 75 or more, but it is 65 or more, so the grade is B. The remaining conditions are skipped.</p><br>

<h3>Using Logical Operators</h3><br>

<p>You can combine conditions with the logical operators from the last lesson: &amp;&amp; (AND), || (OR) and ! (NOT).</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode4" rows="10" cols="50">
let age = 20;
let hasTicket = true;

if (age >= 18 && hasTicket) {
    document.getElementById("result").innerHTML = "Entry allowed";
} else {
    document.getElementById("result").innerHTML = "Entry denied";
}
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form>

<br>

<p>Both conditions must be true for entry. Change hasTicket to false and see what happens.</p><br>

<h3>The switch Statement</h3><br>

<p>When you compare one value against many fixed options, switch is shorter than a long chain of else if. The break keyword stops JavaScript from running the next case, and default runs when nothing matches.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode5" rows="10" cols="50">
let day = 3;
let dayName;

switch (day) {
    case 1:
        dayName = "Monday";
        break;
    case 2:
        dayName = "Tuesday";
        break;
    case 3:
        dayName = "Wednesday";
        break;
    default:
        dayName = "Unknown day";
}

document.getElementById("result").innerHTML = dayName;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form>

<br>

<p>The value of day is 3, so the case 3 block runs and shows Wednesday. Try changing day to 7.</p><br>

<h3>Common Mistakes</h3><br>

<ul>
    <li>Using = instead of === inside a condition. A single = stores a value, it does not compare.</li>
    <li>Forgetting the curly brackets or the round brackets around the condition.</li>
    <li>Forgetting break in a switch statement, which makes the next case run too.</li>
</ul>

<br>

<h3>What's Next?</h3><br>

<p>In the next lesson, you will learn about loops, which repeat code many times. Click <b>Loops</b> in the menu on the left once it is added.</p>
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

    else if (module === 'types') {
        renderTypes(content);
    }

    else if (module === 'operators') {
        renderOperators(content);
    }

    else if (module === 'conditions') {
        renderCond(content);
    }


    


  });
});


const content = document.getElementById('portalContent');
renderHome(content);