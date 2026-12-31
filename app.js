const requestServiceButton = document.getElementById("left-right-button");

if (requestServiceButton) {
    requestServiceButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    });
}

const footerBrandLinks = document.querySelectorAll(".footer-brand");

footerBrandLinks.forEach(function (footerBrandLink) {
    footerBrandLink.addEventListener("click", function (event) {
        event.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    });
});