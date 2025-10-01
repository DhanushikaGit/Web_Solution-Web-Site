<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    include "db_config.php";

    $name = htmlspecialchars($_POST["name"]);
    $email = htmlspecialchars($_POST["email"]);
    $message = htmlspecialchars($_POST["message"]);

    // Insert into DB
    $stmt = $conn->prepare("INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)");
    $stmt->bind_param("sss", $name, $email, $message);

    if ($stmt->execute()) {
        echo "<!DOCTYPE html>
        <html lang='en'>
        <head>
            <meta charset='UTF-8'>
            <title>Thank You</title>
            <style>
                body { font-family: Arial; background: #f9f9f9; text-align: center; padding: 50px; }
                .box { background: white; padding: 30px; border-radius: 12px; box-shadow: 0 4px 8px rgba(0,0,0,0.2); display: inline-block; }
                h2 { color: #0077b6; }
                p { margin-top: 10px; }
                a { display: inline-block; margin-top: 20px; text-decoration: none; color: white; background: #0077b6; padding: 10px 20px; border-radius: 8px; }
                a:hover { background: #00b4d8; }
            </style>
        </head>
        <body>
            <div class='box'>
                <h2>Thank You, $name!</h2>
                <p>We’ve saved your message to our database:</p>
                <blockquote>$message</blockquote>
                <p>Our team will get back to you at <strong>$email</strong>.</p>
                <a href='index.html'>Back to Home</a>
            </div>
        </body>
        </html>";
    } else {
        echo "❌ Error: " . $stmt->error;
    }

    $stmt->close();
    $conn->close();
}
?>
