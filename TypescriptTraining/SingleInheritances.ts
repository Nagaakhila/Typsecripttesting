class Animal{

    bark()
    {
        console.log("Animal is barking");
    }
}
 class Dog extends Animal{
      Move()
    {
        console.log("Animal is moving");
    }

 } 

 let d=new Dog()
 d.Move();
 d.bark();

 //multilevel inheritance

 class Garden{

    plant()
    {
        console.log("plantations");
    }
}
 class Rose  extends Garden{
      redrose()
    {
        console.log("its red rose");
    }

 } 
 class orange  extends Rose{
      orangerose()
    {
        console.log("its orange rose");
    }

 } 

 let o=new orange()
  o.orangerose();
  o.redrose();
  o.plant();




