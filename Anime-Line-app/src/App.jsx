import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchQuote = async () => {
    setLoading(true)

    try {
      const response = await fetch('https://api.animechan.io/v1/quotes/random')
      const data = await response.json()
      setQuote(data)
    } catch (error) {
      console.error('Error fetching quote:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchQuote()
  }, [])

  return (
    <div className="app">
      <div className="manga-page">
        <header className="header">
          <h1>Anime Lines</h1>
          <p>Discover dramatic anime quotes in a manga panel style.</p>
        </header>

        <main className="quote-panel">
          {loading ? (
            <p className="quote-text">Loading quote...</p>
          ) : (
            <>
          <p className="quote-text">"{quote.quote}"</p>

          <div className="quote-info">
            <p className="character-name">{quote.character}</p>
            <p className="anime-title">{quote.anime}</p>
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