import './index.css'

const stats = [
  { label: 'Matches Today', value: '24', change: '+8.2%', icon: '⚽' },
  { label: 'Live Matches', value: '06', change: 'Live now', icon: '◉' },
  { label: 'Active Leagues', value: '12', change: 'Across 8 countries', icon: '🏆' },
  { label: 'Teams Tracked', value: '248', change: '+12 this week', icon: '🛡' },
]

const matches = [
  { league: 'PREMIER LEAGUE', home: 'Arsenal', away: 'Chelsea', homeScore: 2, awayScore: 1, time: "67'", status: 'LIVE', color: 'lime' },
  { league: 'LA LIGA', home: 'Real Madrid', away: 'Barcelona', homeScore: 0, awayScore: 0, time: '20:00', status: 'UPCOMING', color: 'blue' },
  { league: 'SERIE A', home: 'Inter Milan', away: 'Juventus', homeScore: 3, awayScore: 1, time: 'FT', status: 'FINISHED', color: 'purple' },
]

const standings = [
  { pos: 1, team: 'Arsenal', played: 18, gd: '+28', points: 45 },
  { pos: 2, team: 'Liverpool', played: 18, gd: '+25', points: 42 },
  { pos: 3, team: 'Man City', played: 17, gd: '+22', points: 40 },
  { pos: 4, team: 'Aston Villa', played: 18, gd: '+16', points: 39 },
  { pos: 5, team: 'Tottenham', played: 18, gd: '+13', points: 36 },
]

const performance = [38, 55, 43, 72, 58, 85, 68, 94, 76, 88, 65, 100]

function App() {
  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-white/[0.06] bg-[#0d1526] lg:flex">
        <div className="flex h-20 items-center gap-3 border-b border-white/[0.06] px-7">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-400 text-xl font-black text-slate-950">F</div>
          <div>
            <h1 className="text-lg font-bold tracking-wide">FOOT<span className="text-lime-400">IQ</span></h1>
            <p className="text-[10px] tracking-[0.2em] text-slate-500">ANALYTICS PLATFORM</p>
          </div>
        </div>

        <div className="px-5 pt-8">
          <p className="mb-4 px-3 text-[10px] font-bold tracking-[0.2em] text-slate-500">WORKSPACE</p>
          <nav className="space-y-1">
            {[
              ['▦', 'Overview', true],
              ['◷', 'Matches', false],
              ['♜', 'Leagues', false],
              ['♙', 'Teams', false],
              ['⇄', 'Compare', false],
            ].map(([icon, label, active]) => (
              <a
                key={label as string}
                href="#"
                className={`flex items-center gap-4 rounded-xl px-4 py-3 text-sm transition ${
                  active
                    ? 'bg-lime-400/10 font-semibold text-lime-300'
                    : 'text-slate-400 hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                <span className="w-5 text-center text-lg">{icon}</span>
                {label}
                {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-lime-400" />}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 px-5">
          <p className="mb-4 px-3 text-[10px] font-bold tracking-[0.2em] text-slate-500">PERSONAL</p>
          <nav className="space-y-1">
            {[
              ['☆', 'Favorites'],
              ['⚙', 'Settings'],
            ].map(([icon, label]) => (
              <a key={label} href="#" className="flex items-center gap-4 rounded-xl px-4 py-3 text-sm text-slate-400 transition hover:bg-white/[0.04] hover:text-white">
                <span className="w-5 text-center text-lg">{icon}</span>
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-5">
          <div className="rounded-2xl border border-lime-400/10 bg-gradient-to-br from-lime-400/10 to-transparent p-4">
            <p className="text-xs font-semibold text-lime-300">FOOTIQ PRO</p>
            <p className="mt-2 text-xs leading-5 text-slate-400">Explore deeper match insights and team statistics.</p>
            <button className="mt-4 w-full rounded-lg bg-lime-400 py-2 text-xs font-bold text-slate-950 transition hover:bg-lime-300">
              Explore features
            </button>
          </div>
          <div className="mt-5 flex items-center gap-3 border-t border-white/[0.06] pt-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-400/20 text-sm font-bold text-sky-300">U</div>
            <div>
              <p className="text-xs font-semibold">User Account</p>
              <p className="text-[10px] text-slate-500">Free plan</p>
            </div>
            <span className="ml-auto text-slate-500">···</span>
          </div>
        </div>
      </aside>

      <main className="min-h-screen lg:ml-64">
        <header className="sticky top-0 z-10 flex h-20 items-center justify-between border-b border-white/[0.06] bg-[#0b1120]/90 px-5 backdrop-blur-xl sm:px-8 lg:px-10">
          <div>
            <p className="text-xs text-slate-500">Workspace / Overview</p>
            <h2 className="mt-1 text-lg font-bold">Dashboard</h2>
          </div>
          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 md:flex">
              <span className="text-slate-500">⌕</span>
              <span className="text-xs text-slate-500">Search teams, leagues...</span>
              <span className="ml-8 rounded border border-white/10 px-1.5 py-0.5 text-[10px] text-slate-500">⌘ K</span>
            </div>
            <button aria-label="Notifications" className="relative rounded-xl border border-white/[0.08] p-2.5 text-slate-400 hover:bg-white/[0.05]">
              ♧
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-lime-400" />
            </button>
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-sky-300/20 bg-sky-400/10 text-xs font-bold text-sky-300">U</div>
          </div>
        </header>

        <div className="mx-auto max-w-[1500px] space-y-8 p-5 sm:p-8 lg:p-10">
          <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm text-slate-400">Sunday, December 27, 2026</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Welcome back, <span className="text-lime-400">Football Fan.</span></h2>
              <p className="mt-2 text-sm text-slate-500">Here's what's happening across the football world.</p>
            </div>
            <button className="w-fit rounded-xl bg-lime-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-lime-300">
              + Explore matches
            </button>
          </section>

          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={stat.label} className="rounded-2xl border border-white/[0.07] bg-[#151f32] p-5 transition hover:-translate-y-1 hover:border-lime-400/20">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-400">{stat.label}</p>
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${
                    index === 0 ? 'bg-lime-400/10 text-lime-300' :
                    index === 1 ? 'bg-red-400/10 text-red-300' :
                    index === 2 ? 'bg-sky-400/10 text-sky-300' :
                    'bg-violet-400/10 text-violet-300'
                  }`}>{stat.icon}</span>
                </div>
                <div className="mt-5 flex items-end justify-between">
                  <p className="text-3xl font-bold tracking-tight">{stat.value}</p>
                  <span className={`text-xs ${index === 1 ? 'text-red-300' : 'text-lime-300'}`}>{stat.change}</span>
                </div>
              </div>
            ))}
          </section>

          <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.6fr_1fr]">
            <div className="rounded-2xl border border-white/[0.07] bg-[#151f32] p-5 sm:p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="font-bold">Match Center</h3>
                  <p className="mt-1 text-xs text-slate-500">Follow the latest fixtures and results</p>
                </div>
                <a href="#" className="text-xs font-semibold text-lime-300 hover:text-lime-200">View all →</a>
              </div>
              <div className="mb-4 flex gap-2">
                <button className="rounded-lg bg-lime-400 px-4 py-2 text-xs font-bold text-slate-950">All matches</button>
                <button className="rounded-lg bg-white/[0.04] px-4 py-2 text-xs text-slate-400">Live</button>
                <button className="rounded-lg bg-white/[0.04] px-4 py-2 text-xs text-slate-400">Upcoming</button>
              </div>
              <div className="space-y-3">
                {matches.map((match) => (
                  <div key={match.home} className="rounded-xl border border-white/[0.06] bg-[#0e1728] p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <p className="text-[10px] font-bold tracking-[0.15em] text-slate-500">{match.league}</p>
                      <span className={`rounded-md px-2 py-1 text-[9px] font-bold tracking-wider ${
                        match.status === 'LIVE' ? 'bg-red-400/10 text-red-300' :
                        match.status === 'UPCOMING' ? 'bg-sky-400/10 text-sky-300' :
                        'bg-white/[0.06] text-slate-400'
                      }`}>{match.status === 'LIVE' ? `● ${match.time}` : match.status === 'FINISHED' ? match.time : match.time}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 flex-1 items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-xs font-bold">{match.home.slice(0, 1)}</div>
                        <span className="truncate text-sm font-semibold">{match.home}</span>
                      </div>
                      <div className="rounded-lg bg-white/[0.05] px-3 py-2 text-sm font-bold tabular-nums">
                        {match.status === 'UPCOMING' ? 'VS' : `${match.homeScore} - ${match.awayScore}`}
                      </div>
                      <div className="flex min-w-0 flex-1 items-center justify-end gap-3">
                        <span className="truncate text-right text-sm font-semibold">{match.away}</span>
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-xs font-bold">{match.away.slice(0, 1)}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.07] bg-[#151f32] p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold">Performance Overview</h3>
                  <p className="mt-1 text-xs text-slate-500">Match activity this month</p>
                </div>
                <button className="rounded-lg bg-white/[0.05] px-3 py-2 text-xs text-slate-400">30 days⌄</button>
              </div>
              <div className="mt-8 flex items-end gap-2">
                {performance.map((height, index) => (
                  <div key={index} className="group flex flex-1 flex-col items-center gap-2">
                    <div className="flex h-40 w-full items-end overflow-hidden rounded-t-md bg-white/[0.03]">
                      <div
                        className="w-full rounded-t-md bg-gradient-to-t from-lime-500/50 to-lime-300 transition-all group-hover:from-lime-400 group-hover:to-lime-200"
                        style={{ height: `${height}%` }}
                      />
                    </div>
                    <span className="text-[9px] text-slate-600">{index + 1}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-5">
                <div>
                  <p className="text-xs text-slate-500">Total matches</p>
                  <p className="mt-1 text-xl font-bold">186</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Avg. goals / match</p>
                  <p className="mt-1 text-xl font-bold">2.84</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Trend</p>
                  <p className="mt-1 text-xl font-bold text-lime-300">↗ 12%</p>
                </div>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.4fr_1fr]">
            <div className="rounded-2xl border border-white/[0.07] bg-[#151f32] p-5 sm:p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="font-bold">League Standings</h3>
                  <p className="mt-1 text-xs text-slate-500">Premier League · 2026/27</p>
                </div>
                <a href="#" className="text-xs font-semibold text-lime-300">Full table →</a>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[430px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-white/[0.07] text-[10px] uppercase tracking-wider text-slate-500">
                      <th className="pb-3 font-medium">#</th>
                      <th className="pb-3 font-medium">Club</th>
                      <th className="pb-3 text-center font-medium">MP</th>
                      <th className="pb-3 text-center font-medium">GD</th>
                      <th className="pb-3 text-right font-medium">Pts</th>
                    </tr>
                  </thead>
                  <tbody>
                    {standings.map((team) => (
                      <tr key={team.team} className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02]">
                        <td className="py-4 text-slate-500">{team.pos.toString().padStart(2, '0')}</td>
                        <td className="py-4 font-semibold">{team.team}</td>
                        <td className="py-4 text-center text-slate-400">{team.played}</td>
                        <td className="py-4 text-center text-slate-400">{team.gd}</td>
                        <td className="py-4 text-right font-bold text-lime-300">{team.points}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.07] bg-[#151f32] p-5 sm:p-6">
              <div className="mb-6">
                <h3 className="font-bold">Top Competitions</h3>
                <p className="mt-1 text-xs text-slate-500">Popular leagues this season</p>
              </div>
              <div className="space-y-4">
                {[
                  ['🏴', 'Premier League', 'England', '20 teams'],
                  ['🇪🇸', 'La Liga', 'Spain', '20 teams'],
                  ['🇮🇹', 'Serie A', 'Italy', '20 teams'],
                  ['🇩🇪', 'Bundesliga', 'Germany', '18 teams'],
                ].map(([flag, league, country, teams]) => (
                  <div key={league} className="flex items-center gap-3 rounded-xl bg-[#0e1728] p-3">
                    <span className="text-2xl">{flag}</span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold">{league}</p>
                      <p className="mt-1 text-[10px] text-slate-500">{country}</p>
                    </div>
                    <span className="text-[10px] text-slate-500">{teams}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <footer className="border-t border-white/[0.06] py-6 text-center text-[10px] text-slate-600">
            FOOTIQ ANALYTICS · FOOTBALL DATA PLATFORM · 2026
          </footer>
        </div>
      </main>
    </div>
  )
}

export default App