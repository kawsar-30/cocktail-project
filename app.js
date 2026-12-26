let count = 0;

function loadDrinks() {
  fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?s=a")
    .then(res => res.json())
    .then(data => {
      showDrinks(data.drinks);
    });
}

document.getElementById("search-btn").addEventListener("click", function () {
  const searchText = document.getElementById("search-input").value;

  fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${searchText}`)
    .then(res => res.json())
    .then(data => {
      showDrinks(data.drinks);
    });
});

function showDrinks(drinks) {
  const box = document.getElementById("drinks-box");
  box.innerHTML = "";

  if (!drinks) {
    box.innerHTML = `<h4 class="text-center text-danger mt-4">Drink not found!</h4>`;
    return;
  }

  for (let i = 0; i < drinks.length; i++) {
    const drink = drinks[i];
    const shortInstruction = drink.strInstructions ? drink.strInstructions.slice(0, 15) : "";
    const safeName = drink.strDrink.replace(/'/g, "\\'");
    const col = document.createElement("div");
    col.className = "col-md-4";

    col.innerHTML = `
      <div class="card h-100">
        <img src="${drink.strDrinkThumb}" class="card-img-top" alt="">
        <div class="card-body">
          <h5 class="card-title">Name: ${drink.strDrink}</h5>
          <p class="card-text mb-1">Category: ${drink.strCategory}</p>
          <p class="card-text">Instructions: ${shortInstruction}...</p>
          <div class="d-flex gap-2">
            <button onclick="addToGroup('${safeName}', this)" class="btn btn-primary btn-sm">Add to Cart</button>
            <button onclick="showDetails('${drink.idDrink}')" class="btn btn-outline-success btn-sm" data-bs-toggle="modal" data-bs-target="#detailsModal">Details</button>
          </div>
        </div>
      </div>
    `;

    box.appendChild(col);
  }
}

function addToGroup(drinkName, btn) {
  if (count >= 7) {
    alert("You cannot add more than 7 drinks!");
    return;
  }

  count++;
  document.getElementById("total-count").innerText = count;

  btn.innerText = "Added";
  btn.disabled = true;

  const list = document.getElementById("selected-drinks");
  const p = document.createElement("p");
  p.className = "border-bottom pb-1 mb-2";
  p.innerText = `${count}. ${drinkName}`;
  list.appendChild(p);
}

function showDetails(id) {
  fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
    .then(res => res.json())
    .then(data => {
      const drink = data.drinks[0];
      document.getElementById("modal-title").innerText = drink.strDrink;
      document.getElementById("modal-body").innerHTML = `
        <img src="${drink.strDrinkThumb}" class="img-fluid rounded mb-3">
        <p class="mb-1"><strong>Category:</strong> ${drink.strCategory}</p>
        <p class="mb-1"><strong>Alcoholic:</strong> ${drink.strAlcoholic}</p>
        <p class="mb-1"><strong>Glass:</strong> ${drink.strGlass}</p>
        <p class="mb-1"><strong>Main Ingredient:</strong> ${drink.strIngredient1}</p>
        <p class="mt-2"><strong>Instructions:</strong> ${drink.strInstructions}</p>
      `;
    });
}

loadDrinks();