import './App.css'

function App() {
  return (
    <div className="app">
      <div className="manga-page">
        <header className="header">
          <h1>Anime Lines</h1>
          <p>Discover dramatic anime quotes in a manga panel style.</p>
        </header>

        <main className="quote-panel">
          <p className="quote-text">
            "Your anime quote will appear here."
          </p>

          <div className="quote-info">
            <p className="character-name">Character Name</p>
            <p className="anime-title">Anime Title</p>
          </div>
        </main>

        <div className="button-area">
          <button>Next Panel</button>
        </div>
      </div>
    </div>
  )
}

export default App