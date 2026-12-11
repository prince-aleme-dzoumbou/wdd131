
/* 
DISH DATA
=================================== */

const dishes = [
    {
        id: 1,
        name: "Saka-Saka",
        category: "traditional",
        image: "images/dishes/saka-saka.webp",
        description: "Cassava leaves cooked with palm oil, fish and traditional spices."
    },
    {
        id: 2,
        name: "Poulet Moambe",
        category: "traditional",
        image: "images/dishes/poulet-moambe.webp",
        description: "Chicken prepared with a rich and flavorful palm nut sauce."
    },
    {
        id: 3,
        name: "Liboke de Poisson",
        category: "traditional",
        image: "images/dishes/liboke-poisson.webp",
        description: "Seasoned fish wrapped in leaves and slowly cooked."
    },
    {
        id: 4,
        name: "Maboke",
        category: "traditional",
        image: "images/dishes/maboke.webp",
        description: "A traditional preparation of fish cooked in leaves."
    },
    {
        id: 5,
        name: "Ntaba",
        category: "grilled",
        image: "images/dishes/ntaba.webp",
        description: "Grilled or roasted goat meat seasoned with spices."
    },
    {
        id: 6,
        name: "Poulet Grillé",
        category: "grilled",
        image: "images/dishes/poulet-grille.webp",
        description: "Marinated chicken grilled and served with local sides."
    },
    {
        id: 7,
        name: "Poisson Salé",
        category: "local",
        image: "images/dishes/poisson-sale.webp",
        description: "Salted fish prepared with vegetables and traditional seasonings."
    },
    {
        id: 8,
        name: "Madesu",
        category: "local",
        image: "images/dishes/madesu.webp",
        description: "Slow-cooked beans served with rice or cassava."
    },
    {
        id: 9,
        name: "Sauce-d'arachide",
        category: "local",
        image: "images/dishes/sauce-d'arachide.webp",
        description: "Cassava leaves prepared with a groundnut sauce."
    },
    {
        id: 10,
        name: "Mossaka",
        category: "grilled",
        image: "images/dishes/mossaka.webp",
        description: "Fresh fish grilled and served with traditional accompaniments."
    }
];


/* ===================================
CREATE A DISH CARD
=================================== */

function createDishCard(dish) {

    return `
        <article class="dish-card">

            <img
                src="${dish.image}"
                alt="${dish.name}"
                loading="lazy"
                width="600"
                height="400"
            >

            <div class="dish-content">

                <span class="dish-category">
                    ${dish.category}
                </span>

                <h3>${dish.name}</h3>

                <p>${dish.description}</p>

                <a href="ingredients.html" class="dish-link">
                    Discover More →
                </a>

            </div>

        </article>
    `;
}


/* ===================================
DISPLAY DISHES
=================================== */

function displayDishes(dishList, container) {

    if (!container) {
        return;
    }

    if (dishList.length === 0) {

        container.innerHTML = `
            <p class="empty-message">
                No dishes found. Try another search.
            </p>
        `;

    } else {

        container.innerHTML = dishList
            .map(dish => createDishCard(dish))
            .join("");

    }
}


/* ===================================
HOMEPAGE FEATURED DISHES
=================================== */

const featuredContainer = document.querySelector("#featured-dishes");

if (featuredContainer) {

    const featuredDishes = dishes.slice(0, 3);

    displayDishes(featuredDishes, featuredContainer);

}


/* ===================================
DISH FILTERING
=================================== */

const dishContainer = document.querySelector("#dish-grid");

const filterButtons = document.querySelectorAll(".filter-btn");

const dishCount = document.querySelector("#dish-count");

let currentCategory = "all";


function filterDishes() {

    const searchInput = document.querySelector("#dish-search");

    const searchTerm = searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";

    const filteredDishes = dishes.filter(dish => {

        const matchesCategory =
            currentCategory === "all" ||
            dish.category === currentCategory;

        const matchesSearch =
            dish.name.toLowerCase().includes(searchTerm) ||
            dish.description.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;

    });

    displayDishes(filteredDishes, dishContainer);

    if (dishCount) {

        dishCount.textContent =
            `Showing ${filteredDishes.length} dishes`;

    }
}


if (dishContainer) {

    filterDishes();

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            currentCategory = button.dataset.category;

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            filterDishes();

        });

    });

    const searchInput = document.querySelector("#dish-search");

    searchInput.addEventListener("input", filterDishes);

}


/* ===================================
MOBILE NAVIGATION
=================================== */

const menuButton = document.querySelector(".menu-toggle");

const navigation = document.querySelector(".navigation");

if (menuButton && navigation) {

    menuButton.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", isOpen);

        menuButton.textContent = isOpen ? "✕" : "☰";

    });

}


/* ===================================
LOCAL STORAGE
=================================== */

const storageKey = "tasteOfCongoVisited";

let visitCount = Number(localStorage.getItem(storageKey)) || 0;

visitCount++;

localStorage.setItem(storageKey, visitCount);


/* ===================================
  DISH SUGGESTION FORM
=================================== */

const suggestionForm = document.querySelector("#dish-form");

const formMessage = document.querySelector("#form-message");


if (suggestionForm) {

    suggestionForm.addEventListener("submit", event => {

        event.preventDefault();

        const visitorName =
            document.querySelector("#visitor-name").value.trim();

        const dishName =
            document.querySelector("#dish-name").value.trim();

        const dishDescription =
            document.querySelector("#dish-description").value.trim();


        if (!visitorName || !dishName || !dishDescription) {

            formMessage.textContent =
                "Please complete all the required fields.";

            return;

        }


        const suggestion = {
            name: visitorName,
            dish: dishName,
            description: dishDescription,
            date: new Date().toLocaleDateString()
        };


        const savedSuggestions = JSON.parse(
            localStorage.getItem("dishSuggestions") || "[]"
        );


        savedSuggestions.push(suggestion);

        localStorage.setItem(
            "dishSuggestions",
            JSON.stringify(savedSuggestions)
        );


        formMessage.textContent =
            `Thank you, ${visitorName}! Your suggestion for ${dishName} has been saved.`;


        suggestionForm.reset();

    });

}


/* ===================================
   FOOTER YEAR
=================================== */

const currentYear = document.querySelector("#current-year");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}
