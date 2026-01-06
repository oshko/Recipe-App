const recipes = [
  {
    id: 1,
    title: "Classic Spaghetti Carbonara",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=500",
    category: "Italian",
    prepTime: "10 minutes",
    cookTime: "20 minutes",
    servings: 4,
    difficulty: "Medium",
    ingredients: [
      "400g spaghetti",
      "200g pancetta or bacon, diced",
      "4 large eggs",
      "100g Parmesan cheese, grated",
      "2 cloves garlic, minced",
      "Salt and black pepper to taste",
      "Fresh parsley for garnish"
    ],
    instructions: [
      "Bring a large pot of salted water to boil and cook spaghetti according to package directions.",
      "While pasta cooks, fry pancetta in a large skillet until crispy.",
      "In a bowl, whisk together eggs, Parmesan, and black pepper.",
      "Drain pasta, reserving 1 cup of pasta water.",
      "Add hot pasta to the skillet with pancetta, remove from heat.",
      "Quickly stir in egg mixture, adding pasta water to create a creamy sauce.",
      "Serve immediately with extra Parmesan and parsley."
    ],
    description: "A classic Italian pasta dish with a rich, creamy sauce made from eggs, cheese, and pancetta."
  },
  {
    id: 2,
    title: "Chicken Tikka Masala",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500",
    category: "Indian",
    prepTime: "30 minutes",
    cookTime: "40 minutes",
    servings: 6,
    difficulty: "Medium",
    ingredients: [
      "800g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tbsp tikka masala spice blend",
      "400ml coconut cream",
      "400g canned tomatoes",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "1 inch ginger, grated",
      "2 tbsp vegetable oil",
      "Fresh cilantro for garnish",
      "Rice for serving"
    ],
    instructions: [
      "Marinate chicken in yogurt and half the spice blend for 30 minutes.",
      "Heat oil in a large pan and cook marinated chicken until golden.",
      "Remove chicken and set aside.",
      "In the same pan, sauté onion, garlic, and ginger until soft.",
      "Add remaining spices, tomatoes, and coconut cream.",
      "Simmer for 15 minutes, then return chicken to the pan.",
      "Cook for another 10 minutes and garnish with cilantro.",
      "Serve with basmati rice and naan bread."
    ],
    description: "Tender chicken pieces in a creamy, spiced tomato sauce - a beloved Indian restaurant favorite."
  },
  {
    id: 3,
    title: "Caesar Salad",
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500",
    category: "Salad",
    prepTime: "15 minutes",
    cookTime: "10 minutes",
    servings: 4,
    difficulty: "Easy",
    ingredients: [
      "1 large romaine lettuce, chopped",
      "1 cup croutons",
      "1/2 cup Parmesan cheese, shaved",
      "2 chicken breasts (optional)",
      "For dressing:",
      "3 garlic cloves, minced",
      "2 anchovy fillets",
      "2 tbsp lemon juice",
      "1 tsp Dijon mustard",
      "1 egg yolk",
      "1/2 cup olive oil",
      "Salt and pepper to taste"
    ],
    instructions: [
      "If using chicken, season and grill until cooked through, then slice.",
      "For dressing, blend garlic, anchovies, lemon juice, mustard, and egg yolk.",
      "Slowly drizzle in olive oil while blending until emulsified.",
      "Season with salt and pepper.",
      "Toss romaine lettuce with dressing.",
      "Top with croutons, Parmesan, and sliced chicken if using.",
      "Serve immediately."
    ],
    description: "Crisp romaine lettuce tossed in a tangy, creamy Caesar dressing with crunchy croutons and Parmesan."
  },
  {
    id: 4,
    title: "Beef Tacos",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500",
    category: "Mexican",
    prepTime: "15 minutes",
    cookTime: "20 minutes",
    servings: 4,
    difficulty: "Easy",
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "1 onion, diced",
      "2 cloves garlic, minced",
      "2 tbsp taco seasoning",
      "1 cup shredded lettuce",
      "1 cup diced tomatoes",
      "1 cup shredded cheddar cheese",
      "1/2 cup sour cream",
      "1/2 cup salsa",
      "Fresh cilantro",
      "Lime wedges"
    ],
    instructions: [
      "In a large skillet, cook ground beef with onion and garlic until browned.",
      "Drain excess fat and add taco seasoning with 1/4 cup water.",
      "Simmer for 5 minutes until mixture thickens.",
      "Warm taco shells according to package directions.",
      "Fill shells with beef mixture.",
      "Top with lettuce, tomatoes, cheese, sour cream, and salsa.",
      "Garnish with cilantro and serve with lime wedges."
    ],
    description: "Crispy taco shells filled with seasoned beef and fresh toppings - a crowd-pleasing Mexican favorite."
  },
  {
    id: 5,
    title: "Margherita Pizza",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500",
    category: "Italian",
    prepTime: "20 minutes",
    cookTime: "15 minutes",
    servings: 4,
    difficulty: "Medium",
    ingredients: [
      "Pizza dough (store-bought or homemade)",
      "1 cup tomato sauce",
      "250g fresh mozzarella, sliced",
      "Fresh basil leaves",
      "2 tbsp olive oil",
      "2 cloves garlic, minced",
      "Salt to taste",
      "Flour for dusting"
    ],
    instructions: [
      "Preheat oven to 475°F (245°C).",
      "Roll out pizza dough on a floured surface to desired thickness.",
      "Transfer to a pizza stone or baking sheet.",
      "Spread tomato sauce evenly over dough, leaving a small border.",
      "Arrange mozzarella slices on top.",
      "Drizzle with olive oil and sprinkle with minced garlic and salt.",
      "Bake for 12-15 minutes until crust is golden and cheese is bubbly.",
      "Remove from oven and top with fresh basil leaves.",
      "Slice and serve hot."
    ],
    description: "Simple and delicious Italian pizza with tomato sauce, fresh mozzarella, and basil leaves."
  },
  {
    id: 6,
    title: "Chocolate Chip Cookies",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500",
    category: "Dessert",
    prepTime: "15 minutes",
    cookTime: "12 minutes",
    servings: 24,
    difficulty: "Easy",
    ingredients: [
      "2 1/4 cups all-purpose flour",
      "1 tsp baking soda",
      "1 tsp salt",
      "1 cup butter, softened",
      "3/4 cup granulated sugar",
      "3/4 cup brown sugar",
      "2 large eggs",
      "2 tsp vanilla extract",
      "2 cups chocolate chips"
    ],
    instructions: [
      "Preheat oven to 375°F (190°C).",
      "Mix flour, baking soda, and salt in a bowl.",
      "In another bowl, beat butter and both sugars until creamy.",
      "Add eggs and vanilla to butter mixture and beat well.",
      "Gradually stir in flour mixture.",
      "Fold in chocolate chips.",
      "Drop rounded tablespoons of dough onto ungreased baking sheets.",
      "Bake for 10-12 minutes until golden brown.",
      "Cool on baking sheet for 2 minutes, then transfer to wire rack."
    ],
    description: "Classic homemade cookies loaded with chocolate chips - perfect for any occasion."
  },
  {
    id: 7,
    title: "Greek Salad",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500",
    category: "Salad",
    prepTime: "15 minutes",
    cookTime: "0 minutes",
    servings: 4,
    difficulty: "Easy",
    ingredients: [
      "4 large tomatoes, cut into wedges",
      "1 cucumber, sliced",
      "1 red onion, thinly sliced",
      "1 green bell pepper, sliced",
      "200g feta cheese, cubed",
      "1 cup Kalamata olives",
      "1/4 cup olive oil",
      "2 tbsp red wine vinegar",
      "1 tsp dried oregano",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Combine tomatoes, cucumber, onion, and bell pepper in a large bowl.",
      "Add feta cheese and olives.",
      "In a small bowl, whisk together olive oil, vinegar, oregano, salt, and pepper.",
      "Pour dressing over salad and toss gently.",
      "Let sit for 5 minutes for flavors to blend.",
      "Serve at room temperature."
    ],
    description: "Fresh Mediterranean salad with crisp vegetables, tangy feta, and olives in a light vinaigrette."
  },
  {
    id: 8,
    title: "Pad Thai",
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=500",
    category: "Thai",
    prepTime: "20 minutes",
    cookTime: "15 minutes",
    servings: 4,
    difficulty: "Medium",
    ingredients: [
      "250g rice noodles",
      "300g shrimp or chicken",
      "2 eggs",
      "1 cup bean sprouts",
      "3 green onions, chopped",
      "1/4 cup peanuts, crushed",
      "3 tbsp fish sauce",
      "2 tbsp tamarind paste",
      "2 tbsp brown sugar",
      "2 cloves garlic, minced",
      "2 tbsp vegetable oil",
      "Lime wedges",
      "Fresh cilantro"
    ],
    instructions: [
      "Soak rice noodles in warm water for 30 minutes, then drain.",
      "Mix fish sauce, tamarind paste, and brown sugar for the sauce.",
      "Heat oil in a wok over high heat.",
      "Add garlic and protein, cook until done.",
      "Push to side, scramble eggs in the wok.",
      "Add noodles and sauce, toss to combine.",
      "Add bean sprouts and green onions, stir-fry for 2 minutes.",
      "Serve topped with crushed peanuts, lime wedges, and cilantro."
    ],
    description: "Popular Thai stir-fried noodle dish with a perfect balance of sweet, sour, and savory flavors."
  }
];

module.exports = recipes;
