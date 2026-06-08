let cart = [];

function addToCart(name, price) {

  cart.push({
    name: name,
    price: price
  });

  updateCart();
}

function updateCart() {

  let cartItems =
    document.getElementById("cart-items");

  let cartCount =
    document.getElementById("cart-count");

  let total =
    document.getElementById("total");

  cartItems.innerHTML = "";

  let totalPrice = 0;

  cart.forEach((item, index) => {

    totalPrice += item.price;

    let li = document.createElement("li");

    li.innerHTML =
      `${item.name} - ₹${item.price}
      <button onclick="removeItem(${index})">
      ❌
      </button>`;

    cartItems.appendChild(li);
  });

  cartCount.textContent = cart.length;
  total.textContent = totalPrice;
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

document
.getElementById("checkout-btn")
.addEventListener("click", () => {

  if(cart.length === 0){
    alert("Cart is empty!");
  }else{
    alert("Order Placed Successfully 🎉");
  }

});

function searchProduct() {

  let input = document
    .getElementById("search")
    .value
    .toLowerCase();

  let products =
    document.querySelectorAll(".product");

  products.forEach(product => {

    let name =
      product.querySelector("h3")
      .textContent
      .toLowerCase();

    if (name.includes(input)) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }

  });
}