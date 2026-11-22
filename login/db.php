<?php

$host = "localhost";
$username = "root";
$password = "";
$database = "schoolx_new";

$conn = new mysqli($host, $username, $password, $database);

if($conn -> connect_error){
    die("database connection failed: " . $conn -> connect_error);
}else{
    //echo("database connected successfully");
}