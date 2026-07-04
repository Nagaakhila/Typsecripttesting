"use strict";
class Employee {
    //data members and methods
    id = 101;
    name = "John Doe";
    department = "IT";
    //this keyword is used to refer to class level instance variables
    display() {
        let id = 201;
        console.log(`Employee ID: ${id}`);
        //console.log(`Employee id :${this.id}`);
        console.log(`Employee Name:${this.name}`);
        console.log(`Employee Department:${this.department}`);
    }
}
let e1 = new Employee();
e1.display();
//constructor and method
class Person {
    id;
    name;
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    display() {
        console.log(this.id, this.name);
    }
}
let p1 = new Person(1, "Alice");
p1.display();
//Inheritance in typescript
class C1 {
    greet() {
        console.log("hello");
    }
}
class C2 extends C1 {
    display() {
        console.log("hello hii welcome");
    }
}
let c2 = new C2();
c2.display();
c2.greet();
