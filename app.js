//data modeling
console.log("app.js loading");
class Show {
    constructor(id,name, genres, rating, image) {
        this.id = id;
        this.name = name;
        this.genres = genres;
        this.rating = rating;
        this.image = image;
    }
}
let tvsync = [];

async function displayShows(tvsync) {
    try {
        const response = 
        await fetch("https://api.tvmaze.com/search/shows?q=shows")

        const data = await response.json();

        tvsync = data.map(item => {
            let image; 
            if(item.image) {
                image = item.image.medium;
            } else {
                image = "";
            }
             return new Show(
                item.id,
                item.name,
                item.genres,
                item.rating.average || 0,
                item.image
            );
    });

    displayLatestShows();
    displayTopFavorites();
    displayFeaturedShows();
} catch (error) {
    console.error(error);
}
}


function createShowCard(show, imageSize = 200) {

    const card = 
    document.createElement("section");
    if (show.image) {

        const img =
            document.createElement("img");

        img.src = show.image;
        img.alt = show.name;
        img.width = imageSize;

        card.appendChild(img);
    }
     const title =
        document.createElement("h3");

    title.textContent = show.name;

    const genres =
        document.createElement("p");

    genres.textContent =
        "Genres: " +
        show.genres.join(", ");

    const rating =
        document.createElement("p");

    rating.textContent =
        "Rating: " +
        show.rating;

    card.appendChild(title);
    card.appendChild(genres);
    card.appendChild(rating);

    return card;
}
function displayFeaturedShows() {

    const container =
        document.getElementById("showFeature");

    if (!container) return;

    container.innerHTML = "";

    const randomIndex =
        Math.floor(
            Math.random() * tvsync.length
        );

    const featured =
        tvsync[randomIndex];

    container.appendChild(
        createShowCard(featured)
    );
}
function displayLatestShows() {

    const container =
        document.getElementById("latestShows");

    if (!container) return;

    container.innerHTML = "";

    tvsync.slice(0, 5)
        .forEach(show => {

            container.appendChild(
                createShowCard(show, 120)
            );
        });
}
function displayTopFavorites() {

    const container =
        document.getElementById("topShows");

    if (!container) return;

    container.innerHTML = "";
}  

function displaySearchResults(shows) {

    const container =
        document.getElementById("searchResults");
    if (!container) return;
    container.innerHTML = "";
    if (shows.length === 0) {
        container.innerHTML =
        "<p>No shows found.</p>";
        return;
    }
    shows.forEach(show => {

        container.appendChild(
            createShowCard(show)
        );
    });
}
document.addEventListener (
    "DOMContentLoaded",
    () => {

        displayShows();

        const searchBar =
            document.getElementById(
                "searchBar"
            );
        const searchButton =
            document.getElementById(
                "searchButton"
            );
        const genreSelect =
            document.getElementById(
                "genreSelect"
            );
        const sortSelect =
            document.getElementById(
                "sortSelect"
            );
        if (searchBar) {
            searchBar.addEventListener(
                "input",
                filterShows
            );
        }
        if (searchButton) {
            searchButton.addEventListener(
                "click",
                filterShows
            );
        }
        if (genreSelect) {
            genreSelect.addEventListener(
                "change",
                filterShows
            );
        }
         if (sortSelect) {

            sortSelect.addEventListener(
                "change"
            );
        }



async function filterShows() {
    const searchText =
        document.getElementById("searchBar").value;
    try {
        const response =
            await fetch(
                `https://api.tvmaze.com/search/shows?q=${searchText}`
            );

        const data =
            await response.json();
            
        const shows = data.map(item => {

            let image;

            if (item.show.image) {
                image = item.show.image.medium;
            } else {
                image = "";
            }
            return new Show(
                item.show.id,
                item.show.name,
                item.show.genres,
                item.show.rating.average || 0,
                image
            );
        });
        displaySearchResults(shows);
    } catch (error) {
       console.error(error);
    }
}
     


const contactForm =

    document.getElementById(

        "contactForm"
    );
    if (contactForm) {
    contactForm.addEventListener(
        "submit",
        function (e) {
            e.preventDefault();
            let valid = true;
            const name =
                document.getElementById(
                  "name"
                );
            const email =
                document.getElementById(
                    "email"
                );
            const favoriteShow =
                document.getElementById(
                    "favoriteShow"
                );
            document.getElementById(
                "nameError"

            ).textContent = "";

            document.getElementById(
                "emailError"
            ).textContent = "";

            document.getElementById(
                "showError"
            ).textContent = "";

            if (
                name.value.trim().length < 2
            ) {
              document.getElementById(
                    "nameError"

                ).textContent =
                    "Name must be at least 2 characters.";
                valid = false;
            }
            if (

               !email.value.includes("@")
            ) {
                document.getElementById(
                    "emailError"
                ).textContent =
                    "Please enter a valid email.";
                valid = false;
            }
            if (
                favoriteShow.value.trim() === ""
            ) {
                document.getElementById(
                    "showError"

                ).textContent =
                    "Favorite show is required.";
                valid = false;
            }

            let text;

            if (valid) {
                text =
                    "Form submitted successfully!";
            } else {
                text =
                    "Input not valid";
            }
            document.getElementById(
                "formStatus"
            ).textContent = text;

        } 

    ); 

}
    }
);