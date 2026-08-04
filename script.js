let cartCount = 0;
let totalSum = 0;
let cartItems = [];

// Add To Cart
function addToCart(id) {
  const product = products.find((item) => item.id === id);

  cartItems.push(product);

  cartCount++;
  totalSum += product.price;

  document.getElementById("cart-total").innerText = cartCount;
  document.getElementById("cart-count").innerText = cartCount;
  document.getElementById("sum-total").innerText = totalSum;
}

// Show Cart Modal
function showCart() {
  const modalItems = document.getElementById("modal-items");

  modalItems.innerHTML = "";

  if (cartItems.length === 0) {
    modalItems.innerHTML = `
      <div class="text-center py-10">
        <h2 class="text-2xl font-bold text-gray-500">
          🛒 Your Cart is Empty
        </h2>
      </div>
    `;

    document.getElementById("modal-total").innerText = 0;
    document.getElementById("cartModal").showModal();
    return;
  }

  cartItems.forEach((item, index) => {
    modalItems.innerHTML += `
      <div class="flex justify-between items-center border rounded-xl p-4 mb-4">

        <div class="flex gap-4">

          <img
            src="${item.img_url}"
            class="w-24 h-24 rounded-xl object-cover"
          >

          <div>

            <h2 class="font-bold text-lg">
              ${item.name}
            </h2>

            <p class="text-green-600 font-semibold mt-2">
              $${item.price}
            </p>

          </div>

        </div>

        <button
          onclick="removeItem(${index})"
          class="btn btn-error btn-sm text-white"
        >
          Remove
        </button>

      </div>
    `;
  });

  document.getElementById("modal-total").innerText = totalSum;

  document.getElementById("cartModal").showModal();
}

// Remove Item
function removeItem(index) {
  totalSum -= cartItems[index].price;

  cartItems.splice(index, 1);

  cartCount--;

  document.getElementById("cart-total").innerText = cartCount;
  document.getElementById("cart-count").innerText = cartCount;
  document.getElementById("sum-total").innerText = totalSum;

  showCart();
}

// Product Render
products.forEach((product) => {
  const productCard = document.createElement("div");

  productCard.innerHTML = `
    <div class="card bg-base-100 shadow-xl hover:shadow-2xl duration-300">

      <figure class="px-6 pt-6">
        <img
          src="${product.img_url}"
          class="rounded-xl h-64 w-full object-cover"
        />
      </figure>

      <div class="card-body text-center">

        <h2 class="card-title justify-center">
          ${product.name}
        </h2>

        <div class="flex justify-center gap-3">
          <p class="line-through text-gray-400">$200</p>
          <p class="text-2xl font-bold text-green-600">
            $${product.price}
          </p>
        </div>

        <button
          onclick="addToCart(${product.id})"
          class="btn btn-success text-white mt-3"
        >
          Add To Cart
        </button>

      </div>

    </div>
  `;

  document.getElementById("product-container").appendChild(productCard);
});
