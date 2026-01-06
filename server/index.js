const express = require('express');
const cors = require('cors');
const recipes = require('./recipesData');

const app = express();
const PORT = 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes

// Get all recipes
app.get('/api/recipes', (req, res) => {
  res.json(recipes);
});

// Get recipe by ID
app.get('/api/recipes/:id', (req, res) => {
  const recipeId = parseInt(req.params.id);
  const recipe = recipes.find(r => r.id === recipeId);

  if (recipe) {
    res.json(recipe);
  } else {
    res.status(404).json({ message: 'Recipe not found' });
  }
});

// Search recipes by title or category
app.get('/api/recipes/search/:query', (req, res) => {
  const query = req.params.query.toLowerCase();
  const filteredRecipes = recipes.filter(recipe =>
    recipe.title.toLowerCase().includes(query) ||
    recipe.category.toLowerCase().includes(query) ||
    recipe.description.toLowerCase().includes(query)
  );

  res.json(filteredRecipes);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
