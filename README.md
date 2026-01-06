# Recipe App

A full-stack recipe application built with React, Node.js, and Express. This app allows users to browse recipes, view detailed information, and search for recipes by name, category, or description.

## Features

- Browse a collection of recipes with images and descriptions
- View detailed recipe information including ingredients and instructions
- Search functionality to find recipes by name, category, or description
- Responsive design that works on desktop and mobile devices
- Card-based UI for easy recipe browsing
- Clean and modern user interface

## Technology Stack

### Frontend
- React
- JavaScript
- CSS3

### Backend
- Node.js
- Express
- CORS middleware

## Project Structure

```
Recipe-App/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── RecipeCard.js
│   │   │   ├── RecipeList.js
│   │   │   └── RecipeDetail.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   └── package.json
├── server/                 # Node.js backend
│   ├── index.js
│   ├── recipesData.js
│   └── package.json
└── README.md
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm

### Setup Instructions

1. Clone the repository or navigate to the project directory

2. Install backend dependencies:
```bash
cd server
npm install
```

3. Install frontend dependencies:
```bash
cd ../client
npm install
```

## Running the Application

### Start the Backend Server

1. Navigate to the server directory:
```bash
cd server
```

2. Start the server:
```bash
npm start
```

The server will run on `http://localhost:5001`

### Start the Frontend

1. Open a new terminal and navigate to the client directory:
```bash
cd client
```

2. Start the React app:
```bash
npm start
```

The app will open in your browser at `http://localhost:3000`

## API Endpoints

- `GET /api/recipes` - Get all recipes
- `GET /api/recipes/:id` - Get a specific recipe by ID
- `GET /api/recipes/search/:query` - Search recipes by query

## Features Implemented

1. **Project Setup**: Successfully set up React frontend and Node.js/Express backend
2. **UI Generation**: Created responsive user interface with modern design
3. **Sample Data**: Generated 8 diverse recipes with complete information
4. **Recipe Display**: Implemented card-based layout for recipe browsing
5. **Recipe Detail Component**: Developed detailed view with ingredients and instructions
6. **Search Functionality**: Added real-time search across recipe names, categories, and descriptions

## Sample Recipes Included

- Classic Spaghetti Carbonara (Italian)
- Chicken Tikka Masala (Indian)
- Caesar Salad (Salad)
- Beef Tacos (Mexican)
- Margherita Pizza (Italian)
- Chocolate Chip Cookies (Dessert)
- Greek Salad (Salad)
- Pad Thai (Thai)

## Development Notes

This project was developed using:
- Visual Studio Code
- GitHub for version control
- npx create-react-app for React setup
- Modern JavaScript (ES6+)

## Future Enhancements

- Add user authentication
- Allow users to add their own recipes
- Implement recipe ratings and reviews
- Add filtering by category
- Include nutritional information
- Add recipe favorites feature

## Author

Created as part of a career simulation project demonstrating full-stack web development skills.

## License

This project is for educational purposes.
