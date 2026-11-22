<?php
session_start();
$loggedIn = isset($_SESSION["useruid"]);

$htmlLink = $loggedIn ? "html_pages/htmlx.php" : "login/login.php";
$cssLink  = $loggedIn ? "css_pages/cssx.php"   : "login/login.php";
$jsLink   = $loggedIn ? "js_pages/jsx.php"     : "login/login.php";
$phpLink  = $loggedIn ? "php_pages/phpx.php"   : "login/login.php";

?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SchoolX - Learn Web Development</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>


<div class="topnav">
    <a href="index.php" id="main"><img src="images/school.png" alt="SchoolX logo" id="hd"></a>
    <?php if ($loggedIn): ?>
        <a href="login/logout_inc.php" class="lgo">Log Out</a>
    <?php else: ?>
        <a href="login/signup.php" class="lgo">Sign Up</a>
        <a href="login/login.php" class="lgo">Login</a>
    <?php endif; ?>
</div>

<div class="content1">
    <img src="images/school.png" alt="schoolX illustration">
    <h1>Learn to Code. Build Your Future.</h1>
    <p>Learn HTML, CSS, JavaScript and PHP with free tutorials, examples and hands-on practice.</p>
    <p>Create a free account to unlock more features</p>

    <div class="features">
        <ul>
            <li>Free HTML, CSS, JavaScript &amp; PHP tutorials</li>
            <li>Try-it-yourself code editor</li>
            <li>Instant side-by-side output</li>
            <li>Safe, sandboxed code runner</li>
        </ul>

        <ul>
        <li>Quizzes for every language</li>
        <li>Instant quiz scoring</li>
        <li>Step-by-step lessons</li>
        <li>Secure login &amp; accounts</li>
        </ul>
    </div>



     <?php if ($loggedIn): ?>
        <p>Welcome to SchoolX.</p>
        
    <?php else: ?>
        <p class="signin">Already a member?<a href="login/login.php">Sign in</a> </p>
    
    
    <?php endif; ?>


</div>

<div class="container">
    <div class="text-section">
        <h2>Learn Web Development</h2>
        <p>Build modern websites from scratch and turn your ideas into real, working websites.</p>
        <p>Learn the fundamentals of HTML, CSS, JavaScript, and PHP through simple lessons, practical examples, and hands-on coding.</p>
        <h3>From Beginner to Web Developer</h3>
        <p>Start with the basics, practice what you learn, complete challenges, and gradually build real websites.</p>
        <h4>Learn → Practice → Build → Become a Developer</h4>
    </div>
    <div class="image-section">
        <img src="images/webt.png" alt="Web development preview">
    </div>    
</div>

<div class="content2" id="languages">
    <div class="whyw">
        <h2>What is web Development</h2>
        <p>Web development is the process of creating websites and web applications. HTML builds the structure, CSS designs the look, javaScript adds interaction and PHP powers the backend.</p>
    </div>

    <h2>All languages</h2>
    <div class="languages">
        <a href="<?= $htmlLink ?>" style="text-decoration: none;">
            <div class="card">
                <img src="images/h.webp" alt="HTML logo">
                <h3>HTML</h3>
                <p>The building blocks of every webpage</p>
            </div>
        </a>

        <a href="<?= $cssLink ?>" style="text-decoration: none;">
            <div class="card">
                <img src="images/c.webp" alt="CSS logo">
                <h3>CSS</h3>
                <p>Style and layout for web pages</p>
            </div>
        </a>

        <a href="<?= $jsLink ?>" style="text-decoration: none;">
            <div class="card">
                <img src="images/j.webp" alt="JavaScript logo">
                <h3>JavaScript</h3>
                <p>Interactive and dynamic web pages</p>
            </div>
        </a>
        
        <a href="<?= $phpLink ?>" style="text-decoration: none;">
            <div class="card">
                <img src="images/p.webp" alt="PHP logo">
                <h3>PHP</h3>
                <p>Server-side scripting for web development</p>
            </div>
        </a>
    </div>
</div>

    <div class="content3" id="about">
        <div class="whyw">
            <h3>About SchoolX</h3>
            <p>SchoolX is a learning website built by our group for beginners who want to learn web development step by step.</p>
            <h3>Our Goal</h3>
            <p>We want learning to be simple: short lessons, clear examples, and a place to practise what you learn.</p>

            <h3>What You Can Do Here</h3>
            <ul>
                <li>Learn HTML, CSS, JavaScript and PHP</li>
                <li>Test yourself with quizzes</li>
                <li>See your code output </li>
                
            </ul>

            <h3>How It Works</h3>
            <p>Choose a language, read the lesson, try the quizzes and check the output. Repeat until you are ready to build your own website.</p>


            <h3>Our Team</h3>
            <p>SchoolX was built by a group of university students. Each member worked on a different part: the home page, login and sign up, lesson pages, quizzes, page outputs and styles.</p>



            

           
        </div>
    </div>


<div class="footer">
    <h2>SchoolX</h2>
    <h4>Learn. Practice. Build.</h4>
    <p>Learn HTML, CSS, JavaScript, and PHP and start building your own websites.</p>

    <div class="final">
        <ul>
            <li style="font-weight: bold; color: #93deff;">Learn</li>
            <li><a href="<?= $htmlLink ?>" style="text-decoration: none; color: #ccc;">HTML</a></li>
            <li><a href="<?= $cssLink ?>" style="text-decoration: none; color: #ccc;" >CSS</a></li>
            <li><a href="<?= $jsLink ?>" style="text-decoration: none; color: #ccc;">JavaScript</a></li>
            <li><a href="<?= $phpLink ?>" style="text-decoration: none; color: #ccc;">PHP</a></li>
        </ul>

        <ul>
            <li style="font-weight: bold; color: #93deff;">About Us</li>
            <li>About Us</li>
            <li>Courses</li>
        </ul>

                <ul> 
        <li style="font-weight: bold; color: #93deff;">Connect</li>
        <li>GitHub</li>
        <li>YouTube</li>
        <li>Instagram</li>
</ul>
    </div>

    <p>© 2026 SchoolX. All rights reserved.</p>
        <h3 style="text-align: center;">Made for learners who want to build the web.</h3>

</div>
</body>
</html>