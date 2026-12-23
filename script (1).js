// Fill in your details here. Phone with country code, digits only, e.g. 91XXXXXXXXXX
const PHONE="", ADDRESS="";
if(PHONE||ADDRESS){
document.getElementById("info").textContent=[PHONE&&"+"+PHONE,ADDRESS].filter(Boolean).join(", ");
if(PHONE)document.getElementById("actions").innerHTML='<a class="btn" href="tel:+'+PHONE+'">Call now</a><a class="btn" target="_blank" rel="noopener" href="https://wa.me/'+PHONE+'">Message on WhatsApp</a>';
}

// Open or close the door on click
const door=document.querySelector(".door");
door.addEventListener("click",()=>door.setAttribute("aria-pressed",door.getAttribute("aria-pressed")!=="true"));
