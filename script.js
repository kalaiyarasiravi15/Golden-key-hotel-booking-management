// hotel-booking js

const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});




const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".inspiration__card");

searchInput.addEventListener("input", function(){
  const filter = this.value.toLowerCase();
  cards.forEach(card => {
    const city = card.querySelector("h4").textContent.toLowerCase();
    const country = card.querySelector("p").textContent.toLowerCase();
    if(city.includes(filter) || country.includes(filter)){
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
});
