# React + Vite
# Rect CRUD
This project is a React-based web application designed to manage a list of football players for Moroccan teams for the 2024/2025 season. It provides CRUD (Create, Read, Update, Delete) operations for managing player data, including their names, positions, and images. Here's a breakdown of the project:

Key Features
Player Listing:

Displays a list of players with their images, names, and positions.
Includes options to modify or delete players.
Add Player:

Allows users to add new players by filling out a form with fields for name, position, and image upload.
Search Player:

Provides a search functionality to filter players by name.
Edit Player:

Enables users to update the details of an existing player, including their name, position, and image.
Styling:

The application uses a CSS file (styleJoueurs.css) for styling, ensuring a clean and user-friendly interface.
Project Structure
JoueurData.json:

Contains mock data for players, including their names, positions, and base64-encoded images.
src:

App.jsx: The main entry point of the application, defining routes for different pages.
main.jsx: Renders the React application into the DOM.
joueur/:
ListerJoueur.jsx: Lists all players and provides options to delete or modify them.
AjouterJoueur.jsx: Contains a form to add new players.
ChercherJoueur.jsx: Implements the search functionality.
ModifierJoueur.jsx: Allows editing of existing player details.
styleJoueurs.css: Styles the player management components.
Assets:

Contains images of players for display purposes.
Routing
The application uses react-router-dom for navigation:

/: Displays the list of players.
/joueur/ajouter: Page to add a new player.
/joueur/modifier/:joueurId: Page to edit an existing player.
/joueur/chercher: Page to search for players.
Data Handling
The application fetches player data from a mock API (http://localhost:3007/joueurs).
CRUD operations are performed using fetch for HTTP requests.
Technologies Used
React: For building the user interface.
React Router: For routing between pages.
CSS: For styling the components.
JSON: For mock data storage.

This project is a simple yet functional example of a React application with CRUD operations and routing.

