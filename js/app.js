class Product{
  imageUrl;
  description;
  oldPrice;
  price;
  rating;

  constructor(imageUrl, description, oldPrice, price, rating) {
    this.imageUrl = imageUrl;
    this.description = description;
    this.oldPrice = oldPrice;
    this.price = price;
    this.rating = rating;
  }

  createCard() {
    const div = document.createElement("div");
    div.classList.add("card");

    const img = document.createElement("img");
    img.src = this.imageUrl;
    img.classList.add("productImg");

    const itemDescription = document.createElement("p");
    itemDescription.textContent = this.description ;
    itemDescription.classList.add("itemDescription");

    const priceBefore = document.createElement("p");
    priceBefore.textContent = this.oldPrice + " ₴";
    priceBefore.classList.add("oldPrice");

    const curPrice = document.createElement("p");
    curPrice.textContent = this.price + " ₴";
    curPrice.classList.add("newPrice");

    const itemRating = document.createElement("p");
    itemRating.textContent = "⭐".repeat(this.rating);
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

    return div;
    // container.append(div);
  }
}

const product1 = new Product(
  "https://content.rozetka.com.ua/goods/images/big_tile/658505873.jpg",
  "Колекційна фігурка Funko Pop Джон Сноу на Залізному Троні",
  1999,
  1599,
  5
);

const product2 = new Product(
  "https://content2.rozetka.com.ua/goods/images/big_tile/581224198.webp",
  "Фігурка Фанко Поп Funko Pop Гра престолів Game of Thrones",
  1999,
  1399,
  5
);

const product3 = new Product(
  "https://content2.rozetka.com.ua/goods/images/big_tile/658505470.webp",
  "Фігурка Funko Pop Тіріон Ланністер на залізному троні",
  1999,
  1399,
  5
);

const product4 = new Product(
  "https://content1.rozetka.com.ua/goods/images/big_tile/475760899.jpg",
  "Фігурка Funko Pop Серсея Ланністер - Gersei",
  1999,
  999,
  5
);

const product5 = new Product(
  "https://content.rozetka.com.ua/goods/images/big_tile/593010959.png",
  "Колекційна фігурка Funko Pop Exclusive Арья Старк",
  2999,
  1499,
  5
);

const product6 = new Product(
  "https://m.media-amazon.com/images/I/61tfXSljDOL._AC_UL320_.jpg",
  "POP! TV: Game of Thrones - Daenerys (White Coat)",
  2559,
  1559,
  5
);

const product7 = new Product(
  "https://m.media-amazon.com/images/I/712O0yK1OcL._AC_UL960_FMwebp_QL65_.jpg",
  "POP! TV: Game of Thrones Daenerys on Dragonstone Throne Collectible Figure",
  2999,
  2499,
  5
);

const products = [product1, product2, product3, product4, product5, product6, product7];
const container = document.querySelector(".container");

for(let j = 0; j < 5; ++j) {
  for(let i = 0; i < products.length; ++i) {
    container.append(products[i].createCard());
  }
}

