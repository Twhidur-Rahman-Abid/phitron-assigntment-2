// Element
const drinkContainer = document.getElementById("drinkContainer");
const cartList = document.getElementById("cartList");
const count = document.getElementById("count");

let total = 0;

// Default Load
loadDrinks("a");

// Search
document.getElementById("searchBtn").addEventListener("click", function () {
  const text = document.getElementById("searchInput").value.trim();

  if (text === "") {
    alert("Please enter a drink name.");
    return;
  }

  loadDrinks(text);
});

// Load Drinks
function loadDrinks(search) {
  fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${search}`)
    .then((res) => res.json())
    .then((data) => {
      drinkContainer.innerHTML = "";

      if (data.drinks == null) {
        drinkContainer.innerHTML = "<h2>No Drinks Found</h2>";
        return;
      }

      data.drinks.slice(0, 12).forEach((drink) => {
        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <img src="${drink.strDrinkThumb}">

            <h3>${drink.strDrink}</h3>

            <p><b>Category:</b> ${drink.strCategory}</p>

            <p>${drink.strInstructions.slice(0, 15)}...</p>

            <button onclick="addToCart('${drink.strDrink}','${drink.strDrinkThumb}')">
                Add To Cart
            </button>

            <button onclick="details('${drink.idDrink}')">
                Details
            </button>
        `;

        drinkContainer.appendChild(card);
      });
    });
}

// Add To Cart
function addToCart(name, image) {
  if (total >= 7) {
    alert("You can't add more than 7 drinks.");
    return;
  }

  total++;

  count.innerText = total;

  const tr = document.createElement("tr");

  tr.innerHTML = `
        <td>${total}</td>
        <td><img src="${image}"></td>
        <td>${name}</td>
    `;

  cartList.appendChild(tr);
}

// Details
function details(id) {
  fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
    .then((res) => res.json())
    .then((data) => {
      const drink = data.drinks[0];

      document.getElementById("modalBody").innerHTML = `
            <img src="${drink.strDrinkThumb}">

            <h2>${drink.strDrink}</h2>

            <p><b>Category:</b> ${drink.strCategory}</p>

            <p><b>Alcoholic:</b> ${drink.strAlcoholic}</p>

            <p><b>Glass:</b> ${drink.strGlass}</p>

            <p><b>IBA:</b> ${drink.strIBA || "N/A"}</p>

            <p><b>Instruction:</b> ${drink.strInstructions}</p>
        `;

      document.getElementById("modal").style.display = "block";
    });
}

// Close Modal
document.getElementById("close").onclick = function () {
  document.getElementById("modal").style.display = "none";
};

window.onclick = function (event) {
  if (event.target == document.getElementById("modal")) {
    document.getElementById("modal").style.display = "none";
  }
};
