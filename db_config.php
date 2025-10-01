<?php
$host = "localhost";   // Your DB host
$user = "root";        // Your DB username
$pass = "";            // Your DB password
$db   = "innovo_db";   // Your database name

$conn = new mysqli($host, $user, $pass, $db);

// Check connection
if ($conn->connect_error) {
    die("Database connection failed: " . $conn->connect_error);
}
?>
