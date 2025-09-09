document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  alert("Booking submitted successfully!");

  // You could also collect the values here using:
  // document.querySelector('input[type="text"]').value etc.
});
