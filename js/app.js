for(let i = 0; i < 5; ++i) {
  createProduct(
    "https://content.rozetka.com.ua/goods/images/big_tile/658505873.jpg",
    "Колекційна фігурка Funko Pop Джон Сноу на Залізному Троні",
    1999,
    1599,
    5
  );
}

for(let i = 0; i < 5; ++i) {
  createProduct(
    "https://content2.rozetka.com.ua/goods/images/big_tile/581224198.webp",
    "Фігурка Фанко Поп Funko Pop Гра престолів Game of Thrones",
    1999,
    1399,
    5
  );
}

for(let i = 0; i < 5; ++i) {
  createProduct(
    "https://content2.rozetka.com.ua/goods/images/big_tile/658505470.webp",
    "Фігурка Funko Pop Тіріон Ланністер на залізному троні",
    1999,
    1399,
    5
  );
}

for(let i = 0; i < 5; ++i) {
  createProduct(
    "https://content1.rozetka.com.ua/goods/images/big_tile/475760899.jpg",
    "Фігурка Funko Pop Серсея Ланністер - Gersei",
    1999,
    999,
    5
  );
}


for(let i = 0; i < 5; ++i) {
  createProduct(
    "https://content.rozetka.com.ua/goods/images/big_tile/593010959.png",
    "Колекційна фігурка Funko Pop Exclusive Арья Старк",
    2999,
    1499,
    5
  );
}

for(let i = 0; i < 5; ++i) {
  createProduct(
    "https://m.media-amazon.com/images/I/61tfXSljDOL._AC_UL320_.jpg",
    "POP! TV: Game of Thrones - Daenerys (White Coat)",
    2559,
    1559,
    5
  );
}

for(let i = 0; i < 5; ++i) {
  createProduct(
    "https://m.media-amazon.com/images/I/712O0yK1OcL._AC_UL960_FMwebp_QL65_.jpg",
    "POP! TV: Game of Thrones Daenerys on Dragonstone Throne Collectible Figure",
    2999,
    2499,
    5
  );
}


function createProduct(image, description, oldPrice, price, rating) {

  const container = document.querySelector(".container");

  const div = document.createElement("div");
  div.classList.add("card");

  const img = document.createElement("img");
  img.src = image;
  img.classList.add("productImg");

  const itemDescription = document.createElement("p");
  itemDescription.textContent = description;
  itemDescription.classList.add("itemDescription");

  const priceBefore = document.createElement("p");
  priceBefore.textContent = oldPrice + " ₴";
  priceBefore.classList.add("oldPrice");

  const curPrice = document.createElement("p");
  curPrice.textContent = price + " ₴";
  curPrice.classList.add("newPrice");

  const itemRating = document.createElement("p");
  itemRating.textContent = "⭐".repeat(rating);
  itemRating.classList.add("stars");

  const availability = document.createElement("p");
  availability.textContent = "Є в наявності";
  availability.classList.add("availability");

  const cart = document.createElement("img");
  cart.src = "img/cart.svg";
  cart.classList.add("cart");

  const priceRow = document.createElement("div");
  priceRow.classList.add("priceRow");

  priceRow.append(curPrice, cart);

  div.append(img, itemDescription, itemRating, priceBefore, priceRow, availability);

  container.append(div);
}



