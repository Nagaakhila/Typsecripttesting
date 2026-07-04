"use strict";
class calculator {
    add(a, b) {
        return a + b;
    }
}
let cal = new calculator();
console.log(cal.add(10, 20));
console.log(cal.add("hello", "TS"));
