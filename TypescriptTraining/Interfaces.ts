// interface
 
interface Product{
    id : number;
    name : string;
    price : number;
    description?: string; // optional property
   
}
 
let item : Product = {
    id : 1,
    name : "Laptop",
    price : 999.99
}
 
console.log(item);
 
// implementing interface in class
 
interface Shape {
    name: string;
    area(): number;
}
 
class Circle implements Shape {
    name: string;
    radius: number;                    
    constructor(radius: number) {
        this.name = "Circle";
        this.radius = radius;
    }              
    area(): number {
        return Math.PI * this.radius * this.radius;
    }                  
}    
 
let circle = new Circle(5);
console.log(`Shape: ${circle.name}, Area: ${circle.area()}`);  
 