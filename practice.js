// if statement
let age = prompt("enter your age")
if(age >= 18){
    console.log("You are eligible for drivers lincense")
} else if(age == 17){
    console.log("you can obtain a learners permit")
}else{
    console.log("wait till you turn 18")
}


// LOOPS
// using the for loop
// for (initialization; condition; increment){ code to run.......}
for(a = 1; a <= 10; a++){
    console.log(a)
}

// using while  loop used when you dont know how many types to loop
let count = 1;
while( count <= 5 ){
    console.log(count);
    count++;
}

// password guessing game
let correctPassword = "1234";
let userPassword = ""
let attempts = 0;

while( correctPassword !== userPassword && attempts <= 3){
    userPassword = prompt("enter your password")
    attempts++;
    console.log(`Attempts ${attempts}`)
}
// Loop control break and continue

// function types of function: func
//function declaration; hoisted function, here a function can be called before it is been declared.
greet();
function  greet(){
    console.log("hello user")
}

// function expression
const sayHello = function (me) {
    return `Hello + ${me}`;
};
console.log(sayHello("Dara"))

// Arrow function
const greetPerson3 = (name2) => {
    return `Hello ${name2}`
};
console.log(greetPerson3("Person 3"))


// passing parameters to arrow function 
let arithmetic = (d, e) =>{
    return d + e;
}
console.log(arithmetic(10, 20))

// function functionName(parameter)
function hello(name){
    console.log(`Hello, ${name} welcome to my webpage`);
}
// passing an argument to a function
let name = prompt("enter your name");
hello(name)

// using a function to add numbers 
function addNumbers(a, b){
    console.log(a + b)
}
addNumbers(2,3)

// using return in javascript
function add(a, b, c){
    return  a + b + c;
}
let result = add(1, 2, 10);
console.log(result);

// creating a calculator that can perform operation on 2 numbers
function calculation(operation, num1, num2){
    if (operation === "summation"){
       return num1 + num2;
    }
    else if(operation === "subtraction")
        return num1 - num2;
    else if(operation === "division")
        return num1 / num2;
}
console.log(calculation("summation", 3, 6));

function testScope () {
    let localVar = "I am a boy";
    console.log(localVar)
}
testScope()



// chaining of methods
let text = "REAL LIFE EXPERIENCE";
console.log(text.toLowerCase().includes("r"))  


function isValidEmail(email) {
    return email.toLowerCase().includes("@") && email.toLowerCase().includes(".");
}
console.log(isValidEmail("darasimiolaopa@gmail.com"));



// DOM Manipulation
console.log(document)
console.log(document.URL)

// getting elements by id
let headerText = document.getElementById("main-heading");
console.log(headerText)
// getting element by queryselector woth id
const text2 = document.querySelector("#div-content")
console.log(text2);
// using querySelector when  getting element using class name adding all selects all elements  with that class name
const firstItem = document.querySelectorAll(".item");
console.log(firstItem)
// selecting  using attribute
const featuredElement = document.querySelector('[class="featured"]');
console.log(featuredElement);

// example of an array
const animals =  ["dogs" , "cat" , "shark" , true , 5] 
console.log(animals)

// modifying element 
const  paragraphOne = document.getElementById("paragraph1");
console.log(paragraphOne.textContent);
console.log(paragraphOne.innerHTML);

paragraphOne.textContent = "This is a changed text content";

// Modifying html attributes using javascript e.g id, class, src.......
const image = document.querySelector(".image1");
console.log(image.src);
console.log(image.alt);

// using this method will help to change the image on your webpage
// image.src = "./WhatsApp Image 2025-10-11 at 22.38.59 (1).jpeg";  

// using setAttribute
image.setAttribute('src' , './WhatsApp Image 2025-10-11 at 22.38.59 (1).jpeg');

// having access to all  the styles in your css
image.style.borderRadius = "20px";
// ng multiple styles to using javaScript
Object.assign(image.style, {
    width: "600px",
    height: "500px",
});

// adding and removing classes
const button1 = document.querySelector(".mybtn");
// classlist allows us to add and remove class
button1.classList.add("button1");/* this works by addinng a new class name to the  existing ones*/
button1.classList.remove("mybtn");/* this works by  removing a class name from the existinng ones*/
button1.classList.toggle("activebtn");/* toggle works by checking if an element has a class name if it dosent  have then it will add it and vice versa */
button1.className = "New-classname";/* this will remove all previous class names added and add a new one*/

/* 
Events: Adding eventListner, how to add event listner: 
element.addEventListner("event type", callbackfunction(){
   console.log("button was clicked")
   alert("Hello from event listner")
})
   "dblclick" means double click
*/
button1.addEventListener("click" , function() {
    alert("button was clicked")
})
image.addEventListener("mouseover" , function(event) {
    this.style.width = "400px";
    console.log(event);
    // Object.assign(image.style, {
    //     width: "400px"
    // })
});

const input =  document.querySelector('.text-input');
input.addEventListener("keyup" ,  function(event) {
    console.log("key was pressed.");
    console.log(event)
    console.log(event.key); /* to get the key thet was pressed we use event.key*/
    if (event.key === 'Enter'){
        console.log("submitted the form");
        console.log(input.value);
    }
});



// Looping through arrays gives you access to elements inside an array
/* const elements = document.querySelectorAll("li")
elements.forEach(function(item){
   item.addEventListner('click' , function()
   console.log(item.textContent);
   )
})
   */

const text1 = document.getElementById("my-text");
const decreaseBtn = document.getElementById("decrease-btn");
const increaseBtn = document.getElementById("increase-btn");
const resetBtn = document.getElementById("reset-btn")
let counnt = 0;

// decreaseBtn.onclick = (){
//     counnt--;
//     text1.textContent = counnt;
// }

decreaseBtn.addEventListener('click' ,  function(event){
    counnt--;
    text1.textContent = counnt;
});

increaseBtn.addEventListener('click' , function(event){
    counnt++;
    text1.textContent = counnt;
});

resetBtn.addEventListener('click' , function(event){
    counnt = 0;
    text1.textContent  =  counnt;
});

const myH1  = document.getElementById("myh1");
const rollBtn = document.getElementById("roll");

rollBtn.addEventListener('click' , function(){
   const userInput = Number(document.getElementById("user-input").value);
   let randomNum = Number(Math.floor(Math.random() * 6) + 1);

   myH1.textContent = randomNum;
   if(userInput === randomNum){
    console.log("you did well")
   }
   else{
    console.log("try again")
   }
});



const myCheckBox = document.getElementById("myCheckBox");
const visaCard = document.getElementById("visabtn");
const masterCard = document.getElementById("mastercardbtn");
const payPalCard = document.getElementById("paypalbtn");
const subResult = document.getElementById("subResult");
const paymentResult = document.getElementById("paymentResult");
const submitBtn = document.getElementById("mysubmit");

submitBtn.addEventListener('click' , function()  {

    if(myCheckBox.checked){
        subResult.textContent = 'You are subscribed'
    }
    else{
        subResult.textContent = 'You  are not subscribed'
    }

    if(visaCard.checked){
        paymentResult.textContent = 'You are paying with Visa'
    }

    else if(masterCard.checked){
        paymentResult.textContent = 'You are paying with MasterCard'
    }

    else if(payPalCard.checked){
        paymentResult.textContent = 'You are paying with Paypal'
    }
    else{
        paymentResult.textContent = 'Select a payment method'
    }
})