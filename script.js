function showAlert()
{
    alert("✅Thank you for contacting Netflix! Our executive will connect with you shortly.");
}
// Smooth Scrolling For links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth"
        });
    });
});
//  Carousel Functionality
let scrollAmount = 0;
const MovieContainer = document.querySelector(".movies");
function scrollMovies(direction) {
    if (direction === "right") scrollAmount += 200;
    else scrollAmount -= 200;
    movieContainer.scrollLeft = scrollAmount;
}
