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
    background-color: #F0F2F5; /* light ash background */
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
        height: 300px;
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
        <p style="color: black">Learn HTML, CSS, JavaScript, and PHP and start building your own websites.</p>
        
    </div>
    <div class="logf"> 
    <form action="login_inc.php" method="post">
        
        <input type="text" name="userName" id="userName" placeholder="User name / Email" required><br><br>
        <input type="password" name="password" id="password" placeholder="Password" required><br><br>
        <button name="login">Log In</button>
    </form>

    <?php

        if(isset($_GET["error"])){
            if($_GET["error"] == "emptyInputs"){
                echo '<div class="error">Fill in the all fields</div>'; 
            }elseif($_GET["error"] == "wronglogin1"){
                echo '<div class="error">Invalid Details</div>'; 
            }elseif($_GET["error"] == "wronglogin2"){
                echo '<div class="error">Password is incorrect</div>'; 
            }elseif($_GET["error"] == "noneerror"){
                echo '<div class="error">Account Created</div>'; 
            }elseif($_GET["error"] == "stmtfailed"){
                echo '<div class="error">Something went wrong</div>'; 
            }
        }

    ?> 


    <h4>Not account yet <a href="signup.php">create account</a></h4>
    
    </div>

    </div>
</body>
</html>