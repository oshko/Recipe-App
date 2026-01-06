import React from 'react';

function RecipeCard({ recipe, onClick }) {
  return (
    <div className="recipe-card" onClick={() => onClick(recipe.id)}>
      <img
        src={recipe.image}
        alt={recipe.title}
        className="recipe-card-image"
      />
      <div className="recipe-card-content">
        <h3 className="recipe-card-title">{recipe.title}</h3>
        <span className="recipe-card-category">{recipe.category}</span>
        <p className="recipe-card-description">{recipe.description}</p>
        <div className="recipe-card-info">
          <span>Prep: {recipe.prepTime}</span>
          <span>Cook: {recipe.cookTime}</span>
          <span>Servings: {recipe.servings}</span>
        </div>
      </div>
    </div>
  );
}

export default RecipeCard;
