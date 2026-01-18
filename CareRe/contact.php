<?php
// Database connection
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "contactdb";

$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Handle contact form submission
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = $conn->real_escape_string($_POST["name"]);
    $email = $conn->real_escape_string($_POST["email"]);
    $message = $conn->real_escape_string($_POST["message"]);

    $sql = "INSERT INTO contact_us (name, email, message) VALUES ('$name', '$email', '$message')";

    if ($conn->query($sql) === TRUE) {
        echo "<script>alert('Thanks for reaching out! We will get back to you soon.'); window.location.href = 'indexR.html';</script>";
    } else {
        echo "Error: " . $conn->error;
    }
}

$conn->close();
?>
