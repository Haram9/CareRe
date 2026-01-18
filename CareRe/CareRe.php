<?php
// Database configuration
$servername = "localhost";
$username = "root"; 
$password = "";  
$dbname = "adoptdb";    

// Create connection - FIXED: Added missing closing parenthesis
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Process form submission
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Get and sanitize form data
    $name = $conn->real_escape_string($_POST['name']);
    $email = $conn->real_escape_string($_POST['email']);
    $phone = $conn->real_escape_string($_POST['phone']);
    $pet_history = $conn->real_escape_string($_POST['pet_history']);
    
    // Get pet details (optional fields)
    $petName = isset($_POST['petName']) ? $conn->real_escape_string($_POST['petName']) : '';
    $petBreed = isset($_POST['petBreed']) ? $conn->real_escape_string($_POST['petBreed']) : '';
    $petAge = isset($_POST['petAge']) ? $conn->real_escape_string($_POST['petAge']) : '';
    $petLocation = isset($_POST['petLocation']) ? $conn->real_escape_string($_POST['petLocation']) : '';

    // Insert data into adopt table
    $sql = "INSERT INTO adopt (name, email, phone, pet_history) 
            VALUES ('$name', '$email', '$phone', '$pet_history')";

if ($conn->query($sql) === TRUE) {
    echo "<script>
            alert('Thank You!, Your application is under review.');
            window.location.href = 'indexR.html';
          </script>";
    exit();
}


    } else {
        // Error handling
        echo "<div class='error-message'>Error: " . $sql . "<br>" . $conn->error . "</div>";
    }


$conn->close();
?>
