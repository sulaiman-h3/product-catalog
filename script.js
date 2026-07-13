let allProducts = [];

let favorites =
  JSON.parse(localStorage.getItem('favorites')) || [];

const searchInput = document.querySelector('#search-input');
const categorySelect = document.querySelector('#category-select');
const favoriteCount = document.querySelector('#favorite-count');

searchInput.addEventListener('input', applyFilters);
categorySelect.addEventListener('change', applyFilters);

async function getProduct() {
  try {
    const response = await fetch(
      'https://fakestoreapi.com/products'
    );

    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }

    allProducts = await response.json();

    renderProducts(allProducts);
    renderCategories();n
    updateFavoriteCount();
  } catch (error) {
    console.error(error);
  }
}

function renderCategories() {
  const categories = [
    ...new Set(
      allProducts.map(product => product.category)
    )
  ];

  categories.forEach(category => {
    const option = document.createElement('option');

    option.value = category;
    option.textContent = category;

    categorySelect.appendChild(option);
  });
}

function applyFilters() {
  const searchValue = searchInput.value.toLowerCase();
  const selectedCategory = categorySelect.value;

  const filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchValue);

    const matchesCategory =
      selectedCategory === 'all' ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  renderProducts(filteredProducts);
}

function renderProducts(products) {
  const container = document.querySelector('.container-card');

  container.textContent = '';

  products.forEach(post => {
    const card = document.createElement('div');
    card.className = 'card';

    const image = document.createElement('img');
    image.className = 'card-image';
    image.src = post.image;
    image.alt = post.title;

    const title = document.createElement('h3');
    title.className = 'card-title';
    title.textContent = post.title;

    const description = document.createElement('p');
    description.className = 'card-description';
    description.textContent = post.description;

    const footer = document.createElement('div');
    footer.className = 'card-footer';

    const price = document.createElement('span');
    price.className = 'card-price';
    price.textContent = `$${post.price}`;

    const saveBtn = document.createElement('button');
    saveBtn.className = 'save-btn';

    const isFavorite = favorites.includes(post.id);

    saveBtn.textContent = isFavorite
      ? '★ Saved'
      : '☆ Save';

    saveBtn.addEventListener('click', () => {
      toggleFavorite(post.id);
    });

    footer.append(price, saveBtn);

    card.append(
      image,
      title,
      description,
      footer
    );

    container.appendChild(card);
  });
}

function toggleFavorite(productId) {
  const index = favorites.indexOf(productId);

  if (index === -1) {
    favorites.push(productId);
  } else {
    favorites.splice(index, 1);
  }

  localStorage.setItem(
    'favorites',
    JSON.stringify(favorites)
  );

  updateFavoriteCount();
  applyFilters();
}

function updateFavoriteCount() {
  favoriteCount.textContent = favorites.length;
}

getProduct();