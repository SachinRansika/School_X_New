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
 

    <li><a class="linka" data-module="home" href="#">CSS HOME</a></li>
    <li><a class="linka" data-module="intro" href="#">CSS Introduction</a></li>
    <li><a class="linka" data-module="syntax" href="#">CSS Syntax</a></li>
    <li><a class="linka" data-module="selectors" href="#">CSS Selectors</a></li>
    <li><a class="linka" data-module="groupingSelectors" href="#">CSS Grouping Selectors</a></li>
    <li><a class="linka" data-module="how-to" href="#">CSS How To</a></li>
    <li><a class="linka" data-module="comments" href="#">CSS Comments</a></li>
    <li><a class="linka" data-module="errors" href="#">CSS Errors</a></li>
    <li><a class="linka" data-module="colors" href="#">CSS Colors</a></li>
    <li><a class="linka" data-module="backgrounds" href="#">CSS Backgrounds</a></li>
    <li><a class="linka" data-module="borders" href="#">CSS Borders</a></li>
    <li><a class="linka" data-module="margins" href="#">CSS Margins</a></li>
    <li><a class="linka" data-module="padding" href="#">CSS Padding</a></li>
    <li><a class="linka" data-module="height-width" href="#">CSS Height and Width</a></li>
    <li><a class="linka" data-module="box-model" href="#">CSS Box Model</a></li>
    <li><a class="linka" data-module="outline" href="#">CSS Outline</a></li>
    <li><a class="linka" data-module="text" href="#">CSS Text</a></li>
    <li><a class="linka" data-module="fonts" href="#">CSS Fonts</a></li>
    <li><a class="linka" data-module="icons" href="#">CSS Icons</a></li>
    <li><a class="linka" data-module="links" href="#">CSS Links</a></li>
    <li><a class="linka" data-module="lists" href="#">CSS Lists</a></li>
    <li><a class="linka" data-module="tables" href="#">CSS Tables</a></li>
    <li><a class="linka" data-module="display" href="#">CSS Display</a></li>


 


</ul>








    <div id="content" style="margin-left:210px; padding:80px 16px 20px; height:1000px;">




            <div class="contentBody" id="portalContent">
                
    


        </div>

        
    </div>

    <script src="cssSwap.js"></script>
</body>

</html>