let total = 0;

function showSection(id) {
    let sections = document.querySelectorAll(".section");
    sections.forEach(sec => sec.classList.remove("active"));

    document.getElementById(id).classList.add("active");
}

function addToCart(name, price) {
    let list = document.getElementById("cart-items");

    let li = document.createElement("li");
    li.innerText = name + " - ₹" + price;
    list.appendChild(li);

    total += price;
    document.getElementById("total").innerText = total;

    document.getElementById("cart-count").innerText =
        document.getElementById("cart-items").children.length;
}

function payNow(event) {
    event.preventDefault();
    alert("✅ Payment Successful! Order Placed.");
    location.reload();
}