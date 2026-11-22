<?php
session_start();
if (!isset($_SESSION['useruid'])) {
    header("Location: ../login/login.php");
    exit();
}
?>

<!DOCTYPE html><html>

<head>

    <link rel="stylesheet" href="../headerStyle.css">
    <link rel="stylesheet" href="../sidebarStyle.css">
    <link rel="stylesheet" href="../textareaStyle.css">




</head>

<body>

    <?php include '../header.php'; ?>


    <ul class="sidebar">

        
    <li><a class="linkd" data-module="home" href="#">Home</a></li>
    <li><a class="linkd" data-module="intro" href="#">Introduction</a></li>
    <li><a class="linkd" data-module="syntax" href="#">PHP Syntax</a></li>
    <li><a class="linkd" data-module="comments" href="#">PHP Comments</a></li>
    <li><a class="linkd" data-module="variables" href="#">PHP Variables</a></li>
    <li><a class="linkd" data-module="data_types" href="#">PHP Data Types</a></li>
    <li><a class="linkd" data-module="strings" href="#">PHP Strings</a></li>
    <li><a class="linkd" data-module="numbers" href="#">PHP Numbers</a></li>
    <li><a class="linkd" data-module="type_casting" href="#">PHP Type Casting</a></li>
    <li><a class="linkd" data-module="constants" href="#">PHP Constants</a></li>
    <li><a class="linkd" data-module="operators" href="#">PHP Operators</a></li>
    <li><a class="linkd" data-module="if_else" href="#">PHP If...Else Statements</a></li>
    <li><a class="linkd" data-module="switch" href="#">PHP Switch Statement</a></li>
    <li><a class="linkd" data-module="loops" href="#">PHP Loops</a></li>
    <li><a class="linkd" data-module="functions" href="#">PHP Functions</a></li>
    <li><a class="linkd" data-module="arrays" href="#">PHP Arrays</a></li>
    <li><a class="linkd" data-module="array_sorting" href="#">PHP Array Sorting</a></li>
    <li><a class="linkd" data-module="superglobals" href="#">PHP Superglobals</a></li>
    <li><a class="linkd" data-module="regular_expressions" href="#">PHP Regular Expressions</a></li>
    <li><a class="linkd" data-module="forms" href="#">PHP Forms</a></li>
    

    </ul>


    <div style="margin-left:210px; padding:80px 16px 20px; height:1000px;">


        <div class="contentBody" id="portalContent">
                
    


        </div>


        
        
    </div>

     <script src="phpSwap.js"></script>

</body>
   

</html>