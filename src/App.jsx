import { useEffect, useMemo, useState } from 'react'
import { AdMob, AdmobConsentStatus, BannerAdPluginEvents, BannerAdPosition, BannerAdSize } from '@capacitor-community/admob'
import { Capacitor } from '@capacitor/core'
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

const footballGuides = [
  {
    title: 'How football league points work',
    intro: 'League tables turn a season of separate matches into one running comparison between clubs.',
    sections: [
      ['Points first', 'Most leagues award three points for a win, one for a draw, and none for a defeat. The club with the most points finishes higher.'],
      ['When clubs are level', 'Competitions use tie-break rules to separate clubs on the same points. Goal difference is common, while some competitions compare head-to-head results first. Always check that competition’s rules for the exact order.'],
      ['Why position matters', 'Final places can decide qualification for continental competitions or relegation. The number of places available and the rules can change by season.'],
    ],
  },
  {
    title: 'What the table numbers tell you',
    intro: 'A position and points total are a quick summary, but they do not tell the whole story of a team’s season.',
    sections: [
      ['Points and games played', 'Points measure results; games played shows how many chances each club has had. A club with fewer matches may move after its postponed fixtures are completed.'],
      ['Goal difference', 'Goal difference is goals scored minus goals conceded. It can be a tie-breaker, but it is not used in the same order in every competition.'],
      ['Read this app’s tables carefully', 'The tables here show position, club, and points only. They are final 2023/24 snapshots, not a live standings feed. Check an official competition source for current positions and full match statistics.'],
    ],
  },
  {
    title: 'How Champions League groups worked in 2023/24',
    intro: 'The 2023/24 competition used eight groups of four clubs, with each club playing the other three home and away.',
    sections: [
      ['Progression from a group', 'The top two clubs in each group advanced to the round of 16. Third-place clubs moved to the Europa League knockout play-offs, while fourth-place clubs left European competition for that season.'],
      ['Tied on points', 'A group’s final order is decided by the competition’s published tie-break rules. Points from matches between the tied clubs are considered before later criteria.'],
      ['A historical snapshot', 'The group tables in this app show the final 2023/24 points totals. The Champions League format has since changed, so these groups should not be treated as a current-season table.'],
    ],
  },
]

const officialStandings = [
  ['Premier League', 'https://www.premierleague.com/tables/premier-league'],
  ['La Liga', 'https://www.laliga.com/en-GB/laliga-easports/standing'],
  ['Serie A', 'https://www.legaseriea.it/en/serie-a/standings'],
  ['Bundesliga', 'https://www.bundesliga.com/en/bundesliga/table'],
  ['UEFA competitions', 'https://www.uefa.com/uefachampionsleague/standings/'],
]

const leagueTables = {
  'Premier League': [
    ['Manchester City', 91], ['Arsenal', 89], ['Liverpool', 82], ['Aston Villa', 68],
    ['Tottenham Hotspur', 66], ['Chelsea', 63], ['Newcastle United', 60], ['Manchester United', 60],
    ['West Ham United', 52], ['Crystal Palace', 49], ['Brighton & Hove Albion', 48], ['Bournemouth', 48],
    ['Fulham', 47], ['Wolverhampton Wanderers', 46], ['Everton', 40], ['Brentford', 39],
    ['Nottingham Forest', 32], ['Luton Town', 26], ['Burnley', 24], ['Sheffield United', 16],
  ],
  'La Liga': [
    ['Real Madrid', 95], ['Barcelona', 85], ['Girona', 81], ['Atlético Madrid', 76],
    ['Athletic Club', 68], ['Real Sociedad', 60], ['Real Betis', 57], ['Villarreal', 53],
    ['Valencia', 49], ['Alavés', 46], ['Osasuna', 45], ['Getafe', 43],
    ['Celta Vigo', 41], ['Sevilla', 41], ['Mallorca', 40], ['Las Palmas', 40],
    ['Rayo Vallecano', 38], ['Cádiz', 33], ['Granada', 21], ['Almería', 21],
  ],
  'Serie A': [
    ['Inter', 94], ['AC Milan', 75], ['Juventus', 71], ['Atalanta', 69],
    ['Bologna', 68], ['Roma', 63], ['Lazio', 61], ['Fiorentina', 60],
    ['Torino', 53], ['Napoli', 53], ['Genoa', 49], ['Monza', 45],
    ['Hellas Verona', 38], ['Lecce', 38], ['Udinese', 37], ['Cagliari', 36],
    ['Empoli', 36], ['Frosinone', 35], ['Sassuolo', 30], ['Salernitana', 17],
  ],
  Bundesliga: [
    ['Bayer Leverkusen', 90], ['VfB Stuttgart', 73], ['Bayern Munich', 72], ['RB Leipzig', 65],
    ['Borussia Dortmund', 63], ['Eintracht Frankfurt', 47], ['1899 Hoffenheim', 46], ['1. FC Heidenheim', 42],
    ['Werder Bremen', 42], ['SC Freiburg', 42], ['FC Augsburg', 39], ['VfL Wolfsburg', 37],
    ['Mainz 05', 35], ['Borussia Mönchengladbach', 34], ['Union Berlin', 33], ['VfL Bochum', 33],
    ['1. FC Köln', 27], ['Darmstadt 98', 17],
  ],
}

const standingsLeagues = Object.keys(leagueTables)
const championsLeagueGroups = {
  'Group A': [['Bayern Munich', 16], ['Copenhagen', 8], ['Galatasaray', 5], ['Manchester United', 4]],
  'Group B': [['Arsenal', 13], ['PSV Eindhoven', 9], ['Lens', 8], ['Sevilla', 2]],
  'Group C': [['Real Madrid', 18], ['Napoli', 10], ['Braga', 4], ['Union Berlin', 2]],
  'Group D': [['Real Sociedad', 12], ['Inter', 12], ['Benfica', 4], ['Red Bull Salzburg', 4]],
  'Group E': [['Atlético Madrid', 14], ['Lazio', 10], ['Feyenoord', 6], ['Celtic', 4]],
  'Group F': [['Borussia Dortmund', 11], ['Paris Saint-Germain', 8], ['AC Milan', 8], ['Newcastle United', 5]],
  'Group G': [['Manchester City', 18], ['RB Leipzig', 12], ['Young Boys', 4], ['Red Star Belgrade', 1]],
  'Group H': [['Barcelona', 12], ['Porto', 12], ['Shakhtar Donetsk', 9], ['Royal Antwerp', 3]],
}
const adUnitId = 'ca-app-pub-8321681686696587/3731810411'
const standingsOptions = [...standingsLeagues, 'Champions League']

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
  const [selectedLeague, setSelectedLeague] = useState(standingsOptions[0])
  const rows = leagueTables[selectedLeague]
  const groupTables = selectedLeague === 'Champions League' ? Object.entries(championsLeagueGroups) : []

  return (
    <section className="standings-panel">
      <div className="standings-heading">
        <div>
          <span className="eyebrow">League standings</span>
          <h2>{selectedLeague}</h2>
        </div>
        <span className="season-badge">2023/24 final</span>
      </div>
      <label className="league-select-label" htmlFor="standings-league">Choose league</label>
      <select id="standings-league" className="league-select" onChange={(event) => setSelectedLeague(event.target.value)} value={selectedLeague}>
        {standingsOptions.map((league) => <option key={league} value={league}>{league}</option>)}
      </select>
      <p className="table-note">
        {selectedLeague === 'Champions League'
          ? 'Final group-stage points for the 2023/24 season. This is historical data, not current standings.'
          : 'Final points table for the 2023/24 season. This is historical data, not current standings.'}
      </p>
      {selectedLeague === 'Champions League' ? (
        <div className="group-tables">
          {groupTables.map(([group, groupRows]) => (
            <div className="group-table" key={group}>
              <h3>{group}</h3>
              <div className="table-scroll">
                <table className="standings-table">
                  <thead><tr><th scope="col">Pos</th><th scope="col" className="club-column">Club</th><th scope="col">Pts</th></tr></thead>
                  <tbody>
                    {groupRows.map(([club, points], index) => (
                      <tr key={club}>
                        <td>{index + 1}</td>
                        <th scope="row" className="club-column">{club}</th>
                        <td className="points-cell">{points}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="table-scroll">
            <table className="standings-table">
              <thead><tr><th scope="col">Pos</th><th scope="col" className="club-column">Club</th><th scope="col">Pts</th></tr></thead>
              <tbody>
                {rows.map(([club, points], index) => (
                  <tr key={club} className={index < 4 ? 'qualification-row' : ''}>
                    <td>{index + 1}</td>
                    <th scope="row" className="club-column">{club}</th>
                    <td className="points-cell">{points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {selectedLeague !== 'Bundesliga' && <p className="standings-legend"><span aria-hidden="true" /> Champions League qualification places</p>}
        </>
      )}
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

function FootballGuides() {
  return (
    <section className="guides-content">
      <div className="guides-intro">
        <span className="eyebrow">The basics, clearly explained</span>
        <h2>Football guides</h2>
        <p>Learn how league points, table positions, and European group stages work. These short explainers are written for this app.</p>
      </div>
      <div className="guide-grid">
        {footballGuides.map((guide, index) => (
          <article className="guide-card" key={guide.title}>
            <span className="guide-number">GUIDE {String(index + 1).padStart(2, '0')}</span>
            <h3>{guide.title}</h3>
            <p className="guide-intro">{guide.intro}</p>
            <div className="guide-sections">
              {guide.sections.map(([heading, text]) => (
                <section key={heading}>
                  <h4>{heading}</h4>
                  <p>{text}</p>
                </section>
              ))}
            </div>
          </article>
        ))}
      </div>
      <aside className="official-sources">
        <h3>Where to check current standings</h3>
        <p>Our standings are historical examples. Use competition organizers for current tables, regulations, and fixtures.</p>
        <div className="source-links">
          {officialStandings.map(([name, url]) => (
            <a href={url} key={name} rel="noreferrer" target="_blank">{name}<span aria-hidden="true">↗</span></a>
          ))}
        </div>
      </aside>
    </section>
  )
}

function App() {
  const [activeView, setActiveView] = useState('matches')
  const [activeLeague, setActiveLeague] = useState('All')
  const [favoriteIds, setFavoriteIds] = useState([])
  const [adError, setAdError] = useState('')

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return undefined

    let active = true
    let sizeListener
    let failedListener

    const loadBanner = async () => {
      let consentInfo = await AdMob.requestConsentInfo()
      if (consentInfo.isConsentFormAvailable && consentInfo.status === AdmobConsentStatus.REQUIRED) {
        consentInfo = await AdMob.showConsentForm()
      }
      if (!active) return
      if (!consentInfo.canRequestAds) {
        setAdError('Ads cannot be requested until the required consent is available.')
        return
      }

      await AdMob.initialize({ initializeForTesting: import.meta.env.DEV })
      sizeListener = await AdMob.addListener(BannerAdPluginEvents.SizeChanged, ({ height }) => {
        document.documentElement.style.setProperty('--ad-banner-height', `${height}px`)
      })
      failedListener = await AdMob.addListener(BannerAdPluginEvents.FailedToLoad, (error) => {
        console.error('AdMob banner failed to load', error)
        if (active) setAdError('Banner ad could not be loaded.')
      })
      await AdMob.showBanner({
        adId: adUnitId,
        adSize: BannerAdSize.ADAPTIVE_BANNER,
        position: BannerAdPosition.BOTTOM_CENTER,
        isTesting: import.meta.env.DEV,
      })
    }

    loadBanner().catch((error) => {
      console.error('AdMob setup failed', error)
      if (active) setAdError('Ads are unavailable right now.')
    })

    return () => {
      active = false
      sizeListener?.remove().catch((error) => console.error('Could not remove AdMob size listener', error))
      failedListener?.remove().catch((error) => console.error('Could not remove AdMob error listener', error))
      document.documentElement.style.removeProperty('--ad-banner-height')
      AdMob.removeBanner().catch((error) => console.error('Could not remove AdMob banner', error))
    }
  }, [])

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
    guides: 'Football Guides',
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

      {activeView === 'guides' && <FootballGuides />}

      {adError && <p className="ad-error" role="status">{adError}</p>}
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
        <button className={activeView === 'guides' ? 'active' : ''} type="button" aria-label="Guides" aria-current={activeView === 'guides' ? 'page' : undefined} onClick={() => setActiveView('guides')}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v14H4zM8 9h8M8 13h8M8 17h5" /></svg>
          Guides
        </button>
      </nav>
    </main>
  )
}

export default App
