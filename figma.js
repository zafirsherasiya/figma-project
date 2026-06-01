const navLinks = document.getElementById("navLinks");

function showMenu(){

    navLinks.classList.toggle("active");

}

const slider = document.querySelector(".review-slider");

let scrollAmount = 0;

function autoSlide(){

    scrollAmount += 344;

    if(scrollAmount >= slider.scrollWidth - slider.clientWidth){

        scrollAmount = 0;

    }

    slider.scrollTo({
        left: scrollAmount,
        behavior: "smooth"
    });

}

setInterval(autoSlide, 2500);