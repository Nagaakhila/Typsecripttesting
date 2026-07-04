function show<T>(VALUE:T):T{
    return VALUE;
}
console.log(show<number>(100));
console.log(show<string>("hello"));

//type inference

function display<T>(VALUE:T):T{
    return VALUE;
}

console.log(display(10));
console.log(display("John"));

//generic class

//class Box<T>
{
    //constructor(

        ////public value:T
    }{}
//}
//let b=new Box("hello");
//console.log(b.value);
