import faker from "faker";

/*
const cartText = `<div> You have added ${faker.random.number()} items to the cart</div>`;
document.getElementById("cart-dev").innerHTML = cartText;
*/

const mountCart = (elem) => {
  const cartText = `<div> You have added ${faker.random.number()} items to the cart</div>`;
  elem.innerHTML = cartText;
};

if (process.env.NODE_ENV === "development") {
  const elem = document.getElementById("cart-dev");

  if (elem) mountCart(elem);
}

export { mountCart };
