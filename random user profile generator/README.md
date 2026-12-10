# Random User Profile Generator

React + Redux Toolkit app that fetches users from https://randomuser.me/api/

## How to run
1. Install Node.js (v18 or newer)
2. Open a terminal in this folder and run:
   npm install
   npm run dev
3. Open the link shown in the terminal (usually http://localhost:5173)

## Folder structure
src/
  app/store.js            -> redux store
  features/usersSlice.js  -> generated users + API call + clear
  features/savedSlice.js  -> save (no duplicates) and remove
  components/Navbar.jsx   -> top navigation
  components/UserCard.jsx -> one user card
  pages/HomePage.jsx      -> generate + clear + cards
  pages/SavedPage.jsx     -> saved profiles + remove
