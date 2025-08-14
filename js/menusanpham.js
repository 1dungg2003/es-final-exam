export default class sanpham {
  constructor(id, name, price, quantity, total) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.total = quantity * price;
  }
}
