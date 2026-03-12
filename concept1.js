// 1. JavaScript Prototype
// Let me explain the various way of creating objects in JavaScript. One of the ways to create objects in JavaScript is the constructor function. Consider the below constructor function:

//library system (Example:1)
function Library(name,author){ 
    this.name = name,
    this.author = author, 

    this.getInfo = function(){
         return `this book is ${name} by ${author}`
    }
}
var objlib1 = new Library('Kaisa Kutta Hai Tu','Rahgir')

//Example:2
function Bike(model,color){ 
    this.model = model,
    this.color = color, 
 
    this.getDetails = function(){ 
         return this.model + 'Bike is' + this.color
    }
}
var bikeobj1 = new Bike('BMW','RED')

console.log(bikeobj1.getDetails());
console.log(objlib1.getInfo());
