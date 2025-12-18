const foodContainer = document.getElementById("foodContainer");
const searchInput = document.getElementById("searchInput");
const notFound = document.getElementById("notFound");
const detailsContainer = document.getElementById("detailsContainer");

async function loadFood(searchText = "") {
  const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchText}`;
  const res = await fetch(url);
  const data = await res.json();

  displayFood(data.meals);
}

function displayFood(meals) {
  foodContainer.innerHTML = "";
  detailsContainer.innerHTML = "";

  if (!meals) {
    notFound.classList.remove("d-none");
    return;
  }

  notFound.classList.add("d-none");

  meals.forEach(meal => {
    const col = document.createElement("div");
    col.className = "col-md-4";

    col.innerHTML = `
      <div class="card h-100 shadow-sm cursor-pointer" onclick="showDetails('${meal.idMeal}')">
        <img src="${meal.strMealThumb}" class="card-img-top">
        <div class="card-body">
          <h5 class="card-title">${meal.strMeal}</h5>
          <p class="card-text">${meal.strArea} | ${meal.strCategory}</p>
        </div>
      </div>
    `;

    foodContainer.appendChild(col);
  });
}

searchInput.addEventListener("keyup", (e) => {
  const searchText = e.target.value.trim();
  loadFood(searchText);
});

async function showDetails(id) {
  foodContainer.innerHTML = "";

  const url = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`;
  const res = await fetch(url);
  const data = await res.json();

  const meal = data.meals[0];

  detailsContainer.innerHTML = `
    <div class="card shadow-lg p-4">
      <button class="btn btn-secondary mb-3" onclick="goBack()"> Back</button>

      <div class="row">
        <div class="col-md-5">
          <img src="${meal.strMealThumb}" class="img-fluid rounded">
        </div>

        <div class="col-md-7">
          <h2>${meal.strMeal}</h2>
          <p><strong>Category:</strong> ${meal.strCategory}</p>
          <p><strong>Area:</strong> ${meal.strArea}</p>
          <p>${meal.strInstructions}</p>
        </div>
      </div>
    </div>
  `;
}

function goBack() {
  detailsContainer.innerHTML = "";
  loadFood(searchInput.value || "a");
}

loadFood("a");
