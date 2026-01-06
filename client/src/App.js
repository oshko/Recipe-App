import React, { useState } from 'react';
import './App.css';
import RecipeList from './components/RecipeList';
import RecipeDetail from './components/RecipeDetail';

function App() {
  const [selectedRecipeId, setSelectedRecipeId] = useState(null);

  const handleRecipeSelect = (recipeId) => {
    setSelectedRecipeId(recipeId);
  };

  const handleBackToList = () => {
    setSelectedRecipeId(null);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>Recipe App</h1>
        <p>Discover delicious recipes from around the world</p>
      </header>

      {selectedRecipeId ? (
        <RecipeDetail recipeId={selectedRecipeId} onBack={handleBackToList} />
      ) : (
        <RecipeList onRecipeSelect={handleRecipeSelect} />
      )}
    </div>
  );
}

export default App;
