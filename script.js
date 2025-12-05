function updateCard() {
    // 1. Get the value from the input field
    const artistInput = document.getElementById('topArtist').value;
    
    // 2. Find the corresponding placeholder element in the preview card
    const artistOutput = document.getElementById('cardArtist');
    
    // 3. Update the content of the card
    // Use a default value if the input is empty
    artistOutput.textContent = artistInput || "Your Top Unhinged Artist";
    
    // Repeat for all other inputs (e.g., topGenre, minutesSpent, etc.)
}
function downloadCard() {
    // Select the element to be converted (the Preview Card)
    const card = document.getElementById('unhinged-card');
    
    // Use html2canvas to convert the HTML element to a canvas (image)
    html2canvas(card, {
        allowTaint: true, // Needed for certain styles/images
        useCORS: true     // Important if you use external fonts/images
    }).then(function(canvas) {
        // Convert the canvas to a data URL (PNG)
        const imageURL = canvas.toDataURL("image/png");
        
        // Create a temporary link element to trigger the download
        const link = document.createElement('a');
        link.href = imageURL;
        link.download = '2025_Spotify_Unhinged.png'; // File name
        
        // Click the link automatically
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
}