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

            <li><a class="linkb" data-module="home" href="#">Home</a></li>
            <li><a class="linkb" data-module="intro" href="#">Introduction</a></li>
            <li><a class="linkb" data-module="document" href="#">Document Structure</a></li>
            <li><a class="linkb" data-module="headings" href="#">Headings</a></li>
            <li><a class="linkb" data-module="paragraphs" href="#">Paragraphs</a></li>
            <li><a class="linkb" data-module="links" href="#">Links</a></li>
            <li><a class="linkb" data-module="images" href="#">Images</a></li>
            <li><a class="linkb" data-module="lists" href="#">Lists</a></li>
            <li><a class="linkb" data-module="tables" href="#">Tables</a></li>
            <li><a class="linkb" data-module="forms" href="#">Forms</a></li>
            <li><a class="linkb" data-module="formAttributes" href="#">Form Attributes</a></li>
            <li><a class="linkb" data-module="inputTypes" href="#">Input Types</a></li>
            <li><a class="linkb" data-module="inputAttributes" href="#">Input Attributes</a></li>
            <li><a class="linkb" data-module="inputFormAttributes" href="#">Input Form Attributes</a></li>
            <li><a class="linkb" data-module="attributes" href="#">Attributes</a></li>
            <li><a class="linkb" data-module="semantic" href="#">Semantic Elements</a></li>
            <li><a class="linkb" data-module="comments" href="#">Comments</a></li>
            <li><a class="linkb" data-module="formatting" href="#">Formatting</a></li>
            <li><a class="linkb" data-module="media" href="#">Media</a></li>
            <li><a class="linkb" data-module="iframes" href="#">IFrames</a></li>
            <li><a class="linkb" data-module="blockInline" href="#">Block Inline</a></li>
            <li><a class="linkb" data-module="classes" href="#">Classes</a></li>
            <li><a class="linkb" data-module="id" href="#">ID</a></li>
            <li><a class="linkb" data-module="div" href="#">Div</a></li>
            <li><a class="linkb" data-module="span" href="#">Span</a></li>
            <li><a class="linkb" data-module="entities" href="#">Entities</a></li>
            <li><a class="linkb" data-module="symbols" href="#">Symbols</a></li>

        </ul>


        <div id="content" style="margin-left:210px; padding:80px 16px 20px; height:1000px;">

            <div class="contentBody" id="portalContent">
            </div>

        </div>

        <script src="htmlSwap.js"></script>

    </body>

</html>