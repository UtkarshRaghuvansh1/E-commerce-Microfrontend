// import("products/ProductsIndex").then((fn) => fn());
import { mount } from "products/ProductsIndex";
import { mountCart } from "cart/CartShow";

console.log("Container loaded!!");

mount(document.getElementById("my-products"));
mountCart(document.getElementById("my-carts"));
