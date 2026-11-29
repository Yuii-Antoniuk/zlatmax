let bestSellers = document.querySelector('.bestSellers');

fetch('./knife-products.json')
  .then(response => response.json())
  .then(json => {
    const minReviews = 25;

    let filteredJson = json
      .filter(knife => knife.reviewsCount >= minReviews)
      .sort((a, b) => b.reviewsCount - a.reviewsCount);

    bestSellers.innerHTML = filteredJson.map(knife => `
      <li class="card">
        <img src="${knife.image}" alt="${knife.name}" class="card__img">
        <h3 class="card__name">${knife.name}</h3>
        <p class="card__brand">${knife.brand}</p>
        <p class="card__type">${knife.type}</p>
        <p class="card__price">${knife.priceFormatted}</p>
        <button class="card__addToCart">До кошика</button>
      </li>
    `).join('');
  });

let multiTools = document.querySelector('.multitools');

fetch('./knife-products.json')
  .then(response => response.json())
  .then(json => {
    let filteredJson = json.filter(knife => knife.type == `Мультитул`)

    multiTools.innerHTML = filteredJson.map(knife => `
      <li class="card">
        <img src="${knife.image}" alt="${knife.name}" class="card__img">
        <h3 class="card__name">${knife.name}</h3>
        <p class="card__brand">${knife.brand}</p>
        <p class="card__type">${knife.type}</p>
        <p class="card__price">${knife.priceFormatted}</p>
        <button class="card__addToCart">До кошика</button>
      </li>
    `).join('');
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

     forTrip.innerHTML = filteredJson.map(knife => `
      <li class="card">
        <img src="${knife.image}" alt="${knife.name}" class="card__img">
        <h3 class="card__name">${knife.name}</h3>
        <p class="card__brand">${knife.brand}</p>
        <p class="card__type">${knife.type}</p>
        <p class="card__price">${knife.priceFormatted}</p>
        <button class="card__addToCart">До кошика</button>
      </li>
    `).join('');
  });

let clasic = document.querySelector('.clasic');

fetch('./knife-products.json')
  .then(response => response.json())
  .then(json => {
    let filteredJson = json.filter(knife => {
      if (knife.type === `Кухонний ніж` ||
          knife.type === `Туристичний інструмент` ||
          knife.type === `Складана пилка`) {
        return true;
      }
      })

     clasic.innerHTML = filteredJson.map(knife => `
      <li class="card">
        <img src="${knife.image}" alt="${knife.name}" class="card__img">
        <h3 class="card__name">${knife.name}</h3>
        <p class="card__brand">${knife.brand}</p>
        <p class="card__type">${knife.type}</p>
        <p class="card__price">${knife.priceFormatted}</p>
        <button class="card__addToCart">До кошика</button>
      </li>
    `).join('');
  });

let EDC = document.querySelector('.EDC');

fetch('./knife-products.json')
  .then(response => response.json())
  .then(json => {
    let filteredJson = json.filter(knife => knife.type === `Складаний ніж EDC`)

     EDC.innerHTML = filteredJson.map(knife => `
      <li class="card">
        <img src="${knife.image}" alt="${knife.name}" class="card__img">
        <h3 class="card__name">${knife.name}</h3>
        <p class="card__brand">${knife.brand}</p>
        <p class="card__type">${knife.type}</p>
        <p class="card__price">${knife.priceFormatted}</p>
        <button class="card__addToCart">До кошика</button>
      </li>
    `).join('');
  });
