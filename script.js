const headers = document.querySelectorAll(".gift-header");

// Toggles the drop down menus
headers.forEach(header => {

    header.addEventListener("click", () => {

        header.parentElement.classList.toggle("open");

    });

});