// =====================================
// 1. VARIABLES AND SCOPE
// =====================================

// Global variables
var canteenName = "Campus Canteen";

let cart = [];

const GST_RATE = 0.05;
const DISCOUNT_RATE = 0.10;

let orderCompleted = false;


// =====================================
// 2. JAVASCRIPT FUNCTIONS
// =====================================

// Function declaration
function addToCart(foodName, price) {

    if (orderCompleted) {
        alert("This order is already completed. Refresh to start again.");
        return;
    }

    let existingItem = cart.find(item => item.name === foodName);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: foodName,
            price: price,
            quantity: 1
        });
    }

    updateCart();

    alert(foodName + " added to your cart!");
}


// Function expression
const calculateSubtotal = function () {

    let subtotal = 0;

    cart.forEach(function (item) {
        subtotal += item.price * item.quantity;
    });

    return subtotal;
};


// Arrow function
const calculateDiscount = subtotal => subtotal * DISCOUNT_RATE;


// Arrow function for GST
const calculateGST = amount => amount * GST_RATE;


// Anonymous function
const showWelcome = function () {
    console.log("Welcome to " + canteenName);
};


// Immediately Invoked Function Expression (IIFE)
(function () {
    console.log("Campus Canteen initialized successfully!");
})();


// =====================================
// 3. SHOPPING CART FUNCTIONS
// =====================================

// Increase quantity
function increaseQuantity(index) {

    if (orderCompleted) return;

    cart[index].quantity++;

    updateCart();
}


// Decrease quantity
function decreaseQuantity(index) {

    if (orderCompleted) return;

    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
    }

    updateCart();
}


// Remove food item
function removeItem(index) {

    if (orderCompleted) return;

    cart.splice(index, 1);

    updateCart();
}


// Clear complete cart
function clearCart() {

    if (orderCompleted) return;

    if (cart.length === 0) {
        alert("Your cart is already empty!");
        return;
    }

    let answer = confirm("Are you sure you want to clear your cart?");

    if (answer) {
        cart = [];
        updateCart();
        alert("Your cart has been cleared!");
    }
}


// =====================================
// 4. UPDATE CART AND BILL
// =====================================

function updateCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.textContent = "Your cart is empty.";

    } else {

        cart.forEach(function (item, index) {

            let itemDiv = document.createElement("div");

            itemDiv.className = "cart-item";

            let foodName = document.createElement("h3");
            foodName.textContent = item.name;

            let price = document.createElement("p");
            price.textContent = "Price: ₹" + item.price;

            let quantity = document.createElement("p");
            quantity.textContent = "Quantity: " + item.quantity;

            let itemTotal = document.createElement("p");
            itemTotal.textContent =
                "Item Total: ₹" + (item.price * item.quantity);

            let increaseBtn = document.createElement("button");
            increaseBtn.textContent = "+";

            increaseBtn.addEventListener("click", function () {
                increaseQuantity(index);
            });

            let decreaseBtn = document.createElement("button");
            decreaseBtn.textContent = "-";

            decreaseBtn.addEventListener("click", function () {
                decreaseQuantity(index);
            });

            let removeBtn = document.createElement("button");
            removeBtn.textContent = "Remove";
            removeBtn.style.backgroundColor = "red";

            removeBtn.addEventListener("click", function () {
                removeItem(index);
            });

            itemDiv.appendChild(foodName);
            itemDiv.appendChild(price);
            itemDiv.appendChild(quantity);
            itemDiv.appendChild(itemTotal);
            itemDiv.appendChild(increaseBtn);
            itemDiv.appendChild(decreaseBtn);
            itemDiv.appendChild(removeBtn);

            cartItems.appendChild(itemDiv);

        });

    }

    // Calculate bill

    let subtotal = calculateSubtotal();

    let discount = calculateDiscount(subtotal);

    let taxableAmount = subtotal - discount;

    let gst = calculateGST(taxableAmount);

    let total = taxableAmount + gst;

    // Display bill

    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        gst.toFixed(2);

    document.getElementById("discount").textContent =
        discount.toFixed(2);

    document.getElementById("total").textContent =
        total.toFixed(2);

}


// =====================================
// 5. FOOD SEARCH - INPUT EVENT
// =====================================

const searchBox = document.getElementById("searchFood");

searchBox.addEventListener("input", function () {

    let searchValue = searchBox.value.toLowerCase();

    let foodCards = document.querySelectorAll(".food-card");

    foodCards.forEach(function (card) {

        let foodName = card.dataset.name.toLowerCase();

        if (foodName.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});


// Focus event
searchBox.addEventListener("focus", function () {
    searchBox.style.border = "2px solid orange";
});


// Blur event
searchBox.addEventListener("blur", function () {
    searchBox.style.border = "1px solid #ccc";
});


// Change event
searchBox.addEventListener("change", function () {
    console.log("Search completed: " + searchBox.value);
});


// Keyboard events
searchBox.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        console.log("Searching for: " + searchBox.value);
    }

});

searchBox.addEventListener("keyup", function () {
    console.log("Keyboard key released");
});


// =====================================
// 6. MOUSE EVENTS
// =====================================

const foodCards = document.querySelectorAll(".food-card");

foodCards.forEach(function (card) {

    card.addEventListener("mouseover", function () {
        card.style.backgroundColor = "#fff3e0";
    });

    card.addEventListener("mouseout", function () {
        card.style.backgroundColor = "white";
    });

    card.addEventListener("dblclick", function () {

        let name = card.dataset.name;

        alert("You selected: " + name);

    });

    card.addEventListener("mousedown", function () {
        console.log("Mouse button pressed");
    });

    card.addEventListener("mouseup", function () {
        console.log("Mouse button released");
    });

    card.addEventListener("mousemove", function () {
        // Mouse movement detected
    });

});


// =====================================
// 7. PLACE ORDER AND POPUP BOXES
// =====================================

function handlePlaceOrder() {

    if (cart.length === 0) {

        alert("Please add food to your cart first!");

        return;
    }

    let confirmation = confirm(
        "Are you sure you want to place your order?"
    );

    if (confirmation) {

        let customerName = prompt("Enter your name:");

        if (customerName === null) {
            alert("Order cancelled.");
            return;
        }

        customerName = customerName.trim();

        if (customerName === "") {
            alert("Please enter a valid name.");
            return;
        }

        let finalAmount = document.getElementById("total").textContent;

        alert(
            "Order placed successfully!\n\n" +
            "Customer: " + customerName + "\n" +
            "Final Bill: ₹" + finalAmount +
            "\n\nThank you for ordering from Campus Canteen!"
        );

        orderCompleted = true;

        // Disable further ordering actions
        document.querySelectorAll("#menu button").forEach(function (button) {
            button.disabled = true;
        });

        // Custom event
        const orderEvent = new CustomEvent("orderPlaced", {
            detail: {
                customer: customerName,
                amount: finalAmount
            }
        });

        document.dispatchEvent(orderEvent);

        // Remove the order button event listener
        document.getElementById("placeOrder")
            .removeEventListener("click", handlePlaceOrder);

    }

}


// =====================================
// 8. EVENT TRIGGERS
// =====================================

// DOM event property
document.getElementById("clearCart").onclick = function () {
    clearCart();
};


// addEventListener
document.getElementById("placeOrder")
    .addEventListener("click", handlePlaceOrder);


// Custom event listener
document.addEventListener("orderPlaced", function (event) {

    console.log("Order Details:", event.detail);

});


// Window load event
window.addEventListener("load", function () {

    console.log("Campus Canteen website loaded!");

    showWelcome();

});


// DOMContentLoaded event
document.addEventListener("DOMContentLoaded", function () {

    console.log("HTML document loaded successfully!");

});


// Resize event
window.addEventListener("resize", function () {

    console.log("Window size changed!");

});


// Scroll event
window.addEventListener("scroll", function () {

    console.log("Page scrolling detected!");

});


// =====================================
// 9. INITIALIZE APPLICATION
// =====================================

updateCart();