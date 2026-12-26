# Instagram Clone

React + Vite front end with json-server as a fake REST API.

## Run it
Needs Node.js 20.19+ or 22.12+.

    cd instagram
    npm install
    npm start

The app opens at http://localhost:5173 and the API runs at http://localhost:3000.

## Features
- Feed with like, double-click to like, comment and save
- Stories with 5-second progress bar, seen ring, and adding your own
- Profile with edit, photo upload, highlights, followers / following, posts and saved tabs
- Other users' profiles, follow / unfollow, search
- Create and delete posts
- Dark mode and mobile layout

## Folders
    db/db.json        data (your changes are saved here)
    public/images/    pictures
    src/pages/        Feed, Explore, Profile, ViewStory
    src/components/   Post, Stories, Sidebar, etc.
    src/store.jsx     loads and saves data with axios
