import React, { useState, useEffect } from 'react';
import RecipeCard from './RecipeCard';

function RecipeList({ onRecipeSelect }) {
  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRecipes();
  }, []);

  const fetchRecipes = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/recipes');
      if (!response.ok) {
        throw new Error('Failed to fetch recipes');
      }
      const data = await response.json();
      setRecipes(data);
      setFilteredRecipes(data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleSearch = (event) => {
    const query = event.target.value.toLowerCase();
    setSearchQuery(query);

    if (query === '') {
      setFilteredRecipes(recipes);
    } else {
      const filtered = recipes.filter(
        (recipe) =>
          recipe.title.toLowerCase().includes(query) ||
          recipe.category.toLowerCase().includes(query) ||
          recipe.description.toLowerCase().includes(query)
      );
      setFilteredRecipes(filtered);
    }
  };

  if (loading) {
    return <div className="loading">Loading recipes...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="recipe-list">
      <div className="search-container">
        <input
          type="text"
          className="search-bar"
          placeholder="Search recipes by name, category, or description..."
          value={searchQuery}
          onChange={handleSearch}
        />
      </div>

      {filteredRecipes.length === 0 ? (
        <div className="no-recipes">No recipes found. Try a different search term.</div>
      ) : (
        <div className="recipe-grid">
          {filteredRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onClick={onRecipeSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default RecipeList;
