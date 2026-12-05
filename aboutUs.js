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