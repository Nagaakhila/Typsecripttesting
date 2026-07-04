"use strict";
// interface
let item = {
    id: 1,
    name: "Laptop",
    price: 999.99
};
console.log(item);
class Circle {
    name;
    radius;
    constructor(radius) {
        this.name = "Circle";
        this.radius = radius;
    }
    area() {
        return Math.PI * this.radius * this.radius;
    }
}
let circle = new Circle(5);
console.log(`Shape: ${circle.name}, Area: ${circle.area()}`);
