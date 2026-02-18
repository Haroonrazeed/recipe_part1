// =============================
// Recipe Data Array (8 recipes)
// =============================
const recipes = [
  {
    id: 1,
    title: "Creamy Garlic Pasta",
    time: 25,
    difficulty: "easy",
    description: "A quick and creamy garlic pasta perfect for weeknight dinners.",
    category: "pasta"
  },
  {
    id: 2,
    title: "Classic Margherita Pizza",
    time: 90,
    difficulty: "medium",
    description: "Homemade pizza topped with fresh mozzarella and basil.",
    category: "pizza"
  },
  {
    id: 3,
    title: "Thai Green Curry",
    time: 45,
    difficulty: "medium",
    description: "A flavorful curry made with coconut milk and fresh vegetables.",
    category: "curry"
  },
  {
    id: 4,
    title: "Beef Wellington",
    time: 120,
    difficulty: "hard",
    description: "A gourmet dish featuring tender beef wrapped in puff pastry.",
    category: "meat"
  },
  {
    id: 5,
    title: "Caesar Salad",
    time: 20,
    difficulty: "easy",
    description: "Crisp romaine lettuce tossed with creamy Caesar dressing.",
    category: "salad"
  },
  {
    id: 6,
    title: "Chocolate Soufflé",
    time: 75,
    difficulty: "hard",
    description: "A rich and airy chocolate dessert with a molten center.",
    category: "dessert"
  },
  {
    id: 7,
    title: "Grilled Chicken Tacos",
    time: 30,
    difficulty: "easy",
    description: "Juicy grilled chicken served in warm tortillas with toppings.",
    category: "mexican"
  },
  {
    id: 8,
    title: "Mushroom Risotto",
    time: 60,
    difficulty: "medium",
    description: "Creamy Italian rice dish cooked slowly with mushrooms and parmesan.",
    category: "rice"
  }
];

// =============================
// DOM Selection
// =============================
const recipeContainer = document.querySelector("#recipe-container");

// =============================
// Create Recipe Card Function
// =============================
const createRecipeCard = (recipe) => {
  return `
    <div class="recipe-card" data-id="${recipe.id}">
      <h3>${recipe.title}</h3>
      <div class="recipe-meta">
        <span>⏱️ ${recipe.time} min</span>
        <span class="difficulty ${recipe.difficulty}">
          ${recipe.difficulty}
        </span>
      </div>
      <p>${recipe.description}</p>
    </div>
  `;
};

// =============================
// Render Recipes Function
// =============================
const renderRecipes = (recipeArray) => {
  const recipeHTML = recipeArray
    .map(recipe => createRecipeCard(recipe))
    .join("");

  recipeContainer.innerHTML = recipeHTML;
};

// =============================
// Initialize App
// =============================
renderRecipes(recipes);