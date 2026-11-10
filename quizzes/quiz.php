<?php
session_start();
if (!isset($_SESSION['useruid'])) {
    header("Location: ..login/login.php");
    exit();
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="../headerStyle.css">
    <link rel="stylesheet" href="../sidebarStyle.css">
    <link rel="stylesheet" href="htmlQuizStyle.css">

</head>
<body>
    <?php include 'headerQuiz.php'; ?>
     

<ul class="sidebar">
   

    <li><a class="quiz" data-module="qHtml" href="#">Quiz HTML</a></li>
    <li><a class="quiz" data-module="qCss" href="#">Quiz CSS</a></li>
    <li><a class="quiz" data-module="qJs" href="#">Quiz JS</a></li>
    <li><a class="quiz" data-module="qPhp" href="#">Quiz PHP</a></li>

</ul>





 <div id="content" style="margin-left:210px; padding:80px 16px 20px; height:1000px;">

            <div class="contentBody" id="quizContent">
                
    


        </div>

        
    </div>

    <script src="qSwap.js"></script>
    <script src="answers.js"></script>

</body>
</html>