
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
