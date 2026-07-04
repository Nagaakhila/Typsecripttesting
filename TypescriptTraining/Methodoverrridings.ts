class Animal{
    name:string = "Hello hi"
display()
{
    console.log("This is display method")
}
}
class Move extends Animal{

    name: string=" Yes now"
    display()
{
    console.log("Hello this is displaying")
}
}

let move=new Move();
move.display();
console.log(move.name)

