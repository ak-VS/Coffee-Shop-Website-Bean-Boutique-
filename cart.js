function addToCart(name, description, image, price, quantityId) {
    const quantity = parseInt(document.getElementById(quantityId).value) || 1;
    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

    // Check if item is already in cart
    const existingItem = cartItems.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cartItems.push({ name, description, image, price, quantity });
    }

    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    alert(name + " has been added to the cart!");
}

function displayCartItems() {
    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    const cartItemsContainer = document.getElementById('cartItems');
    cartItemsContainer.innerHTML = '';
    let total = 0;

    if (cartItems.length === 0) {
        cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
        return;
    }

    cartItems.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        cartItemsContainer.innerHTML += `
            <div class="cart-item">
                <div style="display: flex; align-items: center;">
                    <img src="${item.image}" alt="${item.name}">
                    <div>
                        <strong>${item.name}</strong> - ${item.quantity} x ₹${item.price} = ₹${itemTotal}
                    </div>
                </div>
                <button class="remove-button" onclick="removeFromCart('${item.name}')">Remove</button>
            </div>
        `;
    });

    document.getElementById('cartTotal').innerHTML = `<strong>Total: ₹${total}</strong>`;
}

function removeFromCart(itemName) {
    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    cartItems = cartItems.filter(item => item.name !== itemName);
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    displayCartItems();
}

function openModal() {
    document.getElementById('paymentModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('paymentModal').style.display = 'none';
}

function completePayment(method) {
    //Get the answer from the CAPTCHA input
    const userAnswer = document.getElementById('captchaAnswer').value;
    
    // Check if the answer is correct
    if (userAnswer !== "8") { // Change this to the correct answer for your CAPTCHA question
        alert("Please answer the CAPTCHA correctly.");
        return; // Exit the function if CAPTCHA is not solved correctly
    }

    // Show success message
    const successMessage = document.getElementById('successMessage');
    successMessage.innerHTML = `Payment successful using ${method}!`;
    successMessage.style.display = 'block';

    // Hide the modal
    closeModal();

    // Hide the success message after 2 seconds
    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 2000);
}

displayCartItems();
