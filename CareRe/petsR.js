document.getElementById("uploadForm").addEventListener("submit", async function (e) {
  e.preventDefault();
  const form = e.target;

  // Basic validation
  if (!form.pet_name.value || !form.pet_image.files[0]) {
    alert('Pet name and image are required!');
    return;
  }

  try {
    // Upload image to Imgur
    const imageFile = form.pet_image.files[0];
    const formDataImgur = new FormData();
    formDataImgur.append("image", imageFile);

    const imgurResponse = await fetch("https://api.imgur.com/3/image", {
      method: "POST",
      headers: { Authorization: "Client-ID 39c0b2a0d003b94" },
      body: formDataImgur
    });

    const imgurData = await imgurResponse.json();
    
    if (!imgurData.success) {
      alert("Image upload failed: " + (imgurData.data.error || 'Unknown error'));
      return;
    }

    // Prepare pet data
    const petData = {
      pet_name: form.pet_name.value,
      pet_type: form.pet_type.value,
      breed: form.breed.value,
      pet_age: form.pet_age.value,
      location: form.location.value,
      pet_note: form.pet_note.value,
      pet_image: imgurData.data.link // Use direct image link
    };

    // Send to backend
    const response = await fetch('upload.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(petData)
    });

    const result = await response.json();
    
    if (!response.ok) {
      throw new Error(result.error || 'Upload failed');
    }

    alert('Pet uploaded successfully!');
    window.location.href = 'petsR.html';
  } catch (error) {
    console.error('Upload error:', error);
    alert(error.message || 'An error occurred during upload');
  }
});