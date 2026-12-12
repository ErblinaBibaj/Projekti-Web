let images = [
    "images/milkaCake.png",
    "images/ForestFruitCake.png",
    "images/rafaeloCake.png"
];

let index = 0;

function nextImage() {
    index++;

    if (index >= images.length) {
        index = 0;
    }

    document.getElementById("sliderImage").src = images[index];
}

function previousImage() {
    index--;

    if (index < 0) {
        index = images.length - 1;
    }

    document.getElementById("sliderImage").src = images[index];
}


const cartBtn = document.getElementById('cartBtn');
const cartPanel = document.getElementById('cartPanel');
const cartClose = document.getElementById('cartClose');
const overlay = document.getElementById('overlay');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const cartOrder = document.getElementById('cartOrder');