<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="fStyle.css">

    <style>
        body {
    font-family: Arial, sans-serif;
    background-color: #F0F2F5; 
    margin: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
}

.container {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
}

    .logf {
        background-color: #fff;
        border-radius: 15px;
        box-shadow: 0 2px 6px rgba(0,0,0,0.1);
        width: 500px;
        height: 500px;
        text-align: center;
        padding: 30px 20px;
        transition: transform 0.3s ease;
        align-items: center;
    }


h4 {
    margin-top: 20px;
    color: #A1A1AA;
    text-align: center;
}


    .left {
        max-width: 300px;
    }

    .left h1 {
        color: #1877F2; /* Facebook blue */
        font-size: 48px;
        margin-bottom: 10px;
    }

    .left p {
        font-size: 18px;
        color: #333;
    }

    img{
        width: 270px;
        height: 150px;
    }

    </style>
</head>
<body>

    <div class="container">
            <div class="left">
        
        <img src="../images/school.png" alt="school">
        <p style="color: black">Learn the fundamentals of HTML, CSS, JavaScript, and PHP through simple lessons, practical examples, and hands-on coding.</p>
        <p style="color: #5585b6">Create a free account to unlock more features</p>
        
        
    </div>
    <div class="logf"> 
     <form action="signup_inc.php" method="post">
        <input type="text" name="Uname" id="Uname" placeholder="Enter Your Name" required><br><br>
        <input type="email" name="email" id="email" placeholder="Enter Your Email" required><br><br>
        <input type="text" name="uid" id="uid" placeholder="Enter Your Username" required><br><br>
        <input type="password" name="pwd" id="pwd" placeholder="Enter Your Password" required><br><br>
        <input type="password" name="pwdr" id="pwdr" placeholder="Repeat Password" required><br><br>
        <button name="signup">Sign Up</button>
    </form>

    <?php

        if(isset($_GET["error"])){
            if($_GET["error"] == "emptyInputs"){
                echo '<div class="error">Fill in the all fields</div>'; 
            }elseif($_GET["error"] == "invalidEmail"){
                echo '<div class="error">Invalid Email</div>'; 
            }elseif($_GET["error"] == "passwordMissMatch"){
                echo '<div class="error">Password not matching</div>'; 
            }elseif($_GET["error"] == "uidExists"){
                echo '<div class="error">Username / email already in use</div>'; 
            }elseif($_GET["error"] == "stmtfailed"){
                echo '<div class="error">Something went wrong</div>'; 
            }
        }

    ?>

    

    <h4>Already have an account <a href="login.php">login</a></h4>
    
    </div>

    </div>
</body>
</html>