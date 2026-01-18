<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

$jsonFile = 'pets.json';

if(!file_exists($jsonFile)) {
    echo json_encode([]);
    exit;
}

$pets = json_decode(file_get_contents($jsonFile), true);
echo json_encode($pets ?: []);
?>