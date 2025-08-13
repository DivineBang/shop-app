export class Product {
  constructor(id, imageUrl, name, count, width, height, weight, comments = []) {
    this.id = id;
    this.imageUrl = imageUrl;
    this.name = name;
    this.count = count;
    this.size = { width, height };
    this.weight = weight;
    this.comments = comments; // масив коментарів
  }
}
