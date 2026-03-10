const container = document.querySelector("#recipes-container")

const searchInput = document.querySelector("#search")

let recipes = []



async function loadRecipes(){

const response = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=")

const data = await response.json()

recipes = data.meals

displayRecipes(recipes)

}



function displayRecipes(recipeArray){

container.replaceChildren()

recipeArray.forEach(recipe =>{

const card = document.createElement("div")

card.classList.add("card")

card.innerHTML = `

<img src="${recipe.strMealThumb}">

<div class="recipe-name">${recipe.strMeal}</div>

`

container.appendChild(card)

})

}



searchInput.addEventListener("input", async () =>{

const value = searchInput.value



if(value.length < 2){

displayRecipes(recipes)

return

}



const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${value}`)

const data = await response.json()



if(data.meals){

displayRecipes(data.meals)

}else{

container.replaceChildren()

}

})



loadRecipes()