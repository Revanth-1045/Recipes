let recipesData = [];
let recipenum = 0;

let recipeDetails = document.querySelector(".recipe-details");
let recipeImage = document.querySelector(".recipe-image");
let recipeDescription = document.querySelector(".image-description");

async function getData() {
    const response = await fetch("https://dummyjson.com/recipes");
    const data = await response.json();
    recipesData = data.recipes;
    loadRecipe()
    
}

getData();

function loadRecipe() {

    if (recipesData.length === 0) return;

    recipeDetails.innerHTML = `
        <h2 class="recipe-name">${recipesData[recipenum].name}</h2>

        <h3>Ingredients:</h3>
        ${recipesData[recipenum].ingredients.map((item, index) =>
            `<p>${index + 1}. ${item}</p>`
        ).join("")}

        <h3>Instructions:</h3>
        ${recipesData[recipenum].instructions.map((step, index) =>
            `<p>${index + 1}. ${step}</p>`
        ).join("")}
    `;

    recipeImage.innerHTML = `
        <img src="${recipesData[recipenum].image}" alt="Recipe">
    `;

    recipeDescription.innerHTML = `
        <p>Preparation Time: ${recipesData[recipenum].prepTimeMinutes} min</p>
        <p>Cooking Time: ${recipesData[recipenum].cookTimeMinutes} min</p>
        <p>Servings: ${recipesData[recipenum].servings}</p>
        <p>Rating: ⭐ ${recipesData[recipenum].rating}</p>
    `;
}

function nextRecipe() {
    recipeDetails.classList.add("active-border");

    recipenum++;
    
    if (recipenum >= recipesData.length) {
        recipenum = 0;
    }
    
    loadRecipe();
}
