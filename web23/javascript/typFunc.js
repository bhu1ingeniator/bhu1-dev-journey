
//? 1. anonymous function
//example-1
// function(){
//     console.log("this is a function");
// }

// --------------------------------------------------------------------------------

//? 2. named function
//example-1
// function greetings(){
//     console.log("hello world")
// }
// greetings()

// // --------------------------------------------------------------------------------

// //? 3. function with expression

// //example-1
// let wish = function greetings(){
//     console.log("function with expression")
// }
// wish();

// //example-2
// let res = function(){
//    console.log("Good Afternoon")
// }
// res();

// // --------------------------------------------------------------------------------

// //? 4. first class function
// //example-1
// let addition = function(n1, n2){
//     console.log(n1 + n2)
// }
// addition(5, 10);

// // --------------------------------------------------------------------------------

// //? 5. arrow function

// let arrFunc = () => {
//     console.log("i am a arrow function")
// }
// arrFunc();

// //!implicite return [without return keyword]

// let add = (n1, n2) => n1 + n2;
// console.log(add(10, 20));

// //!explicit return [with return keyword]
// let add1 = (n1, n2) => {
//     return n1 + n2;
// }
// console.log(add1(10, 20));






// // --------------------------------------------------------------------------------
// //? 6. immediately invoked function expression (IIFE)

// //example-1
// (function(){
//     console.log("this is IIFE function")
// })();

// //example-2
// (function(n1, n2) {
//     console.log(n1 + n2)
// })(10, 20)


// // --------------------------------------------------------------------------------
// //? 7. Nested function
// //example-1
// function parent(){
//     console.log("this is parent function")

//     function child(){
//         console.log("this is child function")
//     }
//     child();
// }   
// parent();

// //? javascript closure
// //example-1
// function parent1(){
//     console.log("parent function")
//     let a = 10;
//     let b = 20;
//     let c = 30;
//    console.log(a)
//    console.log(b)
//    console.log(c)
//     function child1(){
//         console.log("child function")
//         console.log(a)
//         console.log(b)
//         console.log(c)
//     }
//      child1();
// }
// parent1();

// //? {javascript currying}
// //example-1
// function parent2(){
//     console.log("parent function")

//     function child2(){
//         console.log("child function")
//     }
//     return child2;
// }
// parent2()();

// --------------------------------------------------------------------------------

//? 8. Higher order function
//? 9. Callback function

//example-1
// function add(n1,n2){
//     console.log(n1+n2);
// }
// function sub(n1,n2){
//     console.log(n1-n2);
// }
// function multiple(n1,n2){
//     console.log(n1*n2); 
// }   
// function operation(n1,n2,task){
//     task(n1,n2);
// }
// operation(10, 20, add);



//example-2
// function deposite(amount){
//     return console.log(`${amount}deposited successfully`);
// }
// function withdraw(amount){
//     return console.log(`${amount}withdraw successfully`);
// }
// function transfer(amount){
//     return console.log(`${amount}transfer successfully`);
// }

// function balance(amount){
//     let amount = 5000;
//     let bal = 0;
//     let total = bal + amount;
//     return console.log(`total balance is ${total}`);
// }

// function bank(amount, operation){
//     operation(amount)
// }
// bank(1000,deposite);
// bank(2000, balance);


// --------------------------------------------------------------------------------