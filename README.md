# Anime Lines

Anime Lines is a React app that fetches random anime quotes from a public API and displays them in a manga panel-inspired layout. The app automatically loads a quote when the page opens and lets the user fetch another one with a button.

## Features

- Fetches a random anime quote from a public API
- Uses `useEffect` to load data on mount
- Uses `useState` to manage quote, loading, and error state
- Includes a button to fetch a new quote
- Shows a loading state while data is being fetched
- Handles API rate-limit errors with a fallback demo quote
- Styled in a manga panel theme

## API Used

Animechan API  
Documentation: https://animechan.io/docs

## How to Run Locally

1. Clone the repository
2. Open the project folder in VS Code
3. Install dependencies:

npm install

## Technical Challenge

One technical challenge I ran into was the API rate limit. After a few requests, the API stopped returning quote data and instead returned an error message. I handled this by adding error state and a fallback demo quote so the app could still display content while keeping the layout usable.

## Future Improvements
1. Add anime music with a play/pause toggle
2. Add search by anime title
3. Add more manga-style visual effects