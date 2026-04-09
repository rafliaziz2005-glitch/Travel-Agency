// Loading Animation

window.addEventListener("load",function(){

setTimeout(()=>{
document.getElementById("loader").style.display="none";
},1000)

});



// Dark Mode

function darkMode(){

document.body.classList.toggle("dark");

}



// Smooth Scroll Booking

function scrollBooking(){

document.getElementById("booking").scrollIntoView({
behavior:"smooth"
});

}



// Form Validation

const form = document.getElementById("formBooking");

form.addEventListener("submit",function(e){

let valid = true;

const nama = document.getElementById("nama");
const email = document.getElementById("email");
const telepon = document.getElementById("telepon");
const paket = document.getElementById("paketSelect");

const error = document.querySelectorAll(".error");

error.forEach(el => el.innerText = "");


if(nama.value.trim() === ""){
error[0].innerText = "Nama wajib diisi";
valid = false;
}


if(!email.value.includes("@")){
error[1].innerText = "Email tidak valid";
valid = false;
}


if(telepon.value === "" || telepon.value <= 0){
error[2].innerText = "Nomor tidak valid";
valid = false;
}


if(paket.value === ""){
error[3].innerText = "Pilih paket";
valid = false;
}


if(!valid){
e.preventDefault();
}else{
alert("Booking Berhasil!");
}

});




// Dynamic Paket

let paketArray = [

"Bali",
"Lombok",
"Raja Ampat",
"Labuan Bajo"

];



function tampilPaket(){

const list = document.getElementById("listPaket");

list.innerHTML = "";

paketArray.forEach((item,index)=>{

list.innerHTML += `
<li>
${item}
<button onclick="hapus(${index})">Hapus</button>
</li>
`;

});

}



function tambahPaket(){

const input = document.getElementById("inputPaket");

if(input.value.trim() !== ""){

paketArray.push(input.value);
input.value = "";

tampilPaket();

}

}



function hapus(index){

paketArray.splice(index,1);

tampilPaket();

}



tampilPaket();




// Navbar Scroll Effect

window.addEventListener("scroll",function(){

const header = document.querySelector(".header");

if(window.scrollY > 50){
header.classList.add("shadow");
}else{
header.classList.remove("shadow");
}

});




// Scroll Animation Fade In

const cards = document.querySelectorAll(".card");

window.addEventListener("scroll",()=>{

cards.forEach(card=>{

const position = card.getBoundingClientRect().top;
const screen = window.innerHeight;

if(position < screen - 100){
card.style.opacity = "1";
card.style.transform = "translateY(0)";
}

});

});



// Initial Animation Setup

cards.forEach(card=>{
card.style.opacity = "0";
card.style.transform = "translateY(40px)";
card.style.transition = "0.6s";
});




// Smooth Navbar Active Link

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {

link.addEventListener("click",function(){

navLinks.forEach(nav => nav.classList.remove("active"));

this.classList.add("active");

});

});




// Scroll To Top Button (Optional Bonus)

const scrollBtn = document.createElement("button");

scrollBtn.innerText = "↑";
scrollBtn.classList.add("scroll-top");

document.body.appendChild(scrollBtn);

scrollBtn.style.position="fixed";
scrollBtn.style.bottom="30px";
scrollBtn.style.right="30px";
scrollBtn.style.padding="10px 15px";
scrollBtn.style.border="none";
scrollBtn.style.background="#2563eb";
scrollBtn.style.color="white";
scrollBtn.style.borderRadius="5px";
scrollBtn.style.cursor="pointer";
scrollBtn.style.display="none";

window.addEventListener("scroll",()=>{

if(window.scrollY > 300){
scrollBtn.style.display="block";
}else{
scrollBtn.style.display="none";
}

});


scrollBtn.addEventListener("click",()=>{

window.scrollTo({
top:0,
behavior:"smooth"
});

});
function bukaModal(paket){

const modal = document.getElementById("modal");
const judul = document.getElementById("judulModal");
const isi = document.getElementById("isiModal");

modal.style.display = "flex";

if(paket === "Bali"){
judul.innerText = "Paket Bali";
isi.innerText = "Hotel Bintang 4, Transportasi, Tour Guide, Makan 3x sehari.";
}

if(paket === "Lombok"){
judul.innerText = "Paket Lombok";
isi.innerText = "Hotel Bintang 4, Snorkeling Gili, Transportasi, Tour Guide.";
}

if(paket === "Raja"){
judul.innerText = "Paket Raja Ampat";
isi.innerText = "Hotel Resort, Island Hopping, Snorkeling, Guide Profesional.";
}

}


function tutupModal(){
document.getElementById("modal").style.display="none";
}
window.onclick = function(event){

const modal = document.getElementById("modal");

if(event.target == modal){
modal.style.display = "none";
}

}