// Ensure script runs after DOM loads
document.addEventListener("DOMContentLoaded", () => {
    // Initialize chat when the page loads
    showOpeningMessage();

    // Handle Enter key to send messages
    const userInput = document.getElementById('userInput');
    if (userInput) {
        userInput.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }

    // Handle send button click
    const sendButton = document.getElementById('sendButton');
    if (sendButton) {
        sendButton.addEventListener('click', sendMessage);
    }
});

// Toggle Chatbot Visibility
function toggleChat() {
    const container = document.getElementById('chatbotContainer');
    if (!container) return; // Safety check in case the element is missing

    // Toggle visibility
    if (container.style.display === 'none' || container.style.display === '') {
        container.style.display = 'flex';
        showOpeningMessage();
    } else {
        container.style.display = 'none';
    }
}

// Show Opening Message with Options
function showOpeningMessage() {
    const messagesContainer = document.getElementById('chatMessages');
    if (!messagesContainer) return; // Safety check

    // Clear messages only when the chatbot opens for the first time
    if (messagesContainer.childElementCount === 0) {
        const openingMessage = document.createElement('div');
        openingMessage.className = 'bot-message';
        openingMessage.innerHTML = `
            <p>Hello! I'm here to help with pet adoptions. Choose an option:</p>
            <ul>
                <li><strong>Pets</strong> - Learn about available pets.</li>
                <li><strong>Contact</strong> - Get in touch with us.</li>
                <li><strong>Advice</strong> - Tips for pet adoption.</li>
                <li><strong>Forgot Password</strong> - Reset your password.</li>
                <li><strong>Put Up for Adoption</strong> - List a pet for adoption.</li>
                <li><strong>Return</strong> - Return an adopted pet.</li>
                <li><strong>info</strong> - Learn more about us.</li>
            </ul>
            <p>Type your choice (e.g., "pets", "contact", "advice", "forgot password", "put up for adoption", "return","info")!</p>
        `;
        messagesContainer.appendChild(openingMessage);
    }
}

// Send Message Function
function sendMessage() {
    const userInput = document.getElementById('userInput');
    const messagesContainer = document.getElementById('chatMessages');

    if (!userInput || userInput.value.trim() === '') {
        alert('Please enter a message before sending.'); // Notify user if input is empty
        return;
    }

    // Add User Message
    const userMessage = document.createElement('div');
    userMessage.className = 'user-message';
    userMessage.textContent = userInput.value;
    messagesContainer.appendChild(userMessage);

    // Store and clear user input
    const userText = userInput.value.trim().toLowerCase();
    userInput.value = '';

    // Auto-scroll to latest message
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Simulate "Typing..." effect
    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'bot-message typing';
    typingIndicator.textContent = 'Typing...';
    messagesContainer.appendChild(typingIndicator);

    setTimeout(() => {
        messagesContainer.removeChild(typingIndicator); // Remove "Typing..."

        // Add bot response
        const botResponse = document.createElement('div');
        botResponse.className = 'bot-message';
        botResponse.innerHTML = getBotResponse(userText); // Use innerHTML for rich responses
        messagesContainer.appendChild(botResponse);

        // Auto-scroll to latest message
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 1000); // Simulate delay
}

// Get Bot Response
function getBotResponse(userMessage) {
    if (userMessage.includes('pets')) {
        return 'We have many pets available for adoption! Check out our <a href="./petsR.html#pets" target="_blank">Meet the Pets</a> section.';
    } else if (userMessage.includes('contact')) {
        return 'You can reach us via email at <a href="mailto:support@carere.com">support@carere.com</a> or fill out the <a href="./indexR.html#contact" target="_blank">contact form</a> on our website.';
    } else if (userMessage.includes('forgot password')) {
        return 'To reset your password, please contact us via email at <a href="mailto:support@carere.com">support@carere.com</a> or fill out the <a href="./indexR.html#contact" target="_blank">contact form</a>. Our admin team will assist you.';
    } else if (userMessage.includes('put up for adoption')) {
        return 'You can list a pet for adoption by filling out the <a href="./uploadR.html#upload" target="_blank">adoption form</a> on our website.';
    } else if (userMessage.includes('return')) {
        return 'If you wish to return an adopted pet, please contact us via email at <a href="mailto:support@carere.com">support@carere.com</a> or fill out the <a href="./indexR.html#contact"_blank">contact form</a>.';
    }else if (userMessage.includes('info')) {
        return 'For more information about CareRe you could check out the about us section.  <a href="./indexR.html#about"_blank">About Us</a>.';
    } else if (userMessage.includes('advice')) {
        return `
            <p>Here are some tips for pet adoption:</p>
            <ol>
                <li>Research the pet’s needs.</li>
                <li>Ensure you have enough space.</li>
                <li>Be ready for a long-term commitment.</li>
                <li>Consider the pet’s age and energy level.</li>
                <li>Prepare your home for the new arrival.</li>
            </ol>
        `;
    } else {
        return 'I\'m here to help with pet adoptions. Please type "pets", "contact", "advice", "forgot password", "put up for adoption", "return" or "info" for more information.';
    }
}

// Upload Form Logic
if (document.getElementById("uploadForm")) {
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
}

// Pets Page Logic
if (document.getElementById("petGrid")) {
    // Load pets from localStorage
    const pets = JSON.parse(localStorage.getItem("pets")) || [];
    const petGrid = document.getElementById("petGrid");

    // Display pets
    pets.forEach(pet => {
        const petCard = document.createElement("div");
        petCard.className = "pet-card";
        petCard.innerHTML = `
            <img src="${pet.image}" alt="${pet.name}">
            <h3>${pet.name}</h3>
            <p>Breed: ${pet.breed}</p>
            <p>Age: ${pet.age} months</p>
            <p>Location: ${pet.location}</p>
            <p>Note: ${pet.note}</p>
            <a href="adoptR.html" class="adopt-button">Adopt Me!</a>
        `;
        petGrid.appendChild(petCard);
    });
}


