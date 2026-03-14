const API_URL = "https://script.google.com/macros/s/AKfycbwawklil1uvqjk9fXtR9TRBh5PDT8L0B1glKPyTyd4XTzk1zSkGkVDZ6TTfbctfZRgW/exec";

const msgEl = document.getElementById('msg');

// Function to display messages on the form
function setMsg(text, ok = true) {
  msgEl.style.color = ok ? 'green' : 'red';
  msgEl.textContent = text;
}

// Handle form submission
document.getElementById('submitBtn').addEventListener('click', async () => {
  const data = {
    fullname: document.getElementById('fullname').value.trim(),
    email: document.getElementById('email').value.trim(),
    number: document.getElementById('number').value.trim(),
    block: document.getElementById('block').value.trim(),
    lot: document.getElementById('lot').value.trim(),
    amenities: document.getElementById('amenities').value,
    bookingDate: document.getElementById('bookingDate').value,
    bookingTime: document.getElementById('bookingTime').value,
    durationHours: document.getElementById('durationHours').value
  };

  try {
    // Send data to Google Apps Script via POST request
    const res = await fetch(API_URL, {
      method: 'POST',
      body: JSON.stringify(data),
      headers: { 'Content-Type': 'application/json' },
      mode: 'cors'  // Corrected position of mode: 'cors'
    });

    // Log the response for debugging
    console.log(res);

    // Parse the result from the response
    const result = await res.json();
    console.log(result);  // Log the result for debugging

    if (result.result === 'success') {
      // Display success message and clear the form
      setMsg("Booking submitted! Please wait for the PMO to contact you for confirmation.");
      document.querySelectorAll('#fullname, #email, #number, #block, #lot, #amenities, #bookingDate, #bookingTime, #durationHours').forEach(el => el.value = '');
    } else {
      // If the response contains an error message, display it
      setMsg(result.error, false);
    }
  } catch (e) {
    // Handle errors and display error message
    setMsg("Error: " + e.message, false);
    console.error("Error:", e);  // Log error details for further debugging
  }
});

// Handle cancel button click
document.getElementById('cancelBtn').addEventListener('click', () => {
  // Clear all form inputs
  document.querySelectorAll('#fullname, #email, #number, #block, #lot, #amenities, #bookingDate, #bookingTime, #durationHours').forEach(el => el.value = '');
  // Display a success message that the form was cleared
  setMsg("Form cleared", true);
});