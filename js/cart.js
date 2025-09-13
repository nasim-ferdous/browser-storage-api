const handleAddProduct = () => {
  const productEl = document.getElementById("product");
  const quantityEl = document.getElementById("quantity");
  const product = productEl.value;
  const quantity = Number(quantityEl.value);
  console.log("product and quantity:", product, quantity);
  displayProducts(product, quantity);
  addToCart(product, quantity);

  productEl.value = "";
  quantityEl.value = "";
};

const getCart = () => {
  let cart = {};
  const cartJson = localStorage.getItem("cart");
  if (cartJson) {
    cart = JSON.parse(cartJson);
  }
  console.log(cartJson);

  return cart;
};

const addToCart = (product, quantity) => {
  const cart = getCart();

  if (cart[product]) {
    cart[product] = cart[product] + quantity;
  } else {
    cart[product] = quantity;
  }

  console.log(cart);
  const cartString = JSON.stringify(cart);
  localStorage.setItem("cart", cartString);
};

const displayProducts = (product, quantity) => {
  const productContainer = document.getElementById("product-container");
  const li = document.createElement("li");
  li.innerText = `${product} : ${quantity}`;
  productContainer.appendChild(li);
};

// display product from local storage
const displayStoredProducts = () => {
  const cart = getCart();
  for (const product in cart) {
    const quantity = cart[product];
    console.log(product, quantity);
    displayProducts(product, quantity);
  }
};
displayStoredProducts();

/****
 *To save object/ array to local storage
 * 1-> convert the object to json string by using JSON.stringify
 * 2-> localStorage.setItem()
 */

/**
 * to get object/array from local storage
 * 1=> get the item from local storage and it will be in JSON string
 * 2=> convert the json string to js by using JSON.parse
 *
 */
