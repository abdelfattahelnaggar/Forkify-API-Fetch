//?============ Fetching the data ============
async function getRecipes(searchWord) {
  let result = await fetch(
    `https://forkify-api.herokuapp.com/api/v2/recipes?search=${searchWord}`
  );
  if (!result.ok) {
    throw new Error(`HTTP error! Status: ${result.status}`);
  }

  const data = await result.json();
  return data.data.recipes;
}
//?============ Display function ============
async function display(searchTerm) {
  try {
    const htmlContainer = document.querySelector(".recipes__container");

    //todo:---------------- Show loading ----------------
    htmlContainer.innerHTML =
      '<div class="text-center">Loading recipes...</div>';

    //todo:---------------- Get Recipes by the search term ----------------
    const recipesArray = await getRecipes(searchTerm);
    if (recipesArray.length === 0) {
      htmlContainer.innerHTML =
        '<div class="text-center">No recipes found</div>';
      return;
    }

    const recipes = recipesArray
      .map(
        (recipe) => `
  <div class="col-md-6 col-lg-4 mb-4">
    <div class="card h-100">
      <div style="height: 300px; overflow: hidden;">
        <img
          src="${recipe.image_url}"
          class="card-img-top w-100 h-100 object-fit-cover"
          alt="${recipe.title}"
        />
      </div>
      <div class="card-body d-flex flex-column">
        <h5 class="card-title">${recipe.title}</h5>
        <p class="card-text flex-grow-1 text-secondary">--${recipe.publisher}</p>
        <a href="#" class="btn btn-primary mt-auto">View Recipe</a>
      </div>
    </div>
  </div>
`
      )
      .join("");

    htmlContainer.innerHTML = recipes;
  } catch (error) {
    console.error("Error fetching recipes:", error);
    document.querySelector(".recipes__container").innerHTML =
      '<div class="alert alert-danger">Failed to load recipes. Please try again.</div>';
  }
}
display("pizza");
//?==================== get the search query ====================
const selectElement = document.getElementById("select");
if (selectElement) {
  selectElement.addEventListener("change", (event) => {
    const searchTerm = event.target.value;
    if (searchTerm) {
      display(searchTerm);
    }
  });
}
