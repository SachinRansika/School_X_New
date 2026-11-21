<?php

if(isset($_POST["login"])){
    $userId = $_POST["userName"];
    $pwd = $_POST["password"];

    require_once 'db.php';
    require_once 'function_inc.php';

    if(emptyInputsLogin($userId, $pwd) !==false){
            exit();
    }

    loginUser($conn, $userId, $pwd);

}else{
    header('location: login.php');
    exit();
}