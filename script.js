// Existing modal logic
const modal = document.getElementById("modal");
const closeModal = document.getElementsByClassName("close")[0];

// Open modal on page load
window.onload = function() {
    modal.style.display = "flex";  // Show modal
};

// Close modal when the user clicks the close button
closeModal.onclick = function() {
    modal.style.display = "none";
};

// New coupon modal logic
const couponModal = document.getElementById("couponModal");
const closeCouponModal = document.getElementsByClassName("close-coupon")[0];
const getCouponBtn = document.getElementById("getCouponBtn");
const emailInput = document.getElementById("emailInput");
const couponCode = document.getElementById("couponCode");
const generatedCode = document.getElementById("generatedCode");
const error = document.getElementById("error");

// Open coupon modal (you can open it via any trigger like a button click)
document.addEventListener('DOMContentLoaded', function() {
    couponModal.style.display = "flex";  // Show coupon modal
});

// Close coupon modal
closeCouponModal.onclick = function() {
    couponModal.style.display = "none";
};

// Email validation and coupon generation
getCouponBtn.onclick = function() {
    const email = emailInput.value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailRegex.test(email)) {
        error.style.display = "none";
        couponCode.style.display = "block";
        generatedCode.textContent = generateCouponCode();
    } else {
        error.style.display = "block";
        couponCode.style.display = "none";
    }
};

// Function to generate a random coupon code
function generateCouponCode() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 8; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
}

// Slideshow functionality (unchanged)
let slideIndex = 0;
showSlides();

function showSlides() {
    let i;
    let slides = document.getElementsByClassName("slide");
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }
    slideIndex++;
    if (slideIndex > slides.length) {slideIndex = 1}    
    slides[slideIndex-1].style.display = "block";  
    setTimeout(showSlides, 3000); // Change slide every 3 seconds
}

// Event registration button action (unchanged)
const registerBtns = document.querySelectorAll('.register-btn');
registerBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Thank you for registering! We will send you further details soon.');
    });
});

let slideIndex1 = 1;
showSlides1(slideIndex1);

// Next/previous controls
function plusSlides1(n) {
    showSlides1(slideIndex1 += n);
}

// Thumbnail image controls
function currentSlide1(n) {
    showSlides1(slideIndex1 = n);
}

function showSlides1(n) {
    let i;
    let slides = document.getElementsByClassName("slide");
    let dots = document.getElementsByClassName("dot");
    if (n > slides.length) {slideIndex = 1}    
    if (n < 1) {slideIndex = slides.length}
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    slides[slideIndex-1].style.display = "block";  
    dots[slideIndex-1].className += " active";
}


