
<?php
session_start();
if (!isset($_SESSION['useruid'])) {
    header("Location: login/login.php");
    exit();
}


if (isset($_POST['runHtml'])) {
    $code = $_POST['mcg'];

    echo "<div style='display:flex; justify-content:space-between; gap:20px;'>";

    echo "<div style='flex:1; border:1px solid #ccc; padding:10px;'>";
    echo "<h2>Source Code:</h2>";
    echo "<pre>" . htmlspecialchars($code) . "</pre>";
    echo "</div>";

    echo "<div style='flex:1; border:1px solid #ccc; padding:10px;'>";
    echo "<h2>Output:</h2>";
    echo "<iframe sandbox='allow-scripts' srcdoc='" . htmlspecialchars($code, ENT_QUOTES) . "' width='100%' height='350'></iframe>";
    echo "</div>";
    echo "</div>";


}


else if (isset($_POST['runCss'])) {
    $css = $_POST['csscode'];

    $page = "<style>" . $css . "</style>"
          . "<h1>Hello, Sachin!</h1>"
          . "<p>This is a paragraph.</p>"
          . "<p class='intro' id='main'>This paragraph has a class and an id.</p>"
          . "<ul><li>Item one</li><li>Item two</li></ul>"
          . "<button>A button</button>";
    

    echo "<div style='display:flex; justify-content:space-between; gap:20px;'>";

    echo "<div style='flex:1; border:1px solid #ccc; padding:10px;'>";
    echo "<h2>Source CSS:</h2>";
    echo "<pre>" . htmlspecialchars($css) . "</pre>";
    echo "</div>";

    echo "<div style='flex:1; border:1px solid #ccc; padding:10px;'>";
    echo "<h2>CSS Output:</h2>";
    echo "<iframe sandbox='' srcdoc='" . htmlspecialchars($page, ENT_QUOTES) . "' width='100%' height='350'></iframe>";
    
    echo "</div>";
    echo "</div>";


    

} 





else if (isset($_POST['runJs'])) {
    $js = $_POST['jscode'];

    $page = "<p id='result'>Result</p><script>" . $js . "</script>";

    echo "<div style='display:flex; justify-content:space-between; gap:20px;'>";

    echo "<div style='flex:1; border:1px solid #ccc; padding:10px;'>";
    echo "<h2>Source JS:</h2>";
    echo "<pre>" . htmlspecialchars($js) . "</pre>";
    echo "</div>";

    echo "<div style='flex:1; border:1px solid #ccc; padding:10px;'>";
    echo "<h2>JavaScript Output:</h2>";
    echo "<iframe sandbox='allow-scripts' srcdoc='" . htmlspecialchars($page, ENT_QUOTES) . "' width='100%' height='350'></iframe>";
    echo "</div>";
    echo "</div>";

}

else if (isset($_POST['runPhp'])) {
    $code = $_POST['phpcode'];

    echo "<div style='display:flex; justify-content:space-between; gap:20px;'>";

    echo "<div style='flex:1; border:1px solid #ccc; padding:10px;'>";
    echo "<h2>Source PHP:</h2>";
    echo "<pre>" . htmlspecialchars($code) . "</pre>";
    echo "</div>";

    echo "<div style='flex:1; border:1px solid #ccc; padding:10px;'>";
    echo "<h2>PHP Output:</h2>";
    echo "<pre>" . htmlspecialchars($code) . "</pre>";
    echo "<p>PHP code is not run on this website for security reasons. Run it on your own computer with XAMPP.</p>";
    echo "</div>";
    echo "</div>";

    

} else {
    echo "No code submitted.";
}


