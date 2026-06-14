


const recipeContainer = document.getElementById("recipeContainer");

const searchBtn = document.getElementById("searchBtn");

const searchInput = document.getElementById("searchInput");



/* Create Card */

function createRecipeCard(recipe){

    return `
        <div class="recipe-card" data-id="${recipe.id}">
        
            <img src="${recipe.image_url}">
            
            <div class="recipe-info">
            
                <h3>${recipe.title}</h3>
                <p>${recipe.publisher}</p>
            
            </div>

        </div>
    `;
}

/* Load Recipes */

async function loadRecipes(search = "pizza"){

    try{

        recipeContainer.innerHTML =
        "<h2>Loading Recipes...</h2>";

        const res =
        await fetch(
        `https://forkify-api.jonas.io/api/v2/recipes?search=${search}`
        );

        const data = await res.json();

        const recipes = data.data.recipes;

        recipeContainer.innerHTML =
        recipes.map(recipe =>
        createRecipeCard(recipe)).join("");

    }
    catch(error){

        recipeContainer.innerHTML =
        "<h2>No Recipes Found</h2>";

        console.log(error);
    }
}

/* Load Single Recipe */

async function loadRecipeDetails(id){

    try{

        const res =
        await fetch(
        `https://forkify-api.jonas.io/api/v2/recipes/${id}`
        );

        const data = await res.json();

        const recipe = data.data.recipe;

        recipeImage.src =
        recipe.image_url;

        recipeTitle.textContent =
        recipe.title;

        publisher.textContent =
        recipe.publisher;

     

   

    

    }
    catch(error){

        console.log(error);
    }
}

/* Search */

searchBtn.addEventListener(
"click",
() => {

    const search =
    searchInput.value.trim();

    if(!search) return;

    loadRecipes(search);

}
);

/* Enter Key */

searchInput.addEventListener(
"keypress",
(e)=>{

    if(e.key==="Enter"){
        searchBtn.click();
    }

}
);

/* Card Click */

recipeContainer.addEventListener(
"click",
(e)=>{

    const card =
    e.target.closest(".recipe-card");

    if(!card) return;

    const recipeId =
    card.dataset.id;

    loadRecipeDetails(recipeId);

}
);

/* Start */

loadRecipes();