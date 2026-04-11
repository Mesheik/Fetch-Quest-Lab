import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [character, setCharacter] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fallbackImage =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500">
        <rect width="400" height="500" fill="#0b3d91"/>
        <rect x="20" y="20" width="360" height="460" fill="#f7d117" stroke="#111" stroke-width="8"/>
        <circle cx="200" cy="170" r="70" fill="#e62429" stroke="#111" stroke-width="8"/>
        <rect x="110" y="270" width="180" height="110" fill="#e62429" stroke="#111" stroke-width="8"/>
        <text x="200" y="440" text-anchor="middle" font-size="42" font-family="Arial" font-weight="900" fill="#111">X-MEN</text>
      </svg>
    `)

  const demoCharacter = {
    name: 'Scott Summers',
    alias: 'Cyclops',
    description:
      'A founding member of the X-Men and one of the team’s most disciplined leaders, known for powerful optic blasts.',
    powers: 'Optic blasts, tactical leadership, combat training',
    img: fallbackImage,
    affiliation: 'X-Men',
  }

  const fetchRandomCharacter = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch('https://xmenapiheroku.herokuapp.com/api/characters')
      const data = await response.json()

      console.log('API response:', data)

      if (!response.ok || !data.results || data.results.length === 0) {
        throw new Error('Could not load mutant data.')
      }

      const randomIndex = Math.floor(Math.random() * data.results.length)
      const randomCharacter = data.results[randomIndex]

      setCharacter({
        name: randomCharacter.name || 'Unknown',
        alias: randomCharacter.alias || 'Unknown Mutant',
        description: randomCharacter.description || 'No description available.',
        powers: Array.isArray(randomCharacter.powers)
          ? randomCharacter.powers.join(', ')
          : randomCharacter.powers || 'Unknown',
        img: randomCharacter.img || fallbackImage,
        affiliation: randomCharacter.affiliation || 'Unknown',
      })
    } catch (error) {
      console.log('Error fetching character:', error)
      setError(error.message)
      setCharacter(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRandomCharacter()
  }, [])

  const displayedCharacter = character || demoCharacter

  return (
    <div className="app">
      <div className="comic-page">
        <header className="header">
          <h1>X-Men Files</h1>
          <p>Explore mutant profiles in a Marvel comic-book style layout.</p>
        </header>

        <main className="character-panel">
          {loading ? (
            <p className="loading-text">Loading mutant file...</p>
          ) : (
            <>
              {error && (
                <p className="error-text">
                  Live mutant data is unavailable right now, so a demo file is being shown.
                </p>
              )}

              <div className="card-top">
                <div className="image-frame">
                  <img
                    src={displayedCharacter.img}
                    alt={displayedCharacter.alias}
                    className="character-image"
                    onError={(e) => {
                      e.currentTarget.src = fallbackImage
                    }}
                  />
                </div>

                <div className="character-main-info">
                  <h2 className="alias">{displayedCharacter.alias}</h2>
                  <p className="real-name">{displayedCharacter.name}</p>
                  <p className="affiliation">{displayedCharacter.affiliation}</p>
                </div>
              </div>

              <div className="info-box">
                <h3>Powers</h3>
                <p>{displayedCharacter.powers}</p>
              </div>

              <div className="info-box">
                <h3>Description</h3>
                <p>{displayedCharacter.description}</p>
              </div>
            </>
          )}
        </main>

        <div className="button-area">
          <button onClick={fetchRandomCharacter}>Load Another Mutant</button>
        </div>
      </div>
    </div>
  )
}

export default App