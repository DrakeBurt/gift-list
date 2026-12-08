//Grabs the date of the latest modification and parses it into readable format.
const modifiedDate = new Date(document.lastModified);

const options = {
    year: "numeric",
    month: "long",
    day: "numeric"
};

let formattedDate = modifiedDate.toLocaleDateString(
    "en-US",
    options
);

document.getElementById("last-updated").textContent =
    "Last Updated: " + formattedDate;



    
const headers = document.querySelectorAll(".gift-header");

// Toggles the drop down menus
headers.forEach(header => {

    header.addEventListener("click", () => {

        header.parentElement.classList.toggle("open");

    });

});