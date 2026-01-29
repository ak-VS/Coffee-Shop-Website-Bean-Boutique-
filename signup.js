       // Modal functionality
       var modal = document.getElementById("signupModal");
       var btns = document.getElementsByClassName("signup-btn");
       var span = document.getElementsByClassName("close")[0];
       var signupForm = document.getElementById("signupForm");
       var successMessage = document.getElementById("successMessage");

       for (var i = 0; i < btns.length; i++) {
           btns[i].onclick = function() {
               modal.style.display = "block";
           };
       }

       span.onclick = function() {
           modal.style.display = "none";
           successMessage.style.display = "none"; // Hide success message when closing modal
           signupForm.reset(); // Reset form fields
       };

       window.onclick = function(event) {
           if (event.target == modal) {
               modal.style.display = "none";
               successMessage.style.display = "none"; // Hide success message when closing modal
               signupForm.reset(); // Reset form fields
           }
       };

       signupForm.onsubmit = function(event) {
           event.preventDefault(); // Prevent default form submission
           modal.style.display = "none"; // Close modal
           successMessage.style.display = "block"; // Show success message
           signupForm.reset(); // Reset form fields
       };
       // Get the modals
var signupModal = document.getElementById("signupModal");
var successModal = document.getElementById("successModal");

// Get the <span> element that closes the modals
var closeSignupModal = document.getElementsByClassName("close")[0];
var closeSuccessModal = document.getElementsByClassName("close-success")[0];

// When the user clicks on <span> (x), close the sign-up modal
closeSignupModal.onclick = function() {
    signupModal.style.display = "none";
}

// When the user clicks on <span> (x), close the success modal
closeSuccessModal.onclick = function() {
    successModal.style.display = "none";
}

// When the user clicks anywhere outside of the modals, close them
window.onclick = function(event) {
    if (event.target == signupModal) {
        signupModal.style.display = "none";
    }
    if (event.target == successModal) {
        successModal.style.display = "none";
    }
}

// Handle form submission
document.getElementById("signupForm").onsubmit = function(event) {
    event.preventDefault(); // Prevent default form submission
    signupModal.style.display = "none"; // Close the sign-up modal
    successModal.style.display = "block"; // Show the success modal
}
