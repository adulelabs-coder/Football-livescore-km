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
const todayLabel = new Intl.DateTimeFormat('en', { weekday: 'short', day: 'numeric', month: 'short' }).format(new Date())

const premierLeagueTable = [
  ['Manchester City', 38, 28, 7, 3, 62, 91],
  ['Arsenal', 38, 28, 5, 5, 62, 89],
  ['Liverpool', 38, 24, 10, 4, 45, 82],
  ['Aston Villa', 38, 20, 8, 10, 15, 68],
  ['Tottenham Hotspur', 38, 20, 6, 12, 13, 66],
  ['Chelsea', 38, 18, 9, 11, 14, 63],
  ['Newcastle United', 38, 18, 6, 14, 23, 60],
  ['Manchester United', 38, 18, 6, 14, -1, 60],
  ['West Ham United', 38, 14, 10, 14, -14, 52],
  ['Crystal Palace', 38, 13, 10, 15, -1, 49],
  ['Brighton & Hove Albion', 38, 12, 12, 14, -7, 48],
  ['Bournemouth', 38, 13, 9, 16, -13, 48],
  ['Fulham', 38, 13, 8, 17, -6, 47],
  ['Wolverhampton Wanderers', 38, 13, 7, 18, -15, 46],
  ['Everton', 38, 13, 9, 16, -11, 40],
  ['Brentford', 38, 10, 9, 19, -9, 39],
  ['Nottingham Forest', 38, 9, 9, 20, -18, 32],
  ['Luton Town', 38, 6, 8, 24, -33, 26],
  ['Burnley', 38, 5, 9, 24, -37, 24],
  ['Sheffield United', 38, 3, 7, 28, -69, 16],
]

function TeamBadge({ code, color }) {
  return <span className="team-badge" style={{ '--team-color': color }}>{code}</span>
}

function MatchCard({ match, isFavorite, onToggleFavorite }) {
  const isScheduled = match.homeScore === null

  return (
    <article className="match-card">
      <div className="match-meta">
        <span className={match.live ? 'status status-live' : 'status'}>{match.status}</span>
        {match.minute && <span className="minute">{match.minute}</span>}
        <button
          aria-label={`${isFavorite ? 'Remove' : 'Add'} ${match.home} vs ${match.away} ${isFavorite ? 'from' : 'to'} favorites`}
          aria-pressed={isFavorite}
          className={`match-favorite ${isFavorite ? 'active' : ''}`}
          onClick={() => onToggleFavorite(match.id)}
          type="button"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" /></svg>
        </button>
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
      <div className="match-league">{match.league}</div>
    </article>
  )
}

function StandingsTable() {
  return (
    <section className="standings-panel">
      <div className="standings-heading">
        <div>
          <span className="eyebrow">League standings</span>
          <h2>Premier League</h2>
        </div>
        <span className="season-badge">2023/24 final</span>
      </div>
      <p className="table-note">Example historical standings. This table is not live or current-season data.</p>
      <div className="table-scroll">
        <table className="standings-table">
          <thead>
            <tr><th scope="col">Pos</th><th scope="col" className="club-column">Club</th><th scope="col">P</th><th scope="col">W</th><th scope="col">D</th><th scope="col">L</th><th scope="col">GD</th><th scope="col">Pts</th></tr>
          </thead>
          <tbody>
            {premierLeagueTable.map(([club, played, won, drawn, lost, goalDifference, points], index) => (
              <tr key={club} className={index < 4 ? 'qualification-row' : ''}>
                <td>{index + 1}</td>
                <th scope="row" className="club-column">{club}</th>
                <td>{played}</td><td>{won}</td><td>{drawn}</td><td>{lost}</td>
                <td>{goalDifference > 0 ? `+${goalDifference}` : goalDifference}</td>
                <td className="points-cell">{points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="standings-legend"><span aria-hidden="true" /> Champions League places</p>
    </section>
  )
}

function EmptyState({ title, message, action, onAction }) {
  return (
    <div className="empty-state">
      <span className="empty-icon" aria-hidden="true">⚽</span>
      <h2>{title}</h2>
      <p>{message}</p>
      {action && <button className="primary-button" onClick={onAction} type="button">{action}</button>}
    </div>
  )
}

function App() {
  const [activeView, setActiveView] = useState('matches')
  const [activeLeague, setActiveLeague] = useState('All')
  const [favoriteIds, setFavoriteIds] = useState([])

  const visibleMatches = useMemo(() => {
    const leagueMatches = activeLeague === 'All' ? matches : matches.filter((match) => match.league === activeLeague)
    return activeView === 'favorites'
      ? leagueMatches.filter((match) => favoriteIds.includes(match.id))
      : leagueMatches
  }, [activeLeague, activeView, favoriteIds])

  const toggleFavorite = (matchId) => {
    setFavoriteIds((current) => current.includes(matchId)
      ? current.filter((id) => id !== matchId)
      : [...current, matchId])
  }

  const viewTitles = {
    matches: 'Match Centre',
    leagues: 'League Table',
    favorites: 'Your Favorites',
    news: 'Football News',
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">K</div>
          <div>
            <strong>Kickoff</strong>
            <span>Football centre</span>
          </div>
        </div>
        <span className="demo-badge">DEMO DATA</span>
      </header>

      <section className="hero">
        <div>
          <span className="eyebrow">{todayLabel}</span>
          <h1>{viewTitles[activeView]}</h1>
        </div>
        {activeView !== 'favorites' && (
          <button className="favorite-toggle" type="button" onClick={() => setActiveView('favorites')}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" /></svg>
            Favorites
          </button>
        )}
      </section>

      {activeView === 'matches' && (
        <>
          <nav className="league-tabs" aria-label="Filter matches by league">
            {leagues.map((league) => (
              <button key={league} type="button" className={activeLeague === league ? 'active' : ''} onClick={() => setActiveLeague(league)}>
                {league}
              </button>
            ))}
          </nav>
          <section className="scoreboard" aria-live="polite">
            {visibleMatches.map((match) => (
              <MatchCard key={match.id} match={match} isFavorite={favoriteIds.includes(match.id)} onToggleFavorite={toggleFavorite} />
            ))}
          </section>
        </>
      )}

      {activeView === 'leagues' && <StandingsTable />}

      {activeView === 'favorites' && (
        visibleMatches.length > 0
          ? <section className="scoreboard" aria-live="polite">{visibleMatches.map((match) => <MatchCard key={match.id} match={match} isFavorite onToggleFavorite={toggleFavorite} />)}</section>
          : <EmptyState title="No favorite matches yet" message="Tap the star on a match to save it here." action="Browse matches" onAction={() => setActiveView('matches')} />
      )}

      {activeView === 'news' && (
        <EmptyState title="News feed coming soon" message="A football news feed is not connected yet. Match scores and standings here are sample data." />
      )}

      <p className="data-disclaimer">Scores and fixtures are examples, not live match data.</p>

      <nav className="bottom-nav" aria-label="Primary navigation">
        <button className={activeView === 'matches' ? 'active' : ''} type="button" aria-label="Matches" aria-current={activeView === 'matches' ? 'page' : undefined} onClick={() => setActiveView('matches')}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4h8M12 4v16M7 20h10M5 8h14v7H5z" /></svg>
          Matches
        </button>
        <button className={activeView === 'leagues' ? 'active' : ''} type="button" aria-label="League table" aria-current={activeView === 'leagues' ? 'page' : undefined} onClick={() => setActiveView('leagues')}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg>
          Leagues
        </button>
        <button className={activeView === 'favorites' ? 'active' : ''} type="button" aria-label="Favorites" aria-current={activeView === 'favorites' ? 'page' : undefined} onClick={() => setActiveView('favorites')}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" /></svg>
          Favorites
        </button>
        <button className={activeView === 'news' ? 'active' : ''} type="button" aria-label="News" aria-current={activeView === 'news' ? 'page' : undefined} onClick={() => setActiveView('news')}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v14H4zM8 9h8M8 13h8M8 17h5" /></svg>
          News
        </button>
      </nav>
    </main>
  )
}

export default App
