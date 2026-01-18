<?php
$conn = new mysqli("localhost", "root", "", "signup");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $first_name = $conn->real_escape_string($_POST["first_name"]);
    $last_name = $conn->real_escape_string($_POST["last_name"]);
    $email = $conn->real_escape_string($_POST["email"]);
    $phone = $conn->real_escape_string($_POST["phone"]);
    $password = password_hash($_POST["password"], PASSWORD_DEFAULT);

    $check = $conn->query("SELECT * FROM users WHERE email = '$email'");
    if ($check->num_rows > 0) {
        echo "<script>alert('Email already registered. Please log in.'); window.location.href = 'signR.html';</script>";
    } else {
        $sql = "INSERT INTO users (first_name, last_name, email, phone, password) 
                VALUES ('$first_name', '$last_name', '$email', '$phone', '$password')";
        if ($conn->query($sql) === TRUE) {
            echo "<script>alert('Sign up successful! Please log in.'); window.location.href = 'signR.html';</script>";
        } else {
            echo "Error: " . $conn->error;
        }
    }
}

$conn->close();
?>
