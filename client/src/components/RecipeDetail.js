import React, { useState, useEffect } from 'react';

function RecipeDetail({ recipeId, onBack }) {
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRecipeDetail();
  }, [recipeId]);

  const fetchRecipeDetail = async () => {
    try {
      const response = await fetch(`http://localhost:5001/api/recipes/${recipeId}`);
      if (!response.ok) {
        throw new Error('Failed to fetch recipe details');
      }
      const data = await response.json();
      setRecipe(data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading recipe details...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  if (!recipe) {
    return <div className="error">Recipe not found</div>;
  }

  return (
    <div className="recipe-detail">
      <button className="back-button" onClick={onBack}>
        Back to Recipes
      </button>

      <div className="recipe-detail-card">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="recipe-detail-image"
        />

        <div className="recipe-detail-content">
          <div className="recipe-detail-header">
            <h1 className="recipe-detail-title">{recipe.title}</h1>
            <span className="recipe-card-category">{recipe.category}</span>
            <p className="recipe-card-description">{recipe.description}</p>

            <div className="recipe-detail-meta">
              <div className="meta-item">
                <span className="meta-label">Prep Time</span>
                <span className="meta-value">{recipe.prepTime}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Cook Time</span>
                <span className="meta-value">{recipe.cookTime}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Servings</span>
                <span className="meta-value">{recipe.servings}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Difficulty</span>
                <span className="meta-value">{recipe.difficulty}</span>
              </div>
            </div>
          </div>

          <div className="recipe-detail-section">
            <h2>Ingredients</h2>
            <ul className="ingredients-list">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>
              ))}
            </ul>
          </div>

          <div className="recipe-detail-section">
            <h2>Instructions</h2>
            <ol className="instructions-list">
              {recipe.instructions.map((instruction, index) => (
                <li key={index}>{instruction}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecipeDetail;
