"use strict";
class Animal {
    name = "Hello hi";
    display() {
        console.log("This is display method");
    }
}
class Move extends Animal {
    name = " Yes now";
    display() {
        console.log("Hello this is displaying");
    }
}
let move = new Move();
move.display();
console.log(move.name);
