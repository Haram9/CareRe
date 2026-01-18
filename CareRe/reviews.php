<?php
// Database connection
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "reviewsdb";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Handle form submission
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = $conn->real_escape_string($_POST["name"]);
    $review = $conn->real_escape_string($_POST["review"]);

    $sql = "INSERT INTO reviews (name, review) VALUES ('$name', '$review')";

    if ($conn->query($sql) === TRUE) {
        echo "<script>alert('Thank you for your review!'); window.location.href = 'indexR.html';</script>";
    } else {
        echo "Error: " . $conn->error;
    }
}

$conn->close();
?>
