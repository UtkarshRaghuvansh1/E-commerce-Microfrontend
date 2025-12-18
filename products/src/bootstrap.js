import faker from "faker";
/*
################### Earlier Implementation #################
console.log("Product Index Loaded!!");

let prducts = "";

for (let i = 0; i < 8; i++) {
  const name = faker.commerce.productName();
  prducts += `<div> ${name}</div>`;
}

document.getElementById("dev-products").innerHTML = prducts;
console.log(prducts);
*/

// ##################### Newer Implementation ###############
/*
Situation #1 
- Running the file in development in Isolation 
- We are using local index.html with an Assumption 
    that is and element exist with an ID of dev-products 
- And we want to render our app mmediately into that element
*/

/*
Situation #2
- We are running our application or file in Production through our Container App 
- So there is no Gaurrentte that an element with an ID dev-products exist 
- And we do not want to render our app immediately into that element 
*/

// ==> To handle these 2 condition need to refactor our code

const mount = (elem) => {
  console.log("Product Index Loaded!!");

  let prducts = "";

  for (let i = 0; i < 8; i++) {
    const name = faker.commerce.productName();
    prducts += `<div> ${name}</div>`;
  }
  elem.innerHTML = prducts;
};

if (process.env.NODE_ENV === "development") {
  // In webpack config we have mention the properties mode as development
  const elem = document.getElementById("dev-products");

  if (elem) {
    mount(elem);
  }
}

export { mount };
