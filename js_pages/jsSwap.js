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





function  renderLoops(content){
    content.innerHTML = 

`
<h1>JavaScript Loops</h1><br>

<p>Loops run the same code many times. Instead of writing the same line 100 times, you write it once and tell JavaScript how many times to repeat it.</p><br>

<h3>Types of Loops</h3><br>

<ul>
    <li><b>for</b> - repeats code a set number of times</li>
    <li><b>while</b> - repeats code as long as a condition is true</li>
    <li><b>do...while</b> - like while, but always runs at least once</li>
</ul><br>

<h3>The for Loop</h3><br>

<p>A for loop has three parts inside the round brackets, separated by semicolons:</p>

<ul>
    <li><b>Start</b> - runs once before the loop begins (let i = 1)</li>
    <li><b>Condition</b> - checked before every round; the loop continues while it is true (i &lt;= 5)</li>
    <li><b>Step</b> - runs after every round (i++ adds 1 to i)</li>
</ul><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode" rows="10" cols="50">
let text = "";

for (let i = 1; i <= 5; i++) {
    text += "Number " + i + "<br>";
}

document.getElementById("result").innerHTML = text;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>The loop starts with i = 1 and repeats while i is 5 or less. Each round adds a line to the text. The text is shown after the loop finishes. Try changing 5 to 10.</p><br>

<h3>The while Loop</h3><br>

<p>A while loop checks the condition first and keeps repeating while it is true. You must change something inside the loop so the condition eventually becomes false.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode2" rows="10" cols="50">
let text = "";
let count = 1;

while (count <= 3) {
    text += "Count: " + count + "<br>";
    count++;
}

document.getElementById("result").innerHTML = text;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>The line count++ adds 1 each round. If you forget it, count never changes, the condition stays true forever, and the page freezes. This is called an infinite loop.</p><br>

<h3>The do...while Loop</h3><br>

<p>A do...while loop runs the code first and checks the condition afterwards. This means the code always runs at least one time.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode3" rows="10" cols="50">
let text = "";
let n = 10;

do {
    text += "n is " + n + "<br>";
    n++;
} while (n < 5);

document.getElementById("result").innerHTML = text;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>The condition n &lt; 5 is false from the start, but the code still runs once before the check. A normal while loop would show nothing here.</p><br>

<h3>Adding Numbers with a Loop</h3><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode4" rows="10" cols="50">
let total = 0;

for (let i = 1; i <= 10; i++) {
    total += i;
}

document.getElementById("result").innerHTML = "Sum of 1 to 10: " + total;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>The variable total starts at 0, and each round adds the current value of i to it. The final answer is 55.</p><br>

<h3>Looping Through an Array</h3><br>

<p>Loops are often used to go through every item in a list. The length of an array tells you how many items it has, and the first item has the position 0.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode5" rows="10" cols="50">
let fruits = ["Apple", "Banana", "Mango"];
let text = "";

for (let i = 0; i < fruits.length; i++) {
    text += fruits[i] + "<br>";
}

document.getElementById("result").innerHTML = text;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>The loop starts at position 0 and stops before position 3, so it shows all three fruits. You will learn more about arrays in a later lesson.</p><br>

<h3>break and continue</h3><br>

<ul>
    <li><b>break</b> - stops the loop completely</li>
    <li><b>continue</b> - skips the rest of the current round and moves to the next one</li>
</ul><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode6" rows="10" cols="50">
let text = "";

for (let i = 1; i <= 10; i++) {
    if (i === 3) {
        continue;
    }
    if (i === 6) {
        break;
    }
    text += i + " ";
}

document.getElementById("result").innerHTML = text;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>The number 3 is skipped because of continue. The loop stops at 6 because of break, so the result is 1 2 4 5.</p><br>

<h3>Common Mistakes</h3><br>

<ul>
    <li>Forgetting to change the variable inside a while loop, which causes an infinite loop.</li>
    <li>Using &lt;= instead of &lt; when going through an array, which goes one position too far.</li>
    <li>Putting a semicolon right after the closing round bracket of the loop.</li>
</ul><br>

<h3>What's Next?</h3><br>

<p>In the next lesson, you will learn about functions, which let you save code and use it again whenever you need it. Click <b>Functions</b> in the menu on the left once it is added.</p>
`;
}





function  renderFuncs(content){
    content.innerHTML = 

`
<h1>JavaScript Functions</h1><br>

<p>A function is a block of code with a name. You write it once, and then you can use it as many times as you want. Functions keep your code short, organized and easy to fix.</p><br>

<h3>Creating and Calling a Function</h3><br>

<p>Use the keyword <b>function</b>, then a name, round brackets and curly brackets. The code inside the curly brackets does not run until you call the function by writing its name followed by round brackets.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode" rows="10" cols="50">
function sayHello() {
    document.getElementById("result").innerHTML = "Hello from a function!";
}

sayHello();
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>The first part creates the function. The last line calls it. If you remove the last line, nothing is shown, because the function never runs.</p><br>

<h3>Parameters</h3><br>

<p>Parameters are variables written inside the round brackets. They let you send different values to the same function. The values you send when calling the function are called arguments.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode2" rows="10" cols="50">
function showMessage(name, age) {
    document.getElementById("result").innerHTML = name + " is " + age + " years old.";
}

showMessage("Nimal", 20);
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>The function has two parameters, name and age. The call sends the values "Nimal" and 20, in the same order. Try calling it with different values.</p><br>

<h3>Return Values</h3><br>

<p>A function can give a value back using the <b>return</b> keyword. You can store the returned value in a variable or use it directly. When JavaScript reaches return, the function stops.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode3" rows="10" cols="50">
function add(a, b) {
    return a + b;
}

let sum = add(5, 7);

document.getElementById("result").innerHTML = "Sum: " + sum;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>The function adds the two numbers and returns 12. The returned value is stored in the variable sum.</p><br>

<h3>Why Use Functions? Reusing Code</h3><br>

<p>The same function can be called again and again with different values.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode4" rows="10" cols="50">
function square(n) {
    return n * n;
}

let text = "";

for (let i = 1; i <= 5; i++) {
    text += i + " squared is " + square(i) + "<br>";
}

document.getElementById("result").innerHTML = text;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>The function is written once and used five times by the loop. If you ever need to change how squaring works, you change it in one place only.</p><br>

<h3>Variable Scope</h3><br>

<p>Scope means where a variable can be used.</p>

<ul>
    <li>A variable created <b>outside</b> a function is global. It can be used anywhere.</li>
    <li>A variable created <b>inside</b> a function is local. It exists only inside that function.</li>
</ul><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode5" rows="10" cols="50">
let outside = "Global variable";

function test() {
    let inside = "Local variable";
    return outside + " and " + inside;
}

document.getElementById("result").innerHTML = test();
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>The function can use both variables. But if you try to use the variable inside from outside the function, JavaScript shows an error, because it does not exist there.</p><br>

<h3>Arrow Functions</h3><br>

<p>Modern JavaScript has a shorter way to write functions, called an arrow function. It uses the arrow symbol =&gt; instead of the word function.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode6" rows="10" cols="50">
const double = (n) => n * 2;

document.getElementById("result").innerHTML = double(8);
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>This does the same job as a normal function that returns n * 2. For short functions, the arrow style is quicker to write. The result is 16.</p><br>

<h3>Common Mistakes</h3><br>

<ul>
    <li>Creating a function but never calling it.</li>
    <li>Forgetting the round brackets when calling it. Writing sayHello without () does not run the function.</li>
    <li>Forgetting return, which makes the result undefined.</li>
    <li>Sending arguments in a different order than the parameters.</li>
</ul><br>

<h3>What's Next?</h3><br>

<p>In the next lesson, you will learn about arrays, which store a list of values in one variable. Click <b>Arrays</b> in the menu on the left once it is added.</p>
`;
}




function  renderArrays(content){
    content.innerHTML = 

`
<h1>JavaScript Arrays</h1><br>

<p>An array is a variable that stores a list of values. Instead of creating a separate variable for every item, you keep them all together in one place, such as a list of names, marks or prices.</p><br>

<h3>Creating an Array</h3><br>

<p>Write the items inside square brackets, separated by commas. Items can be text, numbers, or any other type.</p><br>

<h3>Accessing Items</h3><br>

<p>Every item has a position number, called an index. The index starts at <b>0</b>, not 1. So the first item is at index 0, the second at index 1, and so on.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode" rows="10" cols="50">
let fruits = ["Apple", "Banana", "Mango"];

document.getElementById("result").innerHTML = fruits[0] + ", " + fruits[2];
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>fruits[0] is the first item and fruits[2] is the third item. Try fruits[1] to get Banana.</p><br>

<h3>Changing Items</h3><br>

<p>Use the index to give an item a new value.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode2" rows="10" cols="50">
let fruits = ["Apple", "Banana", "Mango"];

fruits[1] = "Orange";

document.getElementById("result").innerHTML = fruits.join(", ");
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>Banana at index 1 is replaced by Orange. The join() method turns the whole array into one text, with the separator you choose between the items.</p><br>

<h3>Array Length</h3><br>

<p>The <b>length</b> property tells you how many items an array has. The last item is always at the index length - 1.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode3" rows="10" cols="50">
let fruits = ["Apple", "Banana", "Mango", "Grapes"];

document.getElementById("result").innerHTML =
    "Length: " + fruits.length + "<br>" +
    "Last item: " + fruits[fruits.length - 1];
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>There are 4 items, so the last one is at index 3, which is Grapes.</p><br>

<h3>Adding and Removing Items</h3><br>

<ul>
    <li><b>push()</b> - adds an item to the end</li>
    <li><b>pop()</b> - removes the last item</li>
    <li><b>unshift()</b> - adds an item to the start</li>
    <li><b>shift()</b> - removes the first item</li>
</ul><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode4" rows="10" cols="50">
let colors = ["Red", "Green"];

colors.push("Blue");
let text = "After push: " + colors.join(", ") + "<br>";

let removed = colors.pop();
text += "Removed: " + removed + "<br>";
text += "After pop: " + colors.join(", ");

document.getElementById("result").innerHTML = text;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>push() adds Blue to the end. pop() removes the last item and gives it back, so you can store it in a variable.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode5" rows="10" cols="50">
let queue = ["Kamal", "Sunil"];

queue.unshift("Nimal");
let text = "After unshift: " + queue.join(", ") + "<br>";

queue.shift();
text += "After shift: " + queue.join(", ");

document.getElementById("result").innerHTML = text;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>unshift() puts Nimal at the start. shift() removes the first item, which is Nimal again.</p><br>

<h3>Looping Through an Array</h3><br>

<p>Use a for loop to visit every item. This is useful for calculations such as totals and averages.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode6" rows="10" cols="50">
let marks = [70, 80, 90];
let total = 0;

for (let i = 0; i < marks.length; i++) {
    total += marks[i];
}

let average = total / marks.length;

document.getElementById("result").innerHTML =
    "Total: " + total + "<br>" +
    "Average: " + average;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>The loop adds every mark to total. Dividing by the length gives the average.</p><br>

<h3>Searching an Array</h3><br>

<ul>
    <li><b>includes()</b> - checks if an item is in the array (true or false)</li>
    <li><b>indexOf()</b> - gives the position of an item, or -1 if it is not found</li>
</ul><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode7" rows="10" cols="50">
let fruits = ["Apple", "Banana", "Mango"];

document.getElementById("result").innerHTML =
    "Has Banana: " + fruits.includes("Banana") + "<br>" +
    "Position of Mango: " + fruits.indexOf("Mango") + "<br>" +
    "Position of Grapes: " + fruits.indexOf("Grapes");
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>Grapes is not in the array, so indexOf() gives -1.</p><br>

<h3>Sorting an Array</h3><br>

<p>The sort() method puts items in alphabetical order, and reverse() flips the order. Both change the original array.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode8" rows="10" cols="50">
let names = ["Sunil", "Kamal", "Nimal"];

names.sort();
let text = "Sorted: " + names.join(", ") + "<br>";

names.reverse();
text += "Reversed: " + names.join(", ");

document.getElementById("result").innerHTML = text;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>sort() works well for text. For numbers it compares them as text, so 100 can come before 25. You can learn how to sort numbers correctly later.</p><br>

<h3>Common Mistakes</h3><br>

<ul>
    <li>Starting to count from 1 instead of 0.</li>
    <li>Using an index that does not exist, such as fruits[10], which gives undefined.</li>
    <li>Using &lt;= instead of &lt; in a loop over an array, which goes one position too far.</li>
    <li>Forgetting that sort() and reverse() change the original array.</li>
</ul><br>

<h3>What's Next?</h3><br>

<p>In the next lesson, you will learn about objects, which store named values instead of a numbered list. Click <b>Objects</b> in the menu on the left once it is added.</p>
`;
}


function  renderObjs(content){
    content.innerHTML = 

`
<h1>JavaScript Objects</h1><br>

<p>An object stores related information together, using names instead of numbers. A student has a name, an age and a city. Instead of three separate variables, you can keep all three in one object.</p><br>

<h3>Arrays vs Objects</h3><br>

<ul>
    <li>An <b>array</b> is a numbered list: fruits[0], fruits[1]</li>
    <li>An <b>object</b> is a group of named values: student.name, student.age</li>
</ul><br>

<h3>Creating an Object</h3><br>

<p>Write the object inside curly brackets. Each item is a <b>property</b> made of a name and a value, separated by a colon. Properties are separated by commas.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode" rows="10" cols="50">
let student = {
    name: "Kamal",
    age: 18,
    city: "Colombo"
};

document.getElementById("result").innerHTML =
    student.name + " is " + student.age + " years old and lives in " + student.city;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>Use a dot and the property name to get a value, for example student.name.</p><br>

<h3>Accessing Properties</h3><br>

<p>There are two ways to get a value: dot notation (student.name) and bracket notation (student["name"]). Bracket notation is useful when the property name is stored in a variable.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode2" rows="10" cols="50">
let student = { name: "Kamal", age: 18 };
let key = "age";

document.getElementById("result").innerHTML =
    student["name"] + "<br>" +
    student[key];
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>The variable key holds the text "age", so student[key] gives the age. The result is Kamal and 18.</p><br>

<h3>Changing, Adding and Deleting Properties</h3><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode3" rows="10" cols="50">
let car = { brand: "Toyota", year: 2015 };

car.year = 2020;
car.color = "White";
delete car.brand;

document.getElementById("result").innerHTML =
    "Year: " + car.year + "<br>" +
    "Color: " + car.color + "<br>" +
    "Brand: " + car.brand;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>The year is changed, the color is added as a new property, and the brand is deleted. A property that does not exist gives undefined.</p><br>

<h3>Object Methods</h3><br>

<p>A property can hold a function. This is called a method. Inside a method, the keyword <b>this</b> means the object the method belongs to.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode4" rows="10" cols="50">
let person = {
    firstName: "Nimal",
    lastName: "Perera",
    fullName: function () {
        return this.firstName + " " + this.lastName;
    }
};

document.getElementById("result").innerHTML = person.fullName();
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>this.firstName means the firstName of this person. Call a method with round brackets: person.fullName().</p><br>

<h3>Looping Through an Object</h3><br>

<p>Use a for...in loop to visit every property. The loop variable holds the property name, and you use bracket notation to get its value.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode5" rows="10" cols="50">
let book = { title: "JavaScript Basics", pages: 200, price: 1500 };
let text = "";

for (let key in book) {
    text += key + ": " + book[key] + "<br>";
}

document.getElementById("result").innerHTML = text;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>The loop runs three times, once for each property.</p><br>

<h3>An Array of Objects</h3><br>

<p>Real programs often store many objects in one array, such as a list of students. This combines what you learned in the last two lessons.</p><br>

<form action="../output.php" method="post" target="_blank">
    <textarea name="jscode" id="jscode6" rows="10" cols="50">
let students = [
    { name: "Nimal", marks: 70 },
    { name: "Kamal", marks: 85 },
    { name: "Sunil", marks: 90 }
];

let text = "";

for (let i = 0; i < students.length; i++) {
    text += students[i].name + ": " + students[i].marks + "<br>";
}

document.getElementById("result").innerHTML = text;
    </textarea>
    <br>
    <button type="submit" name="runJs">Run</button>
</form><br>

<p>students[i] is one object from the list, and .name or .marks gets a value from it.</p><br>

<h3>Common Mistakes</h3><br>

<ul>
    <li>Using = instead of : between a property name and its value inside the curly brackets.</li>
    <li>Forgetting the comma between properties.</li>
    <li>Using a property name that does not exist, which gives undefined.</li>
    <li>Forgetting the round brackets when calling a method.</li>
</ul><br>

<h3>What's Next?</h3><br>

<p>In the next lesson, you will learn about events, which let your page react when the user clicks or types. Click <b>Events</b> in the menu on the left once it is added.</p>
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

    else if (module === 'loops') {
       renderLoops(content);
    }

    else if (module === 'funcs') {
       renderFuncs(content);
    }

        else if (module === 'arrays') {
       renderArrays(content);
    }

        else if (module === 'objs') {
       renderObjs(content);
    }


    


  });
});


const content = document.getElementById('portalContent');
renderHome(content);