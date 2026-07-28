<?php
// api/db.php
$host = 'localhost';
$dbname = 'surgirecord_db';
$user = 'root'; // Change if your phpMyAdmin uses a different username
$pass = '';     // Change if your phpMyAdmin requires a password

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $user, $pass);
    // Enable strict error reporting
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die(json_encode(["error" => "Database connection failed: " . $e->getMessage()]));
}
