// const heading = document.getElementById("Main-heading");
// console.log(heading  );


// //Selecting elements using querySelector
// const headings = document.querySelectorAll(".Item");
// console.log(headings);


// const head = document.querySelector(".Item");
// console.log(head);

// //Selecting elements based on attributes
// // const featured = documents.querySelector('[class="section1"]');
// // console.log(featured);

// const head2 =  document.getElementsByClassName("Item")
// console.log(head2)


// //Modifying elements
// const examplediv = document.getElementById("Main-heading")
// console.log(examplediv.textContent)
// // inserting a new text content into your  html
// examplediv.textContent  = "how are you";
// // inserting a new html tag into your html

// //examplediv.innerHTML =  "<a href='#'>click me</a>";

// const buton = document.getElementById("button");
//    Object.assign(buton.style, {
//     backgroundColor: "green", 
//    }) 
// buton.classList.add("clickme-button"); //adding class  names using javascript

// const  section = document.querySelector(".section1")
// console.log(section)
// section.classList.add("Section-1button")
// section.classList.remove("section1") //removinng class name
// section.classList.toggle("Section1class")  //if a class name is present it would remove it and if its not it would add it
// section.className = "asectionclass";   // it is used to change all the class names onn your elements

// // const  image = document.getElementById("image1");
// // console.log(image.alt)
// //  image.alt = "A website image";
// //   image.src = './aboutus.PNG';
  
//   //styling attributes using css
//   // image.style.width = "50%";
//   // Object.assign(image.style, {
//   //  borderRadius:  "20%",
//   // })
 
//   //changing content using set attribute
//   //image.setAttribute('src' ,'./aboutus.png')
 
//   //Events 
//   buton.addEventListener('dblclick', function() {
//     alert("button was clicked")
//   })

//   const  box =  document.querySelector(".box");
//   box.addEventListener("mouseover", function(event) {
//     this.style.backgroundColor = "brown";
//     console.log(event)
//   });
//   //keydown event listener
//   const input = document.querySelector(".textinput")
//   input.addEventListener('keydown', function(event){
//     console.log("key was pressed");
//      //console.log(event.key)
//   if(event.key === 'Enter'){
//     console.log(this.value)//to get the value of what was inputed my the user after submitting it
//     console.log('The form has been submitted')
//   }
//   }); 
//  function getmyText(){
//   let username = document.getElementById("myText").value;
//  document.getElementById("myH1").textContent = `Welcome ${username}`;
//  }
 

//  converting  strings to boolean, boolean to strinngs, strings to numbers, numbers to strings, boolean to numbers and numbers to boolean 
//  converting strings to number
// 


// let pi = 3.142;
// let radius;
// let circumference;

// document.getElementById("mySubmit").onclick = function(){
//    radius = document.getElementById("myinput").value
//    radius = Number(radius);
//    circumference = 2 * pi * radius;
//    console.log(circumference)
//    document.getElementById("myanswer").textContent = `your answer is ${circumference}cm`;
// }



/*   const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const increaseBtn = document.getElementById("increaseBtn");
const countLabel =document.getElementById("countlabel");
let count = 0;

increaseBtn.onclick = function(){
   count++;
   countLabel.textContent =  count;
}
decreaseBtn.onclick = function(){
   count--;
   countLabel.textContent =  count;
}
resetBtn.onclick = function(){
   count=0
    countLabel.textContent =  count;
}

// using math in javascript
console.log(Math.PI)
console.log(Math.E)

// Random number genrator
let randomNumber = Math.floor(Math.random() * 6)
console.log(randomNumber, typeof randomNumber)

const mybtn = document.getElementById("mybtn");
const myh3 = document.getElementById("myh3");
let max = 6;
let min = 1;
let randomNum;

mybtn.onclick = function(){
   randomNum  = Math.floor(Math.random() * max) + min;
   document.getElementById("myh3").textContent = randomNum;
 }
*/  



// creating a javascript function by making a submit button responsible

let username =  prompt.("what is your name")
console.log(username)