const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Your order has been saved successfully!");

    orderForm.reset();
});