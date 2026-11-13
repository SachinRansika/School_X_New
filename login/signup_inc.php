<?php

if(isset($_POST["signup"])){
    $Uname = $_POST["Uname"];
    $email = $_POST["email"];
    $usernameU = $_POST["uid"];
    $pwd = $_POST["pwd"];
    $pwdr = $_POST["pwdr"];


    require_once "db.php";
    require_once "function_inc.php";

    $emptyInputs = emptyInputs($Uname, $email, $usernameU, $pwd, $pwdr);
    $invalidEmail = invalidEmail($email);
    $passwordMissMatch = passwordMissMatch($pwd, $pwdr);
    $uidExists = uidExists($conn, $usernameU, $email);


    if($emptyInputs !== false){
        header("location: signup.php?error=emptyInputs");
        exit();
    }

    if($invalidEmail !== false){
        header("location: signup.php?error=invalidEmail");
        exit();
    }

    if($passwordMissMatch !== false){
        header("location: signup.php?error=passwordMissMatch");
        exit();
    }

    if($uidExists !== false){
        header("location: signup.php?error=uidExists");
        exit();
    }


    createUser($conn, $Uname, $email, $usernameU, $pwd);


}else{
    header("location: login.php");
}