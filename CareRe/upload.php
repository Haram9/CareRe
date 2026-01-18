<?php
header('Content-Type: application/json');

$targetDir = "images/";
if (!is_dir($targetDir)) mkdir($targetDir, 0777, true);

// Get JSON input
$json = file_get_contents('php://input');
$data = json_decode($json, true);

// Validate required fields
if(empty($data['pet_name']) || empty($data['pet_image'])) {
    http_response_code(400);
    die(json_encode(['error' => 'Pet name and image are required']));
}

// Create new pet entry
$newPet = [
    "pet_name" => htmlspecialchars($data['pet_name']),
    "pet_type" => htmlspecialchars($data['pet_type'] ?? 'Unknown'),
    "breed" => htmlspecialchars($data['breed'] ?? 'Mixed'),
    "pet_age" => intval($data['pet_age'] ?? 0),
    "location" => htmlspecialchars($data['location'] ?? 'Unknown'),
    "pet_note" => htmlspecialchars($data['pet_note'] ?? ''),
    "pet_image" => $data['pet_image'],
    "upload_time" => date("Y-m-d H:i:s")
];

// Load and update pets.json
$jsonFile = 'pets.json';
$pets = [];

if(file_exists($jsonFile)) {
    $pets = json_decode(file_get_contents($jsonFile), true);
    if(!is_array($pets)) $pets = [];
}

$pets[] = $newPet;

try {
    file_put_contents($jsonFile, json_encode($pets, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));
    echo json_encode(['success' => true, 'message' => 'Pet uploaded successfully']);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to save pet data']);
}
?>