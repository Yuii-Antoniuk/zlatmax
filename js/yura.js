function ludka(element, arr) {
  element.innerHTML = arr.map(knife => `
    <li class="card ${knife.article}" data-id="${knife.id}">
      <img src="${knife.image}" alt="${knife.name}" class="card__img">
      <h3 class="card__name">${knife.name}</h3>
      <p class="card__brand">${knife.brand}</p>
      <p class="card__type">${knife.type}</p>
      <p class="card__price">${knife.priceFormatted}</p>
        <button href="./item-info.html" class="card__addToCart">
          До кошика
        </button>
      </li>
  `).join('');
}

function addOpen (parent) {
  parent.addEventListener("click", event => {
    if (event.target.closest(`.card__addToCart`)) {
      return;
    }

    const open = event.target.closest(`.card`);
    
    if (open) {
      window.location.href = `item-info.html?id=${open.dataset.id}`;
    }
  });
};

let bestSellers = document.querySelector('.bestSellers');

fetch('./knife-products.json')
  .then(response => response.json())
  .then(json => {
    const minReviews = 25;

    let filteredJson = json
      .filter(knife => knife.reviewsCount >= minReviews)
      .sort((a, b) => b.reviewsCount - a.reviewsCount);

      ludka(bestSellers, filteredJson);
      addOpen(bestSellers);
  });

let multiTools = document.querySelector('.multitools');

fetch('./knife-products.json')
  .then(response => response.json())
  .then(json => {
    let filteredJson = json.filter(knife => knife.type == `Мультитул`)

    ludka(multiTools, filteredJson);
    addOpen(multiTools);
  });

let forTrip = document.querySelector('.forTrip');

fetch('./knife-products.json')
  .then(response => response.json())
  .then(json => {
    let filteredJson = json.filter(knife => {
      if (knife.type === `Туристичний ніж` ||
        knife.type === `Туристичний інструмент` ||
        knife.type === `Складана пилка`) {
        return true;
      }
    })

    ludka(forTrip, filteredJson);
    addOpen(forTrip);
  });

let clasic = document.querySelector('.clasic');

fetch('./knife-products.json')
  .then(response => response.json())
  .then(json => {
    let filteredJson = json.filter(knife => {
      if (knife.type === `Кухонний ніж`) {
        return true;
      }
    })

    ludka(clasic, filteredJson);
    addOpen(clasic);
  });

let EDC = document.querySelector('.EDC');

fetch('./knife-products.json')
  .then(response => response.json())
  .then(json => {
    let filteredJson = json.filter(knife => knife.type === `Складаний ніж EDC`)

    ludka(EDC, filteredJson);
    addOpen(EDC);
  });