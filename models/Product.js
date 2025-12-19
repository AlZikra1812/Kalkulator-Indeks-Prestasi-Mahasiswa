class Product {
  constructor(name, price, score) {
    this.name = name;
    this.price = price;
    this.score = score;
  }

  static data = [];

  static add(item) {
    this.data.push(item);
  }

  static getAll() {
    return this.data;
  }
}

module.exports = Product;
