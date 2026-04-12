import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [character, setCharacter] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [animatePanel, setAnimatePanel] = useState(false)
 
  const xMenNames = [
    'Wolverine',
    'Cyclops',
    'Storm',
    'Rogue',
    'Beast',
    'Gambit',
    'Jubilee',
    'Nightcrawler',
    'Colossus',
    'Iceman',
    'Jean Grey',
    'Phoenix',
    'Professor X',
    'Magneto',
    'Mystique',
  ]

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

  const getPowersText = (alias) => {
    const powersMap = {
      Wolverine: 'Adamantium claws, healing factor, enhanced senses',
      Cyclops: 'Optic blasts, tactical leadership, combat training',
      Storm: 'Weather manipulation, flight, lightning control',
      Rogue: 'Power absorption, super strength, flight',
      Beast: 'Super strength, agility, genius intellect',
      Gambit: 'Kinetic energy charging, agility, staff combat',
      Jubilee: 'Energy plasmoids, agility, fireworks blasts',
      Nightcrawler: 'Teleportation, agility, swordsmanship',
      Colossus: 'Organic steel form, super strength, durability',
      Iceman: 'Ice generation, freezing powers, ice constructs',
      'Jean Grey': 'Telepathy, telekinesis, psychic power',
      Phoenix: 'Telepathy, telekinesis, cosmic fire power',
      'Professor X': 'Telepathy, mind control, psychic defense',
      Magneto: 'Magnetism control, force fields, metal manipulation',
      Mystique: 'Shape-shifting, infiltration, combat skill',
    }

    return powersMap[alias] || 'Unique mutant abilities'
  }

  const getFallbackCharacter = () => ({
    name: 'Scott Summers',
    alias: 'Cyclops',
    description: 'X-Men Vol. 1 #1 (September, 1963)',
    powersList: 'Optic blasts, tactical leadership, combat training',
    intelligence: 75,
    strength: 10,
    speed: 23,
    durability: 42,
    power: 100,
    combat: 80,
    height: "6'3",
    weight: '195 lb',
    alignment: 'good',
    publisher: 'Marvel Comics',
    img: fallbackImage,
    affiliation: 'X-Men',
  })

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

  const fetchRandomCharacter = async () => {
    setLoading(true)
    setError('')
    setAnimatePanel(true)

    try {
      const [response] = await Promise.all([
        fetch('https://akabab.github.io/superhero-api/api/all.json'),
        wait(600),
      ])

      const data = await response.json()

      if (!response.ok || !Array.isArray(data) || data.length === 0) {
        throw new Error('Could not load mutant data.')
      }

      const mutants = data.filter((hero) =>
        xMenNames.some((name) => hero.name?.toLowerCase() === name.toLowerCase())
      )

      if (mutants.length === 0) {
        throw new Error('No X-Men characters found.')
      }

      const randomIndex = Math.floor(Math.random() * mutants.length)
      const randomCharacter = mutants[randomIndex]

      setCharacter({
        name: randomCharacter.biography?.fullName || randomCharacter.name || 'Unknown',
        alias: randomCharacter.name || 'Unknown Mutant',

        description:
          randomCharacter.biography?.firstAppearance ||
          randomCharacter.work?.occupation ||
          'No description available.',

        powersList: getPowersText(randomCharacter.name),

        intelligence: randomCharacter.powerstats?.intelligence || 0,
        strength: randomCharacter.powerstats?.strength || 0,
        speed: randomCharacter.powerstats?.speed || 0,
        durability: randomCharacter.powerstats?.durability || 0,
        power: randomCharacter.powerstats?.power || 0,
        combat: randomCharacter.powerstats?.combat || 0,

        height: randomCharacter.appearance?.height?.[1] || 'Unknown',
        weight: randomCharacter.appearance?.weight?.[1] || 'Unknown',

        alignment: randomCharacter.biography?.alignment || 'unknown',
        publisher: randomCharacter.biography?.publisher || 'Unknown',

        img: randomCharacter.images?.lg || randomCharacter.images?.md || fallbackImage,

        affiliation: randomCharacter.connections?.groupAffiliation || 'X-Men',
      })
    } catch (error) {
      console.log('Error fetching character:', error)
      setError(error.message)
      setCharacter(getFallbackCharacter())
    } finally {
      setLoading(false)
      setTimeout(() => setAnimatePanel(false), 650)
    }
  }

  useEffect(() => {
    fetchRandomCharacter()
  }, [])

  const safeCharacter = character || getFallbackCharacter()

  return (
    <div className="app">
      <div className="comic-page page-enter">
        <header className="header">
          <h1>X-Men Files</h1>
          <p>Explore mutant profiles in a Marvel comic-book style layout.</p>
        </header>

        <main className={`character-panel ${animatePanel ? 'panel-refresh' : ''}`}>
          {loading ? (
            <p className="loading-text">Loading mutant file...</p>
          ) : (
            <>
              {error && (
                <p className="error-text">
                  Live mutant data is unavailable right now, so a backup file is being shown.
                </p>
              )}

              <div className="card-top">
                <div className="image-frame">
                  <img
                    src={safeCharacter.img}
                    alt={safeCharacter.alias}
                    className="character-image"
                    onError={(e) => {
                      e.currentTarget.src = fallbackImage
                    }}
                  />
                </div>

                <div className="character-main-info">
                  <h2 className="alias">{safeCharacter.alias}</h2>
                  <p className="real-name">{safeCharacter.name}</p>
                  <p className="affiliation">{safeCharacter.affiliation}</p>
                  <p className={`alignment ${safeCharacter.alignment}`}>
                    {safeCharacter.alignment.toUpperCase()}
                  </p>
                </div>
              </div>

              <div className="info-box">
                <h3>Powers & Stats</h3>

                <p className="powers-text">{safeCharacter.powersList}</p>

                <div className="stat-row">
                  <span>Intelligence</span>
                  <div className="stat-bar">
                    <div className="stat-fill" style={{ width: `${safeCharacter.intelligence}%` }}></div>
                  </div>
                  <span>{safeCharacter.intelligence}</span>
                </div>

                <div className="stat-row">
                  <span>Strength</span>
                  <div className="stat-bar">
                    <div className="stat-fill" style={{ width: `${safeCharacter.strength}%` }}></div>
                  </div>
                  <span>{safeCharacter.strength}</span>
                </div>

                <div className="stat-row">
                  <span>Speed</span>
                  <div className="stat-bar">
                    <div className="stat-fill" style={{ width: `${safeCharacter.speed}%` }}></div>
                  </div>
                  <span>{safeCharacter.speed}</span>
                </div>

                <div className="stat-row">
                  <span>Durability</span>
                  <div className="stat-bar">
                    <div className="stat-fill" style={{ width: `${safeCharacter.durability}%` }}></div>
                  </div>
                  <span>{safeCharacter.durability}</span>
                </div>

                <div className="stat-row">
                  <span>Power</span>
                  <div className="stat-bar">
                    <div className="stat-fill" style={{ width: `${safeCharacter.power}%` }}></div>
                  </div>
                  <span>{safeCharacter.power}</span>
                </div>

                <div className="stat-row">
                  <span>Combat</span>
                  <div className="stat-bar">
                    <div className="stat-fill" style={{ width: `${safeCharacter.combat}%` }}></div>
                  </div>
                  <span>{safeCharacter.combat}</span>
                </div>
              </div>

              <div className="info-box">
                <h3>Profile</h3>
                <p>Height: {safeCharacter.height}</p>
                <p>Weight: {safeCharacter.weight}</p>
                <p>Publisher: {safeCharacter.publisher}</p>
              </div>

              <div className="info-box">
                <h3>First Appearance</h3>
                <p>{safeCharacter.description}</p>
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