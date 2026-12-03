let textToChange = document.getElementById("information-adds__content-item");
let description = document.getElementById("inf-nav-description");
let specifications = document.getElementById("inf-nav-specifications");
let reviews = document.getElementById("inf-nav-reviews");
let delivery = document.getElementById("inf-nav-delivery");

let type = document.querySelector(`.type`);
let handle = document.querySelector(`.handle`);
let blade = document.querySelector(`.blade`);
let komplekt = document.querySelector(`.komplekt`);

let article = document.querySelector(`.article`);
let series = document.querySelector(`.series`);
let brand = document.querySelector(`.brand`);
let bonus = document.querySelector(`.bonus`);

let infoImg = document.querySelector(`.info-img`);

fetch('./knife-products.json')
    .then(response => response.json())
    .then(json => {
        const id = new URLSearchParams(window.location.search).get("id");
        const product = json.find(item => String(item.id) === id);
        if (product) {
            specifications.addEventListener("click", () => {
                textToChange.textContent = product.descriptionShort;
            });

            description.addEventListener("click", () => {
                textToChange.textContent = product.description;
            });

            delivery.addEventListener("click", () => {
                textToChange.textContent = product.komplekt;
            });

            reviews.addEventListener("click", () => {
                textToChange.textContent = `коментарів: ${product.reviewsCount}`
            });

            type.textContent = product.type;
            handle.textContent = product.handle;
            blade.textContent = product.blade;
            komplekt.textContent = product.komplekt;

            article.textContent = product.article;
            brand.textContent = product.brand;
            series.textContent = product.series;
            bonus.textContent = product.bonusPoints;

            infoImg.setAttribute(`src`, product.image);
        }
    });
