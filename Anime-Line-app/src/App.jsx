import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const demoQuote = {
    quote: 'A lesson without pain is meaningless.',
    character: 'Edward Elric',
    anime: 'Fullmetal Alchemist: Brotherhood',
  }

  const fetchQuote = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch('https://api.animechan.io/v1/quotes/random')
      const data = await response.json()

      console.log(data)

      if (data.message) {
        throw new Error(data.message)
      }

      setQuote(data.data)
    } catch (error) {
      console.log('Error fetching quote:', error)
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchQuote()
  }, [])

  const displayedQuote = quote || demoQuote

  return (
    <div className="app">
      <div className="manga-page">
        <header className="header">
          <h1>Anime Lines</h1>
          <p>Discover dramatic anime quotes in a manga panel style.</p>
        </header>

        <main className="quote-panel">
          {loading ? (
            <p className="loading-text">Loading quote...</p>
          ) : (
            <>
              {error && (
                <p className="error-text">
                  API limit reached right now. Showing demo quote for styling.
                </p>
              )}

              <p className="quote-text">"{displayedQuote.quote}"</p>

              <div className="quote-info">
                <p className="character-name">{displayedQuote.character}</p>
                <p className="anime-title">{displayedQuote.anime}</p>
              </div>
            </>
          )}
        </main>

        <div className="button-area">
          <button onClick={fetchQuote}>Next Panel</button>
        </div>
      </div>
    </div>
  )
}

export default App