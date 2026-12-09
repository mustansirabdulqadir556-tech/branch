
// Food Products

var foods = [
    {
        name: "Classic Burger",
        category: "Burger",
        price: 550,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
        name: "Cheese Burger",
        category: "Burger",
        price: 650,
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=500"
    },
    {
        name: "Pepperoni Pizza",
        category: "Pizza",
        price: 1200,
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500"
    },
    {
        name: "Cheese Pizza",
        category: "Pizza",
        price: 1400,
        image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=500"
    },
    {
        name: "Cold Drink",
        category: "Drinks",
        price: 150,
        image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=500"
    },
    {
        name: "Fresh Juice",
        category: "Drinks",
        price: 250,
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500"
    }
];

var cart = [];

// Display Food

function displayFood(items) {

    var container = document.getElementById("foodContainer");

    container.innerHTML = "";

    items.forEach(function(food) {

        container.innerHTML += `
            <div class="food-card">
                <img src="${food.image}" alt="${food.name}">
                <h3>${food.name}</h3>
                <p>Rs. ${food.price}</p>
                <button onclick="addToCart('${food.name}')">
                    Add to Cart
                </button>
            </div>
        `;

    });

}

// Filter Food

function filterFood(category) {

    if (category === "All") {
        displayFood(foods);
    }
    else {
        var filtered = foods.filter(function(food) {
            return food.category === category;
        });

        displayFood(filtered);
    }

}

// Search Food

function searchFood() {

    var search = document.getElementById("search").value.toLowerCase();

    var result = foods.filter(function(food) {
        return food.name.toLowerCase().includes(search);
    });

    displayFood(result);

}

// Add to Cart

function addToCart(name) {

    var selectedFood = foods.find(function(food) {
        return food.name === name;
    });

    cart.push(selectedFood);

    updateCart();

}

// Update Cart

function updateCart() {

    var cartItems = document.getElementById("cartItems");

    var total = 0;

    cartItems.innerHTML = "";

    cart.forEach(function(item, index) {

        total += item.price;

        cartItems.innerHTML += `
            <div class="cart-item">
                ${item.name} - Rs. ${item.price}

                <button class="remove-btn"
                onclick="removeItem(${index})">
                    Remove
                </button>
            </div>
        `;

    });

    document.getElementById("total").innerText = total;

    document.getElementById("cartCount").innerText = cart.length;

}

// Remove Cart Item

function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}

// Show Cart

function showCart() {

    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });

}

// Contact Form

document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("contactMessage").innerText =
        "Thank you! Your message has been received.";

    this.reset();

});

// Initial Display

displayFood(foods);
