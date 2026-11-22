<?php
session_start();
if (!isset($_SESSION['useruid'])) {
    header("Location: ../login/login.php");
    exit();
}
?>

<!DOCTYPE html>
<html>

<head>

    <link rel="stylesheet" href="../headerStyle.css">
    <link rel="stylesheet" href="../sidebarStyle.css">
    <link rel="stylesheet" href="../textareaStyle.css">
 



</head>

<body>

    <?php include '../header.php'; ?>


    <ul class="sidebar">

    <li><a class="linkc" data-module="home" href="#">Home</a></li>
    <li><a class="linkc" data-module="syn" href="#">Syntax</a></li>
    <li><a class="linkc"  data-module = "vars" href="#"> Variables </a> </li>
    <li><a class="linkc" data-module = "types" href = "#"> Data Types </a> </li>
    <li><a class="linkc" data-module = "operators" href = "#"> Operators </a> </li>
    <li><a class="linkc" data-module = "conditions" href = "#"> Conditions </a> </li>
    <li><a class="linkc" data-module="loops" href="#">Loops</a></li>
    <li><a class="linkc" data-module="funcs" href="#">Functions</a></li>
    <li><a class="linkc" data-module="arrays" href="#">Arrays</a></li>
    <li><a class="linkc" data-module="objs" href="#">Objects</a></li>









    </ul>


    <div style="margin-left:210px; padding:80px 16px 20px; height:1000px;">

              <div class="contentBody" id="portalContent">
                
    


        </div>



        
    </div>
    <script src="jsSwap.js"></script>
</body>

</html>