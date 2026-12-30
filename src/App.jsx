import { useMemo, useState } from 'react'
import './App.css'

const matches = [
  { id: 1, league: 'Premier League', status: 'HT', minute: '45+2', home: 'Arsenal', away: 'Chelsea', homeScore: 2, awayScore: 1, homeCode: 'ARS', awayCode: 'CHE', homeColor: '#e63946', awayColor: '#2563eb', live: true },
  { id: 2, league: 'La Liga', status: 'LIVE', minute: '67', home: 'Barcelona', away: 'Real Madrid', homeScore: 1, awayScore: 1, homeCode: 'BAR', awayCode: 'RMA', homeColor: '#7c3aed', awayColor: '#f5c542', live: true },
  { id: 3, league: 'Champions League', status: 'LIVE', minute: '78', home: 'PSG', away: 'Bayern', homeScore: 2, awayScore: 2, homeCode: 'PSG', awayCode: 'BAY', homeColor: '#2563eb', awayColor: '#dc2626', live: true },
  { id: 4, league: 'Serie A', status: 'FT', minute: 'FT', home: 'Juventus', away: 'AC Milan', homeScore: 3, awayScore: 0, homeCode: 'JUV', awayCode: 'MIL', homeColor: '#1f2937', awayColor: '#ef4444', live: false },
  { id: 5, league: 'Bundesliga', status: '18:30', minute: '', home: 'Dortmund', away: 'Leverkusen', homeScore: null, awayScore: null, homeCode: 'BVB', awayCode: 'LEV', homeColor: '#facc15', awayColor: '#111827', live: false },
  { id: 6, league: 'Premier League', status: '20:00', minute: '', home: 'Liverpool', away: 'Tottenham', homeScore: null, awayScore: null, homeCode: 'LIV', awayCode: 'TOT', homeColor: '#dc2626', awayColor: '#1f2937', live: false },
]

const leagues = ['All', 'Premier League', 'La Liga', 'Champions League', 'Serie A', 'Bundesliga']

function TeamBadge({ code, color }) {
  return <span className="team-badge" style={{ '--team-color': color }}>{code}</span>
}

function MatchCard({ match }) {
  const isScheduled = match.homeScore === null
  return (
    <article className="match-card">
      <div className="match-meta">
        <span className={match.live ? 'status status-live' : 'status'}>{match.status}</span>
        {match.minute && <span className="minute">{match.minute}</span>}
      </div>
      <div className="teams">
        <div className="team">
          <TeamBadge code={match.homeCode} color={match.homeColor} />
          <span>{match.home}</span>
        </div>
        <div className="score">
          {isScheduled ? <span className="scheduled-time">{match.status}</span> : <><b>{match.homeScore}</b><i>:</i><b>{match.awayScore}</b></>}
        </div>
        <div className="team team-away">
          <span>{match.away}</span>
          <TeamBadge code={match.awayCode} color={match.awayColor} />
        </div>
      </div>
    </article>
  )
}

function App() {
  const [activeLeague, setActiveLeague] = useState('All')
  const [favoritesOnly, setFavoritesOnly] = useState(false)

  const filteredMatches = useMemo(
    () => activeLeague === 'All' ? matches : matches.filter((match) => match.league === activeLeague),
    [activeLeague],
  )

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">K</div>
          <div>
            <strong>Kickoff</strong>
            <span>Live football</span>
          </div>
        </div>
        <button className="icon-button" aria-label="Notifications" type="button">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></svg>
        </button>
      </header>

      <section className="hero">
        <div>
          <span className="eyebrow">Today · 30 Dec</span>
          <h1>Match Centre</h1>
        </div>
        <button className={`favorite-toggle ${favoritesOnly ? 'active' : ''}`} type="button" onClick={() => setFavoritesOnly((value) => !value)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" /></svg>
          Favorites
        </button>
      </section>

      <nav className="league-tabs" aria-label="Leagues">
        {leagues.map((league) => (
          <button key={league} type="button" className={activeLeague === league ? 'active' : ''} onClick={() => setActiveLeague(league)}>
            {league}
          </button>
        ))}
      </nav>

      <section className="scoreboard" aria-live="polite">
        {filteredMatches.map((match) => (
          <div key={match.id}>
            {match.id === 1 || activeLeague !== 'All' ? null : null}
            <MatchCard match={match} />
          </div>
        ))}
      </section>

      <nav className="bottom-nav" aria-label="Primary navigation">
        <button className="active" type="button" aria-label="Matches">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4h8M12 4v16M7 20h10M5 8h14v7H5z" /></svg>
          Matches
        </button>
        <button type="button" aria-label="Leagues">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg>
          Leagues
        </button>
        <button type="button" aria-label="Favorites">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" /></svg>
          Favorites
        </button>
        <button type="button" aria-label="News">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v14H4zM8 9h8M8 13h8M8 17h5" /></svg>
          News
        </button>
      </nav>
    </main>
  )
}

export default App
