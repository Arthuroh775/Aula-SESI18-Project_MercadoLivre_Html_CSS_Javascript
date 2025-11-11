const imgs = document.querySelectorAll(".carrosel img ")
const prev = document.querySelector(".prev")
const next = document.querySelector(".next")

let current = 0;

function showImage(index){
    imgs.forEach (img => img.classList.remove("active"));
    imgs[index].classList.add("active");
}

next.addEventListener("click", () =>{
    current = (current +1) % imgs.length;
    showImage(current);
})

prev.addEventListener("click", () =>{
    current = (current +1) % imgs.length;
    showImage(current);
})

setInterval(() => {
    current = (current+1) % imgs.length;
    showImage(current)
},5000);
