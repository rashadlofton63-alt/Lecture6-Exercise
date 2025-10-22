//var car={
//    name:['Range','Rover'],
//    type: 'SUV',
//    year: "2024",
//    color: 'Purple',
//    start: function(){
//        return 'The car has started';
//    }
//}
//console.log(car.start());

 //let person={
 //   firstname: "John",
 //   lastname: "Doe",
 //   age: 25,
 //   city: "Lancaster",
 //   ocupation:"Student",
 //   fullName: function(){
 //       return this.firstname + " " + this.lastname;
 //   },
 //   greeting: function(){
 //       return "Hello, my name is " + this.fullName() + ". I am " + this.age + " years old";
 //   }
 //};

 //const student = {
 //   name: ['John', 'Doe'],
 //   age: 21,
 //   courses: ["computer science", "math", "physics"]
//
 //}
 //console.log(student.name)
 //console.log(student.age)
 //console.log(student.courses);
 
 
 
 
 //let text = '{"type": "laptop", "model": "Mackbook Pro", "price": 1500}';
 //console.log(text);
 //let object = JSON.parse(text)
 //let str = JSON.stringify(object);
 //
 //console.log(object)
 //console.log(object.type)
 //console.log(object['model'])

//class Person{
//    constructor(name, age){
//        this.name = name;
//        this.age = age;
//    }
//    greeting(){
//        alert(`Hi, I'm ${this.name} and I'm ${this.age} years old.`);
//
//    }
//}
//let p = new Person("John", 30);
//p.greeting();
// function info(){
//    console.log('the name is ${this.name} and the age is ${thisage}');
//}

class BankAccount{
    constructor(owner, balance,){
        this.owner = owner;
        this.balance = balance;
        
    }
}
 deposit(amount);{
    this.balance += amount;
 }
 withdraw(amount);{
    if(amount > this.balance){
        console.log('Insufficient funds');
    }
}