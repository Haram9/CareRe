<?php
$conn = new mysqli("localhost", "root", "", "carere");

$result = $conn->query("SELECT * FROM reviews ORDER BY date DESC");

$reviews = [];
while ($row = $result->fetch_assoc()) {
    $reviews[] = $row;
}

header('Content-Type: application/json');
echo json_encode($reviews);
?>
