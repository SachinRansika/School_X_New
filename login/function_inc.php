<?php

function emptyInputs($Uname, $email, $usernameU, $pwd, $pwdr){
    if(empty($Uname) || empty($email) || empty($usernameU) || empty($pwd) || empty($pwdr)){
        $resullt = true;
    }else{
        $resullt = false;
    }
    return $resullt;

}

function invalidEmail($email){
    if(!filter_var($email, FILTER_VALIDATE_EMAIL)){
        $result = true;
    }else{
        $result = false;
    }
    return $result;

}

function passwordMissMatch($pwd, $pwdr){
    if($pwd !== $pwdr){
        $result = true;
    }else{
        $result = false;
    }
    return $result;

}

function uidExists($conn, $usernameU, $email){
    $sql = "SELECT * FROM users WHERE email = ? OR username = ?;";

    $stmt = mysqli_stmt_init($conn);
    if(!mysqli_stmt_prepare($stmt, $sql)){
         header("location: signup.php?error = stmt failed");
        exit();

    }
    mysqli_stmt_bind_param($stmt, "ss", $email, $usernameU);
    mysqli_stmt_execute($stmt);

    $resultData = mysqli_stmt_get_result($stmt);

    if($row = mysqli_fetch_assoc($resultData)){
        return $row;
    }else{
        return false;
    }
    mysqli_stmt_close($stmt);

}

function createUser($conn, $Uname, $email, $usernameU, $pwd){
    $sql = "INSERT INTO users(nameU, email, username, passwordU) VALUES(?,?,?,?);";

    $stmt = mysqli_stmt_init($conn);

    if(!mysqli_stmt_prepare($stmt, $sql)){
         header("location: signup.php?error = stmt failed");
        exit();
    }
    $hashedpwd = password_hash($pwd, PASSWORD_DEFAULT);
    mysqli_stmt_bind_param($stmt, "ssss", $Uname, $email, $usernameU, $hashedpwd);
    mysqli_stmt_execute($stmt);
    mysqli_stmt_close($stmt);
    header("location: login.php?error= noneerror");
    exit();

}


function emptyInputsLogin($userId, $pwd){

    if(empty($userId) || empty($pwd)){
        $result = true;
    }else{
        $result = false;
    }
    return $result;
}

function loginUser($conn, $userId, $pwd){
    $uidexists = uidexists($conn, $userId, $userId);

    if($uidexists === false){
        header("location: signup.php?error = wronglogin1");
        exit();
    }
    $pwdhashed = $uidexists["passwordU"];
    $checkpwd = password_verify($pwd, $pwdhashed);

    if($checkpwd === false){
        header("location: login.php?error = wronglogin2");
        exit();
    }else if($checkpwd === true){
        session_start();
        $_SESSION["userid"] = $uidexists["userId"];
        $_SESSION["useruid"] = $uidexists["username"];
        header("location: ../html_pages/htmlx.php");
        exit();
    }
        
}
