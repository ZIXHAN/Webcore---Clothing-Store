document.addEventListener("DOMContentLoaded", function(){

const products = [

{name:"Crimson Web Sneakers",price:2799,image:"image/shoes.jpeg"},
{name:"Spider Shield Phone Case",price:799,image:"image/phonecase.webp"},
{name:"Venom Bass Headphones",price:4999,image:"image/headphones.webp"},
{name:"Venom Strike Hoodie",price:2799,image:"image/hoodie.jpeg"},
{name:"Spider Web Joggers",price:1699,image:"image/joggers.jpeg"},
{name:"Venom Web Pants",price:1799,image:"image/blackpants.jpeg"},
{name:"Shadow Spider Tee",price:1299,image:"image/Shadow Spider Tee.jpeg"},
{name:"White Venom Tee",price:1199,image:"image/tshirt1.jpeg"},
{name:"Minimal Spider Tee",price:1199,image:"image/tshirt2.jpeg"},
{name:"Spider Fang Pendant",price:699,image:"image/Spider Fang Pendant.jpeg"},
{name:"Venom Web Pendant",price:749,image:"image/Venom Web Pendant.jpeg"},
{name:"Webcore Spider Jacket",price:2499,image:"image/Webcore Spider Jacket.jpeg"}

]

const grid = document.getElementById("product-grid")
const cartPanel = document.getElementById("cart-panel")
const cartBtn = document.querySelector(".cart")

let cart = []
let total = 0

// CREATE PRODUCTS

products.forEach((product,index)=>{

const card = document.createElement("div")
card.className = "product"

card.innerHTML = `
<img src="${product.image}">
<h3>${product.name}</h3>
<p class="price">₹${product.price}</p>
<button class="add" data-index="${index}">Add to Cart</button>
`

grid.appendChild(card)

})


// ADD TO CART CLICK

document.addEventListener("click",function(e){

if(e.target.classList.contains("add")){

const index = e.target.getAttribute("data-index")

cart.push(products[index])

updateCart()

cartPanel.classList.add("open")

}

})


// REMOVE ITEM

document.addEventListener("click",function(e){

if(e.target.classList.contains("remove")){

const index = e.target.getAttribute("data-index")

cart.splice(index,1)

updateCart()

}

})


// UPDATE CART

function updateCart(){

const cartList = document.getElementById("cart-items")

cartList.innerHTML = ""

total = 0

cart.forEach((item,i)=>{

total += item.price

const li = document.createElement("li")

li.className = "cart-item"

li.innerHTML = `
<span>${item.name}</span>
<span>₹${item.price}</span>
<button class="remove" data-index="${i}">X</button>
`

cartList.appendChild(li)

})

document.getElementById("cart-count").innerText = cart.length
document.getElementById("total").innerText = total

}


// CART OPEN

cartBtn.addEventListener("click",function(e){

e.stopPropagation()

cartPanel.classList.toggle("open")

})


// CLOSE CART WHEN CLICK OUTSIDE

document.addEventListener("click",function(e){

if(!cartPanel.contains(e.target) && !cartBtn.contains(e.target)){

cartPanel.classList.remove("open")

}

})


// CHECKOUT

document.querySelector(".checkout").onclick = function(){

if(cart.length === 0){

alert("Your cart is empty")

return

}

alert("Order placed successfully!")

cart = []

updateCart()

cartPanel.classList.remove("open")

}


// SHOP NOW SCROLL

window.scrollToProducts = function(){

const section = document.getElementById("products")

section.scrollIntoView({behavior:"smooth"})

}


// PARTICLE BACKGROUND

const canvas = document.getElementById("particles")

if(canvas){

const ctx = canvas.getContext("2d")

canvas.width = window.innerWidth
canvas.height = window.innerHeight

let particles = []

for(let i=0;i<80;i++){

particles.push({

x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
size:Math.random()*2,
speed:Math.random()*0.5

})

}

function animateParticles(){

ctx.clearRect(0,0,canvas.width,canvas.height)

ctx.fillStyle="rgba(255,0,0,0.4)"

particles.forEach(p=>{

ctx.beginPath()
ctx.arc(p.x,p.y,p.size,0,Math.PI*2)
ctx.fill()

p.y += p.speed

if(p.y > canvas.height){

p.y = 0
p.x = Math.random()*canvas.width

}

})

requestAnimationFrame(animateParticles)

}

animateParticles()

}

});

const light = document.querySelector(".mouse-light");

document.addEventListener("mousemove", function(e){

light.style.left = e.clientX + "px";
light.style.top = e.clientY + "px";

});

const cards = document.querySelectorAll(".product");

cards.forEach(card => {

card.addEventListener("mousemove", e => {

const rect = card.getBoundingClientRect();

const x = e.clientX - rect.left;
const y = e.clientY - rect.top;

const centerX = rect.width / 2;
const centerY = rect.height / 2;

const rotateX = (y - centerY) / 12;
const rotateY = (centerX - x) / 12;

card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;

});

card.addEventListener("mouseleave", () => {
card.style.transform = "rotateX(0) rotateY(0) scale(1)";
});

});

const buttons = document.querySelectorAll("button");

buttons.forEach(btn => {

btn.addEventListener("mousemove", e => {

const rect = btn.getBoundingClientRect();

const x = e.clientX - rect.left - rect.width / 2;
const y = e.clientY - rect.top - rect.height / 2;

btn.style.transform = `translate(${x*0.2}px, ${y*0.2}px)`;

});

btn.addEventListener("mouseleave", () => {

btn.style.transform = "translate(0,0)";

});

});

const revealElements = document.querySelectorAll(".product");

window.addEventListener("scroll", () => {

revealElements.forEach(el => {

const rect = el.getBoundingClientRect();

if(rect.top < window.innerHeight - 100){

el.style.opacity = "1";
el.style.transform = "translateY(0)";

}

});

});