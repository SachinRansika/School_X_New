
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>CSS Tutorial - SchoolX</title>

    <!-- Shared SchoolX styles -->
    <link rel="stylesheet" href="../headerStyle.css">
    <link rel="stylesheet" href="../sidebarStyle.css">
    <link rel="stylesheet" href="../textareaStyle.css">

    <style>
        /* CSS tutorial page styles */

        .css-content {
            margin-left: 210px;
            padding: 85px 25px 30px;
            min-height: 100vh;
            box-sizing: border-box;
        }

        .css-content h1 {
            font-size: 36px;
            margin-bottom: 15px;
        }

        .css-content h2 {
            margin-top: 30px;
            margin-bottom: 12px;
        }

        .css-content p {
            line-height: 1.7;
            font-size: 16px;
        }

        .css-content ul,
        .css-content ol {
            line-height: 1.8;
        }

        .css-example {
            background-color: #f1f1f1;
            padding: 18px;
            margin: 20px 0;
            border-left: 5px solid #04AA6D;
            border-radius: 4px;
        }

        .css-example pre {
            background-color: white;
            padding: 15px;
            overflow-x: auto;
            border: 1px solid #ddd;
            border-radius: 4px;
            white-space: pre-wrap;
        }

        .css-practice {
            background-color: #fff4ce;
            padding: 18px;
            margin-top: 25px;
            border-radius: 5px;
        }

        .css-run-area {
            background-color: #f1f1f1;
            padding: 20px;
            margin-top: 25px;
            border-radius: 5px;
        }

        .css-run-area textarea {
            width: 100%;
            min-height: 180px;
            padding: 12px;
            box-sizing: border-box;
            font-family: Consolas, monospace;
            font-size: 15px;
            resize: vertical;
        }

        .css-run-button {
            background-color: #04AA6D;
            color: white;
            padding: 12px 25px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-size: 16px;
            margin-top: 12px;
        }

        .css-run-button:hover {
            background-color: #038857;
        }

        .css-sidebar-title {
            font-weight: bold;
            padding: 12px 15px;
            font-size: 18px;
        }

        .css-sidebar a {
            display: block;
            padding: 10px 15px;
            text-decoration: none;
            color: inherit;
            cursor: pointer;
        }

        .css-sidebar a:hover,
        .css-sidebar a.active {
            background-color: #04AA6D;
            color: white;
        }

        .css-navigation {
            display: flex;
            justify-content: space-between;
            margin-top: 35px;
            gap: 15px;
        }

        .css-navigation button {
            background-color: #04AA6D;
            color: white;
            padding: 12px 22px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
        }

        @media screen and (max-width: 700px) {
            .css-content {
                margin-left: 0;
                padding: 80px 15px 25px;
            }

            .css-sidebar {
                position: relative;
                width: 100%;
                height: auto;
            }
        }
    </style>
</head>

<body>

    <!-- Common SchoolX header -->
    <?php include '../header.php'; ?>

    <!-- CSS Tutorial Sidebar -->
    <ul class="sidebar css-sidebar">

        <li class="css-sidebar-title">CSS Tutorial</li>

        <li><a class="css-link active" data-module="home">CSS HOME</a></li>

        <li><a class="css-link" data-module="introduction">CSS Introduction</a></li>

        <li><a class="css-link" data-module="howto">CSS How To</a></li>

        <li><a class="css-link" data-module="syntax">CSS Syntax</a></li>

        <li><a class="css-link" data-module="selectors">CSS Selectors</a></li>

        <li><a class="css-link" data-module="attributes">CSS Selectors and Attributes</a></li>

        <li><a class="css-link" data-module="styling">CSS Styling</a></li>

        <li><a class="css-link" data-module="colors">CSS Colors</a></li>

        <li><a class="css-link" data-module="links">CSS Links</a></li>

        <li><a class="css-link" data-module="tables">CSS Tables</a></li>

        <li><a class="css-link" data-module="lists">CSS Lists</a></li>

        <li><a class="css-link" data-module="classes">CSS Classes</a></li>

        <li><a class="css-link" data-module="ids">CSS ID Selectors</a></li>

        <li><a class="css-link" data-module="layout">CSS Layout</a></li>

        <li><a class="css-link" data-module="responsive">CSS Responsive</a></li>

        <li><a class="css-link" data-module="styleguide">CSS Coding Style</a></li>

    </ul>

    <!-- Main Tutorial Content -->
    <div class="css-content">

        <div id="portalContent"></div>

    </div>

    <!-- CSS Tutorial JavaScript -->
    <script src="CSSswap.js"></script>

</body>
</html>