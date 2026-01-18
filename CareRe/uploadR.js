// Upload Form Logic
document.getElementById("uploadForm").addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent page reload

    // Collect form data
    const pet = {
        name: document.getElementById("pet_name").value,
        type: document.getElementById("pet_type").value,
        breed: document.getElementById("breed").value,
        age: document.getElementById("pet_age").value,
        location: document.getElementById("location").value,
        note: document.getElementById("pet_note").value,
        image: "" // Will store Base64 image
    };

    // Convert image to Base64
    const imageFile = document.getElementById("pet_image").files[0];
    const reader = new FileReader();
    reader.onload = function () {
        pet.image = reader.result; // Save image data

        // Save to localStorage
        let pets = JSON.parse(localStorage.getItem("pets")) || [];
        pets.push(pet);
        localStorage.setItem("pets", JSON.stringify(pets));

        // Redirect to pets page
        window.location.href = "petsR.html";
    };
    reader.readAsDataURL(imageFile); // Read image file
});