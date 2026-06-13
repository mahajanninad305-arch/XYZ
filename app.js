// FIFA World Cup 2026 Match Center React Application
const { useState, useEffect, useMemo } = React;

// --- MULTI-LANGUAGE TRANSLATIONS ---
const TRANSLATIONS = {
  en: {
    title: "World Cup Match Center",
    dashboard: "Dashboard",
    calendar: "Match Calendar",
    predictions: "Predictions",
    stadiums: "Stadiums",
    teams: "Teams",
    live: "LIVE",
    upcoming: "Upcoming",
    finished: "Finished",
    timezone: "Timezone",
    language: "Language",
    searchPlaceholder: "Search teams, groups, stadiums...",
    possession: "Possession",
    shots: "Shots",
    shotsOnTarget: "Shots on Target",
    corners: "Corners",
    fouls: "Fouls",
    yellowCards: "Yellow Cards",
    redCards: "Red Cards",
    passAccuracy: "Pass Accuracy",
    lineups: "Lineups",
    timeline: "Match Timeline",
    matchStats: "Match Statistics",
    manOfTheMatch: "Man of the Match",
    watchLive: "Watch Live",
    broadcasters: "Official Broadcasters",
    capacity: "Capacity",
    weather: "Weather",
    addToCalendar: "Add to Google Calendar",
    remindMe: "Remind Me",
    share: "Share Match",
    groupStandings: "Group Standings",
    topScorers: "Top Scorers",
    topAssists: "Top Assists",
    cleanSheets: "Clean Sheets",
    tournamentOverview: "Tournament Overview",
    totalMatches: "Total Matches",
    goalsScored: "Goals Scored",
    qualificationScenario: "Qualification Scenarios",
    predictionGame: "Predictions Game",
    predictScore: "Predict Score",
    savePrediction: "Save Prediction",
    yourPrediction: "Your Prediction",
    favorites: "Favorites",
    followTeam: "Follow",
    following: "Following",
    manager: "Manager",
    squad: "Squad",
    ranking: "FIFA Ranking",
    group: "Group",
    points: "Pts",
    goalDiff: "GD",
    wins: "W",
    draws: "D",
    losses: "L",
    played: "P",
    newsHeading: "Latest Tournament News"
  },
  es: {
    title: "Centro de Partidos de la Copa Mundial",
    dashboard: "Panel",
    calendar: "Calendario de Partidos",
    predictions: "Predicciones",
    stadiums: "Estadios",
    teams: "Equipos",
    live: "EN VIVO",
    upcoming: "Próximos",
    finished: "Finalizados",
    timezone: "Zona Horaria",
    language: "Idioma",
    searchPlaceholder: "Buscar equipos, grupos, estadios...",
    possession: "Posesión",
    shots: "Tiros",
    shotsOnTarget: "Tiros al Arco",
    corners: "Tiros de Esquina",
    fouls: "Faltas",
    yellowCards: "Tarjetas Amarillas",
    redCards: "Tarjetas Rojas",
    passAccuracy: "Precisión de Pases",
    lineups: "Alineaciones",
    timeline: "Línea de Tiempo",
    matchStats: "Estadísticas del Partido",
    manOfTheMatch: "Jugador del Partido",
    watchLive: "Ver en Vivo",
    broadcasters: "Transmisores Oficiales",
    capacity: "Capacidad",
    weather: "Clima",
    addToCalendar: "Añadir a Google Calendar",
    remindMe: "Recordarme",
    share: "Compartir Partido",
    groupStandings: "Posiciones del Grupo",
    topScorers: "Goleadores",
    topAssists: "Asistencias",
    cleanSheets: "Vallas Invictas",
    tournamentOverview: "Resumen del Torneo",
    totalMatches: "Partidos Totales",
    goalsScored: "Goles Marcados",
    qualificationScenario: "Escenarios de Clasificación",
    predictionGame: "Juego de Predicciones",
    predictScore: "Predecir Marcador",
    savePrediction: "Guardar Predicción",
    yourPrediction: "Tu Predicción",
    favorites: "Favoritos",
    followTeam: "Seguir",
    following: "Siguiendo",
    manager: "Entrenador",
    squad: "Plantilla",
    ranking: "Ranking FIFA",
    group: "Grupo",
    points: "Pts",
    goalDiff: "DG",
    wins: "G",
    draws: "E",
    losses: "P",
    played: "PJ",
    newsHeading: "Últimas Noticias del Torneo"
  },
  fr: {
    title: "Centre de Match de la Coupe du Monde",
    dashboard: "Tableau de Bord",
    calendar: "Calendrier des Matchs",
    predictions: "Pronostics",
    stadiums: "Stades",
    teams: "Équipes",
    live: "EN DIRECT",
    upcoming: "À Venir",
    finished: "Terminés",
    timezone: "Fuseau Horaire",
    language: "Langue",
    searchPlaceholder: "Rechercher des équipes, groupes, stades...",
    possession: "Possession",
    shots: "Tirs",
    shotsOnTarget: "Tirs Cadrés",
    corners: "Corners",
    fouls: "Fautes",
    yellowCards: "Cartons Jaunes",
    redCards: "Cartons Rouges",
    passAccuracy: "Précision des Passes",
    lineups: "Compositions",
    timeline: "Chronologie du Match",
    matchStats: "Statistiques du Match",
    manOfTheMatch: "Homme du Match",
    watchLive: "Regarder en Direct",
    broadcasters: "Diffuseurs Officiels",
    capacity: "Capacité",
    weather: "Météo",
    addToCalendar: "Ajouter au Calendrier Google",
    remindMe: "Me Rappeler",
    share: "Partager le Match",
    groupStandings: "Classement des Groupes",
    topScorers: "Meilleurs Buteurs",
    topAssists: "Meilleures Passes",
    cleanSheets: "Matchs sans But Encaissé",
    tournamentOverview: "Vue d'ensemble du Tournoi",
    totalMatches: "Nombre Total de Matchs",
    goalsScored: "Buts Marqués",
    qualificationScenario: "Scénarios de Qualification",
    predictionGame: "Jeu de Pronostics",
    predictScore: "Prédire le Score",
    savePrediction: "Sauvegarder",
    yourPrediction: "Votre Pronostic",
    favorites: "Favoris",
    followTeam: "Suivre",
    following: "Suivi",
    manager: "Sélectionneur",
    squad: "Effectif",
    ranking: "Classement FIFA",
    group: "Groupe",
    points: "Pts",
    goalDiff: "Diff",
    wins: "G",
    draws: "N",
    losses: "P",
    played: "M",
    newsHeading: "Dernières Nouvelles du Tornoi"
  }
};

// --- ICON COMPONENT ---
const Icon = ({ name, className = "w-5 h-5", strokeWidth = 2 }) => {
  const icons = {
    search: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className} strokeWidth={strokeWidth}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    filter: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className} strokeWidth={strokeWidth}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
      </svg>
    ),
    calendar: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className} strokeWidth={strokeWidth}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    clock: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className} strokeWidth={strokeWidth}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    mapPin: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className} strokeWidth={strokeWidth}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    tv: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className} strokeWidth={strokeWidth}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 4v16M17 4v16M3 8h18M3 16h18" />
      </svg>
    ),
    trophy: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className} strokeWidth={strokeWidth}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5a2 2 0 10-2 2h2zm0 0H4m8 0h8M4 8v3a8 8 0 008 8m8-11v3a8 8 0 01-8 8" />
      </svg>
    ),
    bell: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className} strokeWidth={strokeWidth}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    ),
    share: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className} strokeWidth={strokeWidth}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 10.742l4.628-2.314m0 7.118l-4.628-2.314m9.623-4.148a3 3 0 11-6 0 3 3 0 016 0zm-11.204 4.886a3 3 0 11-6 0 3 3 0 016 0zm11.204 4.886a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    sun: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className} strokeWidth={strokeWidth}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 7a5 5 0 100 10 5 5 0 000-10z" />
      </svg>
    ),
    moon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className} strokeWidth={strokeWidth}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
      </svg>
    ),
    globe: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className} strokeWidth={strokeWidth}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
    star: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className} strokeWidth={strokeWidth}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.907c.969 0 1.371 1.24.588 1.81l-3.97 2.883a1 1 0 00-.364 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.971-2.883a1 1 0 00-1.18 0l-3.97 2.883c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.364-1.118L2.98 10.1c-.783-.57-.38-1.81.588-1.81h4.907a1 1 0 00.95-.69l1.519-4.674z" />
      </svg>
    ),
    arrowRight: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className} strokeWidth={strokeWidth}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
      </svg>
    ),
    users: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className} strokeWidth={strokeWidth}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    chartBar: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className} strokeWidth={strokeWidth}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
      </svg>
    ),
    exclamation: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className} strokeWidth={strokeWidth}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    )
  };
  return icons[name] || null;
};

// --- GLOBAL TIMEZONE LIST ---
const TIMEZONES = [
  { value: "UTC", label: "UTC/GMT" },
  { value: "America/New_York", label: "Eastern Time (EST/EDT)" },
  { value: "America/Chicago", label: "Central Time (CST/CDT)" },
  { value: "America/Los_Angeles", label: "Pacific Time (PST/PDT)" },
  { value: "America/Mexico_City", label: "Mexico City Time" },
  { value: "America/Vancouver", label: "Vancouver Time" },
  { value: "Europe/London", label: "London (BST)" },
  { value: "Europe/Paris", label: "Paris/Madrid (CEST)" },
  { value: "Asia/Tokyo", label: "Tokyo (JST)" },
  { value: "Asia/Kolkata", label: "India (IST)" }
];

// --- TIMEZONE CONVERTER HELPER ---
const formatMatchTime = (utcTimeString, zone) => {
  try {
    const date = new Date(utcTimeString);
    const optionsTime = { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: zone };
    const optionsDate = { month: 'short', day: 'numeric', timeZone: zone };
    const timeStr = new Intl.DateTimeFormat('en-US', optionsTime).format(date);
    const dateStr = new Intl.DateTimeFormat('en-US', optionsDate).format(date);
    return { time: timeStr, date: dateStr };
  } catch (e) {
    return { time: "TBD", date: "TBD" };
  }
};

// Get Original Stadium Local Time
const getStadiumLocalTime = (utcTimeString, stadiumId) => {
  const stadium = STADIUMS[stadiumId];
  if (!stadium) return "TBD";
  const formatted = formatMatchTime(utcTimeString, stadium.timezone);
  return `${formatted.time} (Local)`;
};


// --- SUB-COMPONENT: DASHBOARD ---
function DashboardView({ matches, setSelectedMatchId, setSelectedTeamCode, tournamentStats, favorites, t }) {
  const liveMatches = matches.filter(m => m.status === "Live");
  
  return (
    <div className="flex flex-col gap-8 animate-fadeIn">
      {/* Live Matches Section */}
      {liveMatches.length > 0 && (
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#00ff87] mb-4 flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            {t.live} MATCHES IN PROGRESS
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {liveMatches.map(match => {
              const home = TEAMS[match.homeTeam];
              const away = TEAMS[match.awayTeam];
              const stadium = STADIUMS[match.stadiumId];
              return (
                <div
                  key={match.id}
                  id={`live-match-${match.id}`}
                  onClick={() => setSelectedMatchId(match.id)}
                  className="glass-card p-5 rounded-xl border border-red-500/20 hover:border-red-500/40 cursor-pointer flex flex-col gap-4 relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 bg-red-600 text-white font-digital font-bold px-3 py-1 text-[10px] uppercase rounded-bl tracking-widest flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 bg-white rounded-full animate-ping"></span>
                    {t.live} • {match.details.time}
                  </div>

                  <div className="flex justify-between items-center mt-2">
                    <div className="flex flex-col gap-3 flex-1">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{home?.flag}</span>
                        <span className="font-bold text-slate-100 group-hover:text-[#d4af37] transition">{home?.name}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{away?.flag}</span>
                        <span className="font-bold text-slate-100 group-hover:text-[#d4af37] transition">{away?.name}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-center justify-center bg-slate-900/60 border border-slate-800 rounded-lg px-4 py-2 font-digital text-2xl font-bold min-w-[70px]">
                      <div className="text-white">{match.details.homeScore}</div>
                      <div className="h-[1px] w-full bg-slate-800 my-1"></div>
                      <div className="text-white">{match.details.awayScore}</div>
                    </div>
                  </div>

                  {/* Recent Event details */}
                  <div className="border-t border-slate-800/60 pt-3 flex justify-between items-center text-xs text-slate-400">
                    <span className="flex items-center gap-1 font-medium">
                      <Icon name="mapPin" className="w-3.5 h-3.5 text-slate-500" />
                      {stadium?.city}
                    </span>
                    <span className="text-[#00ff87] font-semibold">
                      {match.details.timeline && match.details.timeline[0]
                        ? `⚡ ${match.details.timeline[0].player} (${match.details.timeline[0].time})`
                        : "Match underway..."}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tournament Stats Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: t.totalMatches, val: tournamentStats.totalMatches, icon: "trophy" },
          { label: "Matches Played", val: tournamentStats.playedMatches, icon: "calendar" },
          { label: t.goalsScored, val: tournamentStats.goalsScored, icon: "trophy" },
          { label: "Goals/Game", val: tournamentStats.averageGoals, icon: "chartBar" }
        ].map((stat, i) => (
          <div key={i} className="glass-panel p-5 rounded-xl flex items-center justify-between relative overflow-hidden group">
            <div className="flex flex-col">
              <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold">{stat.label}</span>
              <span className="text-3xl font-digital font-bold text-white mt-1 group-hover:text-[#d4af37] transition">{stat.val}</span>
            </div>
            <div className="p-3 bg-slate-800/40 rounded-lg">
              <Icon name={stat.icon} className="w-6 h-6 text-[#d4af37]" />
            </div>
          </div>
        ))}
      </div>

      {/* Main Sections: Standings + Leaderboards */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Group Standings Column */}
        <div className="xl:col-span-2 flex flex-col gap-6">
          <div className="glass-panel p-6 rounded-xl flex flex-col gap-4">
            <h3 className="font-bold text-lg text-slate-100 flex items-center justify-between">
              <span>{t.groupStandings}</span>
              <span className="text-xs text-slate-400 font-normal">Updated Live</span>
            </h3>
            
            {/* Map groups */}
            {["A", "B", "C"].map(grp => {
              const groupTeams = Object.values(TEAMS).filter(team => team.group === grp);
              const sortedTeams = [...groupTeams].sort((a, b) => {
                if (b.stats.pts !== a.stats.pts) return b.stats.pts - a.stats.pts;
                if (b.stats.gd !== a.stats.gd) return b.stats.gd - a.stats.gd;
                return b.stats.gf - a.stats.gf;
              });

              return (
                <div key={grp} className="border-b border-slate-800/80 last:border-0 pb-4 last:pb-0">
                  <div className="text-sm font-bold text-[#d4af37] mb-2">GROUP {grp}</div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead>
                        <tr className="text-slate-400 font-bold border-b border-slate-800">
                          <th className="py-2">Team</th>
                          <th className="py-2 text-center">{t.played}</th>
                          <th className="py-2 text-center">{t.wins}</th>
                          <th className="py-2 text-center">{t.draws}</th>
                          <th className="py-2 text-center">{t.losses}</th>
                          <th className="py-2 text-center">GF</th>
                          <th className="py-2 text-center">GA</th>
                          <th className="py-2 text-center">{t.goalDiff}</th>
                          <th className="py-2 text-center text-white">{t.points}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sortedTeams.map((team, idx) => (
                          <tr
                            key={team.code}
                            onClick={() => setSelectedTeamCode(team.code)}
                            className="border-b border-slate-800/40 last:border-0 hover:bg-slate-800/30 cursor-pointer"
                          >
                            <td className="py-2.5 font-semibold flex items-center gap-2">
                              <span className="w-4 text-slate-500 font-mono">{idx + 1}</span>
                              <span className="text-lg">{team.flag}</span>
                              <span className="hover:underline text-slate-200">{team.name}</span>
                              {favorites.includes(team.code) && <span className="text-[10px] text-[#d4af37]">★</span>}
                            </td>
                            <td className="py-2.5 text-center font-mono">{team.stats.played}</td>
                            <td className="py-2.5 text-center font-mono">{team.stats.won}</td>
                            <td className="py-2.5 text-center font-mono">{team.stats.drawn}</td>
                            <td className="py-2.5 text-center font-mono">{team.stats.lost}</td>
                            <td className="py-2.5 text-center font-mono">{team.stats.gf}</td>
                            <td className="py-2.5 text-center font-mono">{team.stats.ga}</td>
                            <td className={`py-2.5 text-center font-mono ${team.stats.gd > 0 ? "text-green-400" : team.stats.gd < 0 ? "text-red-400" : "text-slate-400"}`}>
                              {team.stats.gd > 0 ? `+${team.stats.gd}` : team.stats.gd}
                            </td>
                            <td className="py-2.5 text-center font-bold font-digital text-white text-sm bg-slate-900/40 rounded px-1.5">{team.stats.pts}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tournament Leaderboards Column */}
        <div className="flex flex-col gap-6">
          {/* News widget */}
          <div className="glass-panel p-6 rounded-xl">
            <h3 className="font-bold text-sm uppercase tracking-wider text-slate-400 mb-4">{t.newsHeading}</h3>
            <div className="flex flex-col gap-4">
              {NEWS.slice(0, 3).map(article => (
                <div key={article.id} className="flex gap-3 group cursor-pointer pb-3 border-b border-slate-800 last:border-0 last:pb-0">
                  <img src={article.image} alt={article.title} className="w-16 h-16 rounded object-cover shrink-0" />
                  <div className="flex flex-col justify-center">
                    <h4 className="text-xs font-bold text-slate-200 group-hover:text-[#d4af37] transition line-clamp-2 leading-snug">
                      {article.title}
                    </h4>
                    <span className="text-[10px] text-slate-500 mt-1 font-semibold">{article.date} • {article.readTime}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Scorers */}
          <div className="glass-panel p-6 rounded-xl flex flex-col gap-4">
            <h3 className="font-bold text-md text-slate-100 flex items-center justify-between border-b border-slate-800 pb-3">
              <span>{t.topScorers}</span>
              <Icon name="trophy" className="w-5 h-5 text-[#d4af37]" />
            </h3>
            <div className="flex flex-col gap-3">
              {INITIAL_LEADERBOARD.scorers.slice(0, 5).map((scorer, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-4 font-mono font-bold text-slate-500">{i + 1}</span>
                    <span className="text-md">{scorer.flag}</span>
                    <div>
                      <div className="font-bold text-slate-200">{scorer.name}</div>
                      <div className="text-[10px] text-slate-500 font-semibold">{scorer.team} • {scorer.matches} Matches</div>
                    </div>
                  </div>
                  <span className="font-digital font-bold text-[#d4af37] text-md">{scorer.goals} Goals</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- SUB-COMPONENT: CALENDAR ---
function CalendarView({
  timezone,
  favorites,
  reminders,
  toggleReminder,
  shareMatch,
  setSelectedMatchId,
  setSelectedStadiumId,
  searchQuery,
  setSearchQuery,
  filterStage,
  setFilterStage,
  filterStadium,
  setFilterStadium,
  filterTeam,
  setFilterTeam,
  filterStatus,
  setFilterStatus,
  filteredMatches,
  getGoogleCalendarUrl,
  t
}) {
  return (
    <div className="flex flex-col gap-6 animate-fadeIn">
      {/* Header filters */}
      <div className="glass-panel p-5 rounded-xl flex flex-col gap-4">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
          
          {/* Stage selector tabs */}
          <div className="flex gap-1 bg-slate-900/80 p-1 rounded-lg border border-slate-800 w-full md:w-auto overflow-x-auto">
            {[
              { id: "all", label: "All Fixtures" },
              { id: "daily", label: "Daily Schedule" },
              { id: "group", label: "Group Stage" },
              { id: "knockout", label: "Knockout Stage" }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setFilterStage(tab.id)}
                className={`text-xs font-semibold px-4 py-2 rounded-md transition shrink-0 ${
                  filterStage === tab.id
                    ? "bg-[#d4af37] text-black"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search query */}
          <div className="relative w-full md:w-64">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
              <Icon name="search" className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-xs text-white outline-none focus:border-[#d4af37] transition"
            />
          </div>
        </div>

        {/* Extra Dropdown filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-slate-800/60 pt-4">
          
          {/* Stadium Filter */}
          <select
            value={filterStadium}
            onChange={(e) => setFilterStadium(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs outline-none text-slate-300 focus:border-[#d4af37]"
          >
            <option value="all">All Stadiums</option>
            {Object.entries(STADIUMS).map(([id, s]) => (
              <option key={id} value={id}>{s.name} ({s.city})</option>
            ))}
          </select>

          {/* Team Filter */}
          <select
            value={filterTeam}
            onChange={(e) => setFilterTeam(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs outline-none text-slate-300 focus:border-[#d4af37]"
          >
            <option value="all">All Teams</option>
            {Object.entries(TEAMS).map(([code, t]) => (
              <option key={code} value={code}>{t.flag} {t.name}</option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs outline-none text-slate-300 focus:border-[#d4af37]"
          >
            <option value="all">All Match Statuses</option>
            <option value="live">Live Matches</option>
            <option value="upcoming">Upcoming</option>
            <option value="finished">Finished</option>
          </select>
        </div>
      </div>

      {/* Match Listings Grid */}
      <div className="flex flex-col gap-4">
        {filteredMatches.length > 0 ? (
          filteredMatches.map(match => {
            const home = TEAMS[match.homeTeam];
            const away = TEAMS[match.awayTeam];
            const stadium = STADIUMS[match.stadiumId];
            const timeDetails = formatMatchTime(match.kickoffTime, timezone);
            const isReminded = reminders.includes(match.id);

            return (
              <div
                key={match.id}
                className={`glass-panel p-4 rounded-xl border flex flex-col md:flex-row items-center gap-4 transition hover:border-slate-700 ${
                  match.status === "Live" ? "border-red-500/20" : "border-slate-800/80"
                }`}
              >
                {/* Left: Time & Stadium details */}
                <div className="flex flex-row md:flex-col items-center md:items-start justify-between md:justify-center w-full md:w-48 shrink-0 pb-3 md:pb-0 border-b md:border-b-0 md:border-r border-slate-800 text-xs text-slate-400 gap-1">
                  <div>
                    <div className="font-digital font-bold text-white text-md tracking-wider flex items-center gap-2">
                      <Icon name="clock" className="w-3.5 h-3.5 text-slate-400" />
                      {timeDetails.time}
                    </div>
                    <div className="text-[10px] text-slate-500 font-semibold">{timeDetails.date}</div>
                  </div>
                  <div className="text-right md:text-left mt-0.5">
                    <button
                      onClick={() => setSelectedStadiumId(match.stadiumId)}
                      className="hover:underline text-[10px] font-bold text-slate-400 hover:text-[#d4af37] flex items-center gap-1.5 justify-end md:justify-start mt-1"
                    >
                      <Icon name="mapPin" className="w-3 h-3" />
                      {stadium?.city}
                    </button>
                    <div className="text-[10px] text-slate-500">{getStadiumLocalTime(match.kickoffTime, match.stadiumId)}</div>
                  </div>
                </div>

                {/* Center: Match Teams & Scores */}
                <div
                  onClick={() => setSelectedMatchId(match.id)}
                  className="flex-1 flex items-center justify-between w-full px-2 md:px-6 cursor-pointer group"
                >
                  <div className="flex items-center gap-3 w-[42%] justify-end text-right">
                    <span className="font-bold text-slate-100 group-hover:text-[#d4af37] transition text-sm md:text-base hidden sm:inline">{home?.name || match.homeTeam}</span>
                    <span className="font-bold text-slate-100 group-hover:text-[#d4af37] transition text-sm sm:hidden">{match.homeTeam}</span>
                    <span className="text-2xl md:text-3xl shrink-0">{home?.flag || "⚽"}</span>
                  </div>

                  <div className="flex flex-col items-center justify-center min-w-[70px]">
                    {match.status === "Upcoming" ? (
                      <span className="text-xs font-bold bg-slate-900 border border-slate-800 text-slate-400 px-3 py-1 rounded-full uppercase tracking-wider">
                        VS
                      </span>
                    ) : (
                      <div className="flex flex-col items-center">
                        <span className={`font-digital font-bold text-xl md:text-2xl px-3 py-1 rounded bg-slate-900/80 border border-slate-800 ${match.status === "Live" ? "text-red-500" : "text-white"}`}>
                          {match.details.homeScore} - {match.details.awayScore}
                        </span>
                        {match.status === "Live" && (
                          <span className="text-[8px] bg-red-600 text-white font-digital px-1.5 py-0.5 rounded-full uppercase font-bold tracking-widest mt-1 animate-pulse">
                            {match.details.time}
                          </span>
                        )}
                      </div>
                    )}
                    <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest mt-1 text-center line-clamp-1">{match.round}</span>
                  </div>

                  <div className="flex items-center gap-3 w-[42%] justify-start text-left">
                    <span className="text-2xl md:text-3xl shrink-0">{away?.flag || "⚽"}</span>
                    <span className="font-bold text-slate-100 group-hover:text-[#d4af37] transition text-sm md:text-base hidden sm:inline">{away?.name || match.awayTeam}</span>
                    <span className="font-bold text-slate-100 group-hover:text-[#d4af37] transition text-sm sm:hidden">{match.awayTeam}</span>
                  </div>
                </div>

                {/* Right: Broadcast & Reminders */}
                <div className="flex flex-row md:flex-col gap-2 shrink-0 w-full md:w-auto pt-3 md:pt-0 border-t md:border-t-0 border-slate-800 justify-end">
                  <button
                    onClick={() => shareMatch(match.id)}
                    title="Copy Shareable Link"
                    className="p-2 bg-slate-800/40 hover:bg-slate-700/60 rounded-lg text-slate-400 hover:text-white border border-slate-800/60"
                  >
                    <Icon name="share" className="w-3.5 h-3.5" />
                  </button>

                  {match.status === "Upcoming" && (
                    <button
                      onClick={() => toggleReminder(match.id)}
                      title={isReminded ? "Remove Reminder" : "Set Reminder"}
                      className={`p-2 rounded-lg border transition ${
                        isReminded 
                          ? "bg-amber-500/10 border-amber-500 text-amber-500" 
                          : "bg-slate-800/40 border-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-700/60"
                      }`}
                    >
                      <Icon name="bell" className="w-3.5 h-3.5" />
                    </button>
                  )}

                  {match.status === "Upcoming" && (
                    <a
                      href={getGoogleCalendarUrl(match)}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Add to Google Calendar"
                      className="p-2 bg-slate-800/40 hover:bg-slate-700/60 rounded-lg text-slate-400 hover:text-white border border-slate-800/60 flex items-center justify-center"
                    >
                      <Icon name="calendar" className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <button
                    onClick={() => setSelectedMatchId(match.id)}
                    className="px-3 py-1.5 bg-[#d4af37] hover:bg-[#b58d16] text-black font-semibold rounded-lg text-xs flex items-center gap-1.5 ml-auto md:ml-0"
                  >
                    <Icon name="tv" className="w-3 h-3 text-black" />
                    {match.status === "Finished" ? "Details" : "Watch"}
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="glass-panel p-10 rounded-xl text-center text-slate-500 italic">
            No matches match the search filters. Try resetting.
          </div>
        )}
      </div>
    </div>
  );
}

// --- SUB-COMPONENT: MATCH CENTER ---
function MatchCenterView({ matchId, matches, timezone, favorites, setSelectedMatchId, setSelectedTeamCode, setSelectedStadiumId, t }) {
  const match = matches.find(m => m.id === matchId);
  const [activeSubTab, setActiveSubTab] = useState("stats");

  if (!match) return <p className="text-white italic">Match details not found.</p>;

  const home = TEAMS[match.homeTeam];
  const away = TEAMS[match.awayTeam];
  const stadium = STADIUMS[match.stadiumId];
  const timeDetails = formatMatchTime(match.kickoffTime, timezone);
  const streamingProviders = BROADCASTERS[home?.country === "Canada" || away?.country === "Canada" ? "CAN" : (home?.country === "Mexico" || away?.country === "Mexico" ? "MEX" : "USA")];

  return (
    <div className="flex flex-col gap-6 animate-fadeIn">
      {/* Back button */}
      <button
        onClick={() => setSelectedMatchId(null)}
        className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition w-fit"
      >
        ← Back to Fixtures
      </button>

      {/* Score Hero Panel */}
      <div className="glass-panel p-6 sm:p-8 rounded-2xl relative overflow-hidden flex flex-col gap-6 border-b-2 border-b-[#d4af37]/40 shadow-2xl">
        <div className="flex justify-between items-center text-xs border-b border-slate-800 pb-4">
          <span className="text-[#d4af37] uppercase tracking-widest font-bold font-digital">
            {match.round}
          </span>
          {match.status === "Live" ? (
            <span className="bg-red-600 text-white font-digital font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 animate-pulse text-[10px]">
              {t.live} • {match.details.time}
            </span>
          ) : match.status === "Finished" ? (
            <span className="bg-slate-800 text-slate-400 font-digital font-bold px-3 py-1 rounded-full uppercase tracking-wider text-[10px]">
              {t.finished}
            </span>
          ) : (
            <span className="bg-slate-900 border border-slate-800 text-slate-400 font-digital font-bold px-3 py-1 rounded-full uppercase tracking-wider text-[10px]">
              Upcoming
            </span>
          )}
        </div>

        <div className="flex items-center justify-between px-2 sm:px-12">
          {/* Home team */}
          <button
            onClick={() => setSelectedTeamCode(match.homeTeam)}
            className="flex flex-col items-center gap-2 group w-[35%]"
          >
            <span className="text-5xl sm:text-6xl shrink-0 group-hover:scale-105 transition duration-200">{home?.flag || "⚽"}</span>
            <span className="font-bold text-slate-100 group-hover:text-[#d4af37] transition text-sm sm:text-lg text-center leading-tight">
              {home?.name || match.homeTeam}
            </span>
            {favorites.includes(match.homeTeam) && <span className="text-[10px] text-[#d4af37] font-semibold">★ Favorites</span>}
          </button>

          {/* score */}
          <div className="flex flex-col items-center justify-center w-[30%]">
            {match.status === "Upcoming" ? (
              <div className="flex flex-col items-center gap-1">
                <span className="font-digital font-bold text-3xl sm:text-4xl text-slate-500">00 : 00</span>
                <span className="text-[10px] text-slate-500 font-semibold">{timeDetails.time}</span>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-1">
                <span className="font-digital font-bold text-4xl sm:text-6xl text-white tracking-widest">
                  {match.details.homeScore} : {match.details.awayScore}
                </span>
                {match.details.penaltyResult && (
                  <span className="text-xs text-[#00ff87] font-bold text-center mt-2 font-mono">
                    {match.details.penaltyResult}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Away team */}
          <button
            onClick={() => setSelectedTeamCode(match.awayTeam)}
            className="flex flex-col items-center gap-2 group w-[35%]"
          >
            <span className="text-5xl sm:text-6xl shrink-0 group-hover:scale-105 transition duration-200">{away?.flag || "⚽"}</span>
            <span className="font-bold text-slate-100 group-hover:text-[#d4af37] transition text-sm sm:text-lg text-center leading-tight">
              {away?.name || match.awayTeam}
            </span>
            {favorites.includes(match.awayTeam) && <span className="text-[10px] text-[#d4af37] font-semibold">★ Favorites</span>}
          </button>
        </div>

        {/* Goalscorers */}
        {match.details && match.details.scorers && match.details.scorers.length > 0 && (
          <div className="grid grid-cols-2 gap-8 border-t border-slate-800/80 pt-4 text-xs font-semibold text-slate-400">
            <div className="text-right flex flex-col gap-1 pr-4 border-r border-slate-800/60">
              {match.details.scorers.filter(s => s.team === match.homeTeam).map((s, idx) => (
                <div key={idx}>
                  ⚽ {s.player} ({s.time}) {s.assist && <span className="text-[10px] text-slate-500">asst: {s.assist}</span>}
                </div>
              ))}
            </div>
            <div className="text-left flex flex-col gap-1 pl-4">
              {match.details.scorers.filter(s => s.team === match.awayTeam).map((s, idx) => (
                <div key={idx}>
                  ⚽ {s.player} ({s.time}) {s.assist && <span className="text-[10px] text-slate-500">asst: {s.assist}</span>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Two-Column Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Match Details Tabs */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="glass-panel rounded-xl overflow-hidden">
            
            {/* Tabs header */}
            <div className="flex border-b border-slate-800 text-sm font-semibold text-slate-400 bg-slate-900/30">
              {[
                { id: "stats", label: t.matchStats },
                { id: "lineups", label: t.lineups },
                { id: "timeline", label: t.timeline }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveSubTab(tab.id)}
                  className={`flex-1 py-4 text-center border-b-2 hover:text-white transition ${
                    activeSubTab === tab.id ? "border-[#d4af37] text-white bg-slate-900/50" : "border-transparent"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {activeSubTab === "stats" && (
                <div className="flex flex-col gap-6">
                  {match.status === "Upcoming" ? (
                    <div className="text-center text-slate-500 py-10 italic">
                      Match has not started yet. Statistics will update live.
                    </div>
                  ) : (
                    // Comparative Stats Bars
                    <div className="flex flex-col gap-4">
                      {[
                        { label: t.possession, key: "possession", format: val => `${val}%` },
                        { label: "Expected Goals (xG)", key: "xG", format: val => val.toFixed(2) },
                        { label: t.shots, key: "shots" },
                        { label: t.shotsOnTarget, key: "shotsOnTarget" },
                        { label: t.corners, key: "corners" },
                        { label: t.fouls, key: "fouls" },
                        { label: t.yellowCards, key: "yellowCards" },
                        { label: t.redCards, key: "redCards" }
                      ].map(item => {
                        const homeVal = match.details.stats[item.key]?.home ?? 0;
                        const awayVal = match.details.stats[item.key]?.away ?? 0;
                        const total = (homeVal + awayVal) || 1;
                        const homePercent = (homeVal / total) * 100;
                        
                        const displayHome = item.format ? item.format(homeVal) : homeVal;
                        const displayAway = item.format ? item.format(awayVal) : awayVal;

                        return (
                          <div key={item.key} className="flex flex-col gap-1.5">
                            <div className="flex justify-between text-xs font-semibold text-slate-300">
                              <span>{displayHome}</span>
                              <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">{item.label}</span>
                              <span>{displayAway}</span>
                            </div>
                            <div className="h-2 w-full bg-slate-900 rounded-full flex overflow-hidden">
                              <div 
                                className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-l stats-bar-fill"
                                style={{ width: `${homePercent}%` }}
                              ></div>
                              <div 
                                className="bg-gradient-to-r from-red-500 to-rose-600 rounded-r stats-bar-fill"
                                style={{ width: `${100 - homePercent}%` }}
                              ></div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {activeSubTab === "lineups" && (
                <div className="flex flex-col gap-6">
                  {/* Soccer Pitch Visualizer */}
                  <div className="w-full h-[400px] soccer-pitch rounded-xl relative overflow-hidden p-4">
                    
                    {/* Pitch markings */}
                    <div className="pitch-center-line"></div>
                    <div className="pitch-center-circle"></div>
                    <div className="pitch-penalty-area-top"></div>
                    <div className="pitch-penalty-area-bottom"></div>

                    {/* Home positions (4-3-3 simplified visual layout) */}
                    <div className="absolute top-[8%] left-1/2 -translate-x-1/2 flex flex-col items-center text-center">
                      <div className="w-7 h-7 bg-blue-600 text-white rounded-full border-2 border-white flex items-center justify-center font-bold text-xs shadow-md">1</div>
                      <span className="text-[10px] text-white font-bold bg-black/60 px-1 py-0.5 rounded mt-1 shadow truncate max-w-[80px]">Turner</span>
                    </div>

                    <div className="absolute top-[28%] left-0 right-0 flex justify-around px-2">
                      {[
                        { num: 2, name: "Dest" },
                        { num: 4, name: "Richards" },
                        { num: 13, name: "Ream" },
                        { num: 5, name: "Robinson" }
                      ].map(p => (
                        <div key={p.num} className="flex flex-col items-center text-center">
                          <div className="w-7 h-7 bg-blue-600 text-white rounded-full border-2 border-white flex items-center justify-center font-bold text-xs shadow-md">{p.num}</div>
                          <span className="text-[10px] text-white font-bold bg-black/60 px-1 py-0.5 rounded mt-1 shadow truncate max-w-[80px]">{p.name}</span>
                        </div>
                      ))}
                    </div>

                    <div className="absolute top-[48%] left-0 right-0 flex justify-around px-8">
                      {[
                        { num: 4, name: "Adams" },
                        { num: 8, name: "McKennie" },
                        { num: 6, name: "Musah" }
                      ].map(p => (
                        <div key={p.num} className="flex flex-col items-center text-center">
                          <div className="w-7 h-7 bg-blue-600 text-white rounded-full border-2 border-white flex items-center justify-center font-bold text-xs shadow-md">{p.num}</div>
                          <span className="text-[10px] text-white font-bold bg-black/60 px-1 py-0.5 rounded mt-1 shadow truncate max-w-[80px]">{p.name}</span>
                        </div>
                      ))}
                    </div>

                    {/* Away positions (4-3-3 lower pitch layout) */}
                    <div className="absolute bottom-[48%] left-0 right-0 flex justify-around px-8">
                      {[
                        { num: 10, name: "Messi" },
                        { num: 7, name: "De Paul" },
                        { num: 20, name: "Mac Allister" }
                      ].map(p => (
                        <div key={p.num} className="flex flex-col items-center text-center">
                          <div className="w-7 h-7 bg-rose-600 text-white rounded-full border-2 border-white flex items-center justify-center font-bold text-xs shadow-md">{p.num}</div>
                          <span className="text-[10px] text-white font-bold bg-black/60 px-1 py-0.5 rounded mt-1 shadow truncate max-w-[80px]">{p.name}</span>
                        </div>
                      ))}
                    </div>

                    <div className="absolute bottom-[28%] left-0 right-0 flex justify-around px-2">
                      {[
                        { num: 26, name: "Molina" },
                        { num: 13, name: "Romero" },
                        { num: 25, name: "L. Martínez" },
                        { num: 3, name: "Tagliafico" }
                      ].map(p => (
                        <div key={p.num} className="flex flex-col items-center text-center">
                          <div className="w-7 h-7 bg-rose-600 text-white rounded-full border-2 border-white flex items-center justify-center font-bold text-xs shadow-md">{p.num}</div>
                          <span className="text-[10px] text-white font-bold bg-black/60 px-1 py-0.5 rounded mt-1 shadow truncate max-w-[80px]">{p.name}</span>
                        </div>
                      ))}
                    </div>

                    <div className="absolute bottom-[8%] left-1/2 -translate-x-1/2 flex flex-col items-center text-center">
                      <div className="w-7 h-7 bg-rose-600 text-white rounded-full border-2 border-white flex items-center justify-center font-bold text-xs shadow-md">23</div>
                      <span className="text-[10px] text-white font-bold bg-black/60 px-1 py-0.5 rounded mt-1 shadow truncate max-w-[80px]">E. Martínez</span>
                    </div>
                  </div>

                  {/* Roster list */}
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <h4 className="font-bold text-slate-400 mb-2">{home?.name} Roster</h4>
                      <div className="flex flex-col gap-1">
                        {home?.squad.slice(0, 8).map(player => (
                          <div key={player.name} className="flex justify-between p-1.5 rounded hover:bg-slate-800/40">
                            <span>{player.name} ({player.position})</span>
                            <span className="text-[#d4af37] font-semibold font-mono">{player.rating}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-400 mb-2">{away?.name} Roster</h4>
                      <div className="flex flex-col gap-1">
                        {away?.squad.slice(0, 8).map(player => (
                          <div key={player.name} className="flex justify-between p-1.5 rounded hover:bg-slate-800/40">
                            <span>{player.name} ({player.position})</span>
                            <span className="text-[#d4af37] font-semibold font-mono">{player.rating}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeSubTab === "timeline" && (
                <div className="flex flex-col gap-6">
                  {match.status === "Upcoming" ? (
                    <div className="text-center text-slate-500 py-10 italic">
                      Match has not started. Events will update live during simulation.
                    </div>
                  ) : (
                    <div className="relative border-l-2 border-slate-800 ml-4 pl-6 flex flex-col gap-6">
                      {(match.details.timeline || []).map((event, idx) => (
                        <div key={idx} className="relative">
                          <div className={`absolute -left-[31px] top-1 w-4 h-4 rounded-full border-2 border-[#0a0b0e] flex items-center justify-center ${
                            event.type === 'goal' ? 'bg-[#00ff87]' : event.type === 'red' ? 'bg-red-500' : 'bg-yellow-400'
                          } shadow`}></div>
                          
                          <div className="flex flex-col">
                            <div className="flex items-center gap-2 text-xs font-bold text-slate-100">
                              <span className="font-digital text-slate-400">{event.time}</span>
                              <span>
                                {event.type === 'goal' ? '⚽ Goal!' : event.type === 'red' ? '🟥 Red Card' : '🟨 Yellow Card'}
                              </span>
                            </div>
                            <p className="text-xs text-slate-400 font-semibold mt-0.5">
                              {event.player} ({TEAMS[event.team]?.name})
                              {event.assist && <span className="text-[10px] text-slate-500 ml-2">Assisted by {event.assist}</span>}
                            </p>
                          </div>
                        </div>
                      ))}
                      <div className="relative">
                        <div className="absolute -left-[27px] top-1 w-2.5 h-2.5 rounded-full bg-slate-700"></div>
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest pl-1">Kickoff</span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Man of the Match Card */}
          {match.status === "Finished" && match.details.manOfTheMatch && (
            <div className="glass-panel p-6 rounded-xl border border-[#d4af37]/30 flex flex-col sm:flex-row gap-6 items-center">
              <img 
                src={match.details.manOfTheMatch.image} 
                alt={match.details.manOfTheMatch.name} 
                className="w-24 h-24 rounded-full border-2 border-[#d4af37] object-cover shrink-0 shadow-lg"
              />
              <div className="flex-1 flex flex-col text-center sm:text-left gap-1">
                <span className="text-[9px] bg-[#d4af37]/10 text-[#d4af37] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded w-fit mx-auto sm:mx-0">
                  {t.manOfTheMatch}
                </span>
                <h3 className="font-bold text-lg text-slate-100 mt-1">
                  {match.details.manOfTheMatch.name}
                </h3>
                <div className="text-xs text-slate-400 font-semibold">
                  {match.details.manOfTheMatch.flag} {TEAMS[match.details.manOfTheMatch.team]?.name} • Rating: <span className="text-[#d4af37] font-bold">{match.details.manOfTheMatch.rating}</span>
                </div>
                <p className="text-xs text-slate-500 italic mt-1 leading-relaxed">
                  "{match.details.manOfTheMatch.reason}"
                </p>
                <div className="text-[10px] text-slate-400 font-mono mt-2 bg-slate-900/60 p-2 rounded border border-slate-800/80">
                  ⚡ {match.details.manOfTheMatch.stats}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Broadcast & Stadium Info */}
        <div className="flex flex-col gap-6">
          {/* Broadcasters */}
          <div className="glass-panel p-6 rounded-xl flex flex-col gap-4">
            <h3 className="font-bold text-sm uppercase tracking-wider text-slate-400 flex items-center gap-2 border-b border-slate-800 pb-3">
              <Icon name="tv" className="w-5 h-5 text-[#d4af37]" />
              {t.broadcasters}
            </h3>
            
            <div className="flex flex-col gap-2">
              {streamingProviders.map((b, i) => (
                <div key={i} className="flex items-center justify-between p-2 rounded hover:bg-slate-900/40 text-xs">
                  <div className="flex items-center gap-2.5">
                    <span className="text-lg bg-slate-800 p-1.5 rounded">{b.logo}</span>
                    <div>
                      <div className="font-bold text-slate-200">{b.name}</div>
                      <div className="text-[10px] text-slate-500">{b.type}</div>
                    </div>
                  </div>
                  
                  <a 
                    href="https://www.fifa.com/plus" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-[#d4af37] font-semibold rounded text-[10px]"
                  >
                    {t.watchLive}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Stadium Details */}
          <div className="glass-panel p-6 rounded-xl flex flex-col gap-4">
            <h3 className="font-bold text-sm uppercase tracking-wider text-slate-400 flex items-center gap-2 border-b border-slate-800 pb-3">
              <Icon name="mapPin" className="w-5 h-5 text-[#d4af37]" />
              Stadium Information
            </h3>

            {stadium && (
              <div className="flex flex-col gap-4 text-xs">
                <img src={stadium.image} alt={stadium.name} className="w-full h-36 rounded-lg object-cover shadow" />
                
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Name</span>
                    <button 
                      onClick={() => setSelectedStadiumId(match.stadiumId)}
                      className="font-bold text-slate-200 hover:underline hover:text-[#d4af37]"
                    >
                      {stadium.name}
                    </button>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">City</span>
                    <span className="font-semibold text-slate-300">{stadium.city}, {stadium.country}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Capacity</span>
                    <span className="font-semibold text-slate-300 font-mono">{stadium.capacity.toLocaleString()}</span>
                  </div>
                  
                  {/* Weather forecast */}
                  <div className="border-t border-slate-800/80 pt-3 mt-1">
                    <span className="text-slate-500 font-bold uppercase tracking-wider text-[9px] block mb-2">Matchday Forecast</span>
                    <div className="bg-slate-900/60 p-2.5 rounded border border-slate-800/80 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-slate-300 text-sm">{stadium.weather.temp}°C</div>
                        <div className="text-[10px] text-slate-400 font-semibold">{stadium.weather.condition}</div>
                      </div>
                      <div className="text-right text-[10px] text-slate-400 font-medium">
                        <div>Wind: {stadium.weather.wind} km/h</div>
                        <div>Humidity: {stadium.weather.humidity}%</div>
                      </div>
                    </div>
                  </div>

                  <a
                    href={stadium.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 w-full py-2 bg-slate-800 hover:bg-slate-700 text-center font-bold rounded-lg text-slate-200 hover:text-white transition flex items-center justify-center gap-1.5"
                  >
                    <Icon name="mapPin" className="w-3.5 h-3.5" />
                    View on Google Maps
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- SUB-COMPONENT: TEAM PAGE ---
function TeamPageView({ teamCode, matches, favorites, toggleFavorite, setSelectedTeamCode, setSelectedMatchId, t }) {
  const team = TEAMS[teamCode];
  if (!team) return <p className="text-white italic">Team not found.</p>;

  const isFav = favorites.includes(teamCode);
  const teamFixtures = matches.filter(m => m.homeTeam === teamCode || m.awayTeam === teamCode);

  return (
    <div className="flex flex-col gap-6 animate-fadeIn">
      <button
        onClick={() => setSelectedTeamCode(null)}
        className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition w-fit"
      >
        ← Back
      </button>

      {/* Team Header */}
      <div className="glass-panel p-6 rounded-2xl flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6 border-l-4 border-l-[#d4af37] relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <span className="text-7xl shrink-0">{team.flag}</span>
          <div>
            <h2 className="font-bold text-2xl text-slate-100">{team.name}</h2>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">
              Coach: <span className="text-slate-300 font-semibold">{team.coach}</span>
            </p>
            <div className="flex gap-4 mt-3 text-xs">
              <span className="bg-slate-900 border border-slate-800 px-3 py-1 rounded">
                Group <span className="font-bold text-[#d4af37]">{team.group}</span>
              </span>
              <span className="bg-slate-900 border border-slate-800 px-3 py-1 rounded">
                {t.ranking}: <span className="font-bold text-white font-mono">#{team.ranking}</span>
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={() => toggleFavorite(teamCode)}
          className={`px-4 py-2 rounded-lg text-xs font-bold border transition ${
            isFav 
              ? "bg-[#d4af37]/10 border-[#d4af37] text-[#d4af37]"
              : "bg-[#d4af37] border-transparent text-black hover:bg-[#b58d16]"
          }`}
        >
          ★ {isFav ? t.following : t.followTeam}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Roster Table */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-xl flex flex-col gap-4">
          <h3 className="font-bold text-sm uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-3">
            {t.squad} Roster ({team.squad.length} Players)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="text-slate-400 font-bold border-b border-slate-800">
                  <th className="py-2 w-10 text-center">#</th>
                  <th className="py-2">Name</th>
                  <th className="py-2 text-center">Pos</th>
                  <th className="py-2 text-center">Age</th>
                  <th className="py-2">Club</th>
                  <th className="py-2 text-center text-white">Rating</th>
                </tr>
              </thead>
              <tbody>
                {team.squad.map(player => (
                  <tr key={player.name} className="border-b border-slate-800/40 last:border-0 hover:bg-slate-800/20">
                    <td className="py-2.5 text-center font-mono text-slate-500 font-bold">{player.number}</td>
                    <td className="py-2.5 font-bold text-slate-200">{player.name}</td>
                    <td className="py-2.5 text-center">
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                        player.position === 'GK' ? 'bg-amber-950 text-amber-400' :
                        player.position === 'DF' ? 'bg-indigo-950 text-indigo-400' :
                        player.position === 'MF' ? 'bg-emerald-950 text-emerald-400' :
                        'bg-rose-950 text-rose-400'
                      }`}>{player.position}</span>
                    </td>
                    <td className="py-2.5 text-center font-mono">{player.age}</td>
                    <td className="py-2.5 text-slate-400">{player.club}</td>
                    <td className="py-2.5 text-center font-digital font-bold text-[#d4af37]">{player.rating}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stats Column */}
        <div className="flex flex-col gap-6">
          <div className="glass-panel p-6 rounded-xl flex flex-col gap-4">
            <h3 className="font-bold text-sm uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-3">
              Fixtures & Results
            </h3>
            <div className="flex flex-col gap-3">
              {teamFixtures.map(f => {
                const opponent = f.homeTeam === teamCode ? f.awayTeam : f.homeTeam;
                const oppDetails = TEAMS[opponent];
                const isHome = f.homeTeam === teamCode;
                return (
                  <div 
                    key={f.id}
                    onClick={() => setSelectedMatchId(f.id)}
                    className="flex items-center justify-between p-2 rounded hover:bg-slate-900/40 cursor-pointer text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{oppDetails?.flag}</span>
                      <div>
                        <div className="font-bold text-slate-200">{isHome ? "vs" : "@"} {oppDetails?.name}</div>
                        <div className="text-[9px] text-slate-500">{f.round}</div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      {f.status === "Finished" ? (
                        <span className={`font-mono font-bold px-2 py-0.5 rounded text-[10px] ${
                          (isHome && f.details.homeScore > f.details.awayScore) || (!isHome && f.details.awayScore > f.details.homeScore)
                            ? "bg-green-950 text-green-400"
                            : f.details.homeScore === f.details.awayScore
                              ? "bg-slate-900 text-slate-400"
                              : "bg-red-950 text-red-400"
                        }`}>
                          {f.details.homeScore} - {f.details.awayScore}
                        </span>
                      ) : f.status === "Live" ? (
                        <span className="font-digital font-bold text-red-500 animate-pulse text-[10px]">
                          {f.details.homeScore}-{f.details.awayScore} (Live)
                        </span>
                      ) : (
                        <span className="text-slate-500 font-mono text-[10px]">Upcoming</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="glass-panel p-6 rounded-xl flex flex-col gap-3 text-xs">
            <h3 className="font-bold text-sm uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-3 mb-1">
              Group Stats Overview
            </h3>
            <div className="flex justify-between">
              <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Matches Played</span>
              <span className="font-bold text-slate-200 font-mono">{team.stats.played}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Wins / Draws / Losses</span>
              <span className="font-bold text-slate-200 font-mono">{team.stats.won} / {team.stats.drawn} / {team.stats.lost}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Goals For / Against</span>
              <span className="font-bold text-slate-200 font-mono">{team.stats.gf} / {team.stats.ga}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Goal Difference</span>
              <span className={`font-bold font-mono ${team.stats.gd > 0 ? "text-green-400" : "text-red-400"}`}>
                {team.stats.gd > 0 ? `+${team.stats.gd}` : team.stats.gd}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- SUB-COMPONENT: STADIUM PAGE ---
function StadiumPageView({ stadiumId, matches, timezone, setSelectedStadiumId, setSelectedMatchId, t }) {
  const stadium = STADIUMS[stadiumId];
  if (!stadium) return <p className="text-white italic">Stadium details not found.</p>;

  const stadiumMatches = matches.filter(m => m.stadiumId === stadiumId);

  return (
    <div className="flex flex-col gap-6 animate-fadeIn">
      <button
        onClick={() => setSelectedStadiumId(null)}
        className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition w-fit"
      >
        ← Back
      </button>

      <div className="glass-panel p-6 rounded-2xl relative overflow-hidden flex flex-col sm:flex-row gap-6 border-b-2 border-b-[#d4af37]/40">
        <img src={stadium.image} alt={stadium.name} className="w-full sm:w-56 h-36 rounded-lg object-cover shadow" />
        <div className="flex-1 flex flex-col justify-center gap-1.5 text-center sm:text-left">
          <span className="text-[9px] bg-[#d4af37]/10 text-[#d4af37] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded w-fit mx-auto sm:mx-0">
            OFFICIAL TOURNAMENT STADIUM
          </span>
          <h2 className="font-bold text-2xl text-slate-100 mt-1">{stadium.name}</h2>
          <div className="text-xs text-slate-400 font-semibold">
            📍 {stadium.city}, {stadium.country}
          </div>
          <div className="flex gap-4 mt-3 text-xs justify-center sm:justify-start">
            <span className="bg-slate-900 border border-slate-800 px-3 py-1.5 rounded">
              Capacity: <span className="font-bold text-white font-mono">{stadium.capacity.toLocaleString()}</span>
            </span>
            <span className="bg-slate-900 border border-slate-800 px-3 py-1.5 rounded">
              Timezone: <span className="font-bold text-white font-mono">{stadium.timezone}</span>
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-6 rounded-xl flex flex-col gap-4">
          <h3 className="font-bold text-sm uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-3">
            Matches Scheduled at {stadium.name}
          </h3>
          <div className="flex flex-col gap-4">
            {stadiumMatches.map(match => {
              const home = TEAMS[match.homeTeam];
              const away = TEAMS[match.awayTeam];
              const time = formatMatchTime(match.kickoffTime, timezone);
              return (
                <div 
                  key={match.id}
                  onClick={() => setSelectedMatchId(match.id)}
                  className="flex items-center justify-between p-3 rounded-lg border border-slate-800/80 hover:bg-slate-800/20 cursor-pointer text-xs"
                >
                  <div>
                    <div className="font-bold text-slate-200">{time.date}</div>
                    <div className="text-[10px] text-slate-500">{time.time}</div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-bold">{home?.flag} {match.homeTeam}</span>
                    <span className="font-digital font-bold px-2 py-0.5 rounded bg-slate-900 text-slate-400">
                      {match.status === "Finished" ? `${match.details.homeScore}-${match.details.awayScore}` : "VS"}
                    </span>
                    <span className="font-bold">{away?.flag} {match.awayTeam}</span>
                  </div>

                  <span className="text-[10px] bg-slate-800/60 text-slate-400 px-2 py-0.5 rounded truncate max-w-[100px]">
                    {match.round}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="glass-panel p-6 rounded-xl flex flex-col gap-3">
            <h3 className="font-bold text-sm uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-3">
              {t.weather} forecast
            </h3>
            
            <div className="flex flex-col gap-3 text-xs mt-2">
              <div className="bg-slate-900/60 p-4 rounded border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-100 text-2xl font-digital">{stadium.weather.temp}°C</div>
                  <div className="text-[10px] text-slate-400 font-semibold">{stadium.weather.condition}</div>
                </div>
                <span className="text-4xl">☀️</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Wind speed</span>
                <span className="font-bold text-slate-300 font-mono">{stadium.weather.wind} km/h</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Humidity</span>
                <span className="font-bold text-slate-300 font-mono">{stadium.weather.humidity}%</span>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-xl flex flex-col gap-3">
            <h3 className="font-bold text-sm uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-3">
              Map Location
            </h3>
            
            <div className="w-full h-40 bg-slate-900 border border-slate-800 rounded-lg flex items-center justify-center text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[#143626]/20 flex items-center justify-center opacity-70">
                <div className="w-8 h-8 rounded-full bg-red-500 animate-ping"></div>
                <div className="w-4 h-4 rounded-full bg-red-600 absolute border border-white"></div>
              </div>
              <span className="text-[10px] text-slate-400 font-bold uppercase z-10 bg-black/60 px-3 py-1 rounded">
                Google Maps Integrated
              </span>
            </div>
            
            <a
              href={stadium.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 bg-[#d4af37] text-black font-bold text-center rounded-lg text-xs hover:bg-[#b58d16] transition"
            >
              Open Google Maps
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- SUB-COMPONENT: PREDICTIONS GAME ---
function PredictionsView({ matches, predictions, setPredictions, triggerToast, timezone, t }) {
  const upcomingMatches = matches.filter(m => m.status === "Upcoming");

  // Keep internal states for inputs keyed by match ID so they don't reset when other things render
  const [inputs, setInputs] = useState({});

  const handleInputChange = (matchId, team, value) => {
    setInputs(prev => ({
      ...prev,
      [matchId]: {
        ...prev[matchId],
        [team]: value
      }
    }));
  };

  const saveScorePrediction = (matchId) => {
    const predVal = inputs[matchId];
    if (!predVal || predVal.home === undefined || predVal.away === undefined || predVal.home === "" || predVal.away === "") return;
    
    setPredictions(prev => ({
      ...prev,
      [matchId]: { home: parseInt(predVal.home), away: parseInt(predVal.away) }
    }));
    triggerToast("Prediction saved successfully!", "Prediction Game");
  };

  return (
    <div className="flex flex-col gap-6 animate-fadeIn">
      <div className="glass-panel p-6 rounded-2xl flex flex-col gap-2">
        <h2 className="font-bold text-xl text-slate-100 flex items-center gap-2">
          <Icon name="star" className="w-6 h-6 text-[#d4af37]" />
          {t.predictionGame}
        </h2>
        <p className="text-xs text-slate-400 leading-relaxed max-w-xl">
          Predict scores for upcoming World Cup matches! Earn 3 points for an exact scoreline prediction, and 1 point for predicting the correct outcome.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {upcomingMatches.length > 0 ? (
          upcomingMatches.map(match => {
            const home = TEAMS[match.homeTeam];
            const away = TEAMS[match.awayTeam];
            const pred = predictions[match.id];
            
            const matchInput = inputs[match.id] || { home: pred ? pred.home : "", away: pred ? pred.away : "" };

            return (
              <div key={match.id} className="glass-panel p-5 rounded-xl border border-slate-800 flex flex-col gap-4">
                
                <div className="flex justify-between items-center text-[10px] text-slate-500 font-bold uppercase tracking-widest border-b border-slate-800/60 pb-2">
                  <span>{match.round}</span>
                  <span>{formatMatchTime(match.kickoffTime, timezone).date}</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 w-[35%] justify-end text-right">
                    <span className="font-bold text-slate-200 text-xs sm:text-sm">{home?.name}</span>
                    <span className="text-xl shrink-0">{home?.flag}</span>
                  </div>

                  <div className="flex items-center gap-2 w-[30%] justify-center">
                    <input
                      type="number"
                      min="0"
                      value={matchInput.home}
                      onChange={(e) => handleInputChange(match.id, 'home', e.target.value)}
                      placeholder="-"
                      className="w-10 h-10 bg-slate-900 border border-slate-800 rounded text-center text-sm font-digital font-bold text-[#d4af37] focus:border-[#d4af37] outline-none"
                    />
                    <span className="text-slate-500 text-xs font-bold font-digital">:</span>
                    <input
                      type="number"
                      min="0"
                      value={matchInput.away}
                      onChange={(e) => handleInputChange(match.id, 'away', e.target.value)}
                      placeholder="-"
                      className="w-10 h-10 bg-slate-900 border border-slate-800 rounded text-center text-sm font-digital font-bold text-[#d4af37] focus:border-[#d4af37] outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-2 w-[35%] justify-start text-left">
                    <span className="text-xl shrink-0">{away?.flag}</span>
                    <span className="font-bold text-slate-200 text-xs sm:text-sm">{away?.name}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-800/60 pt-3 mt-1 text-xs">
                  <span className="text-slate-500 italic">
                    {pred ? `${t.yourPrediction}: ${pred.home} - ${pred.away}` : "No prediction made"}
                  </span>
                  
                  <button
                    onClick={() => saveScorePrediction(match.id)}
                    disabled={matchInput.home === "" || matchInput.away === ""}
                    className="px-4 py-1.5 bg-[#d4af37] disabled:bg-slate-800 disabled:text-slate-600 hover:bg-[#b58d16] text-black font-bold rounded-lg text-[10px] transition"
                  >
                    {t.savePrediction}
                  </button>
                </div>

              </div>
            );
          })
        ) : (
          <div className="col-span-2 glass-panel p-10 text-center text-slate-500 italic">
            No upcoming matches scheduled for predictions.
          </div>
        )}
      </div>
    </div>
  );
}


// --- CORE APPLICATION COMPONENT ---
function App() {
  const [currentView, setCurrentView] = useState("dashboard");
  const [selectedMatchId, setSelectedMatchId] = useState(null);
  const [selectedTeamCode, setSelectedTeamCode] = useState(null);
  const [selectedStadiumId, setSelectedStadiumId] = useState(null);

  const [lang, setLang] = useState(() => localStorage.getItem("wc_lang") || "en");
  const [theme, setTheme] = useState(() => localStorage.getItem("wc_theme") || "dark");
  const [timezone, setTimezone] = useState(() => {
    return localStorage.getItem("wc_timezone") || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  });

  const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem("wc_favorites")) || ["USA", "ARG"]);
  const [reminders, setReminders] = useState(() => JSON.parse(localStorage.getItem("wc_reminders")) || []);
  const [predictions, setPredictions] = useState(() => JSON.parse(localStorage.getItem("wc_predictions")) || {});
  
  const [matches, setMatches] = useState(INITIAL_MATCHES);
  const [toasts, setToasts] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [filterStage, setFilterStage] = useState("all");
  const [filterStadium, setFilterStadium] = useState("all");
  const [filterTeam, setFilterTeam] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  // Sync Preferences to LocalStorage
  useEffect(() => {
    localStorage.setItem("wc_lang", lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem("wc_theme", theme);
    const root = document.documentElement;
    if (theme === "light") {
      root.classList.remove("dark");
      root.classList.add("light-mode");
    } else {
      root.classList.add("dark");
      root.classList.remove("light-mode");
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("wc_timezone", timezone);
  }, [timezone]);

  useEffect(() => {
    localStorage.setItem("wc_favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("wc_reminders", JSON.stringify(reminders));
  }, [reminders]);

  useEffect(() => {
    localStorage.setItem("wc_predictions", JSON.stringify(predictions));
  }, [predictions]);

  // Request Notifications permission
  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  const triggerToast = (message, title = "Live Update") => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, title, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id));
    }, 4000);

    if ("Notification" in window && Notification.permission === "granted") {
      new Notification(title, { body: message, icon: "⚽" });
    }
  };

  // --- LIVE SCORE SIMULATOR TICK ---
  useEffect(() => {
    const interval = setInterval(() => {
      setMatches(prevMatches => {
        return prevMatches.map(match => {
          if (match.status !== "Live") return match;

          const details = { ...match.details };
          let minute = parseInt(details.time) || 0;

          if (minute >= 90) {
            triggerToast(`Match Finished! ${TEAMS[match.homeTeam].flag} ${TEAMS[match.homeTeam].name} ${details.homeScore} - ${details.awayScore} ${TEAMS[match.awayTeam].name} ${TEAMS[match.awayTeam].flag}`, "Full Time");
            return {
              ...match,
              status: "Finished",
              details: {
                ...details,
                time: "FT",
                manOfTheMatch: {
                  name: TEAMS[match.homeTeam].squad[Math.floor(Math.random() * TEAMS[match.homeTeam].squad.length)].name,
                  team: match.homeTeam,
                  flag: TEAMS[match.homeTeam].flag,
                  rating: (8.0 + Math.random() * 1.8).toFixed(1),
                  stats: "Completed game with key contributions",
                  reason: "Decisive playmakers securing the dynamic momentum for the team's strategies.",
                  image: "https://images.unsplash.com/photo-1540747737956-3787293ac267?auto=format&fit=crop&w=400&h=400&q=80"
                }
              }
            };
          }

          if (minute === 45 && !details.isHalftime) {
            details.isHalftime = true;
            triggerToast(`${TEAMS[match.homeTeam].name} vs ${TEAMS[match.awayTeam].name} - Halftime`, "Halftime");
            return { ...match, details };
          }

          if (details.isHalftime) {
            details.isHalftime = false;
          }
          minute += 1;
          details.time = minute + "'";

          const roll = Math.random();
          if (roll < 0.12) {
            const choosingHome = Math.random() > 0.45;
            const scoringTeam = choosingHome ? match.homeTeam : match.awayTeam;
            const concedingTeam = choosingHome ? match.awayTeam : match.homeTeam;
            const activeTeam = TEAMS[scoringTeam];
            const squad = activeTeam.squad;
            const randomPlayer = squad[Math.floor(Math.random() * squad.length)].name;

            const eventTypeRoll = Math.random();
            if (eventTypeRoll < 0.35) {
              if (choosingHome) details.homeScore += 1;
              else details.awayScore += 1;

              details.stats.xG[choosingHome ? 'home' : 'away'] = parseFloat((details.stats.xG[choosingHome ? 'home' : 'away'] + 0.15 + Math.random() * 0.3).toFixed(2));
              details.stats.shots[choosingHome ? 'home' : 'away'] += 1;
              details.stats.shotsOnTarget[choosingHome ? 'home' : 'away'] += 1;

              const assistPlayer = squad[Math.floor(Math.random() * squad.length)].name;
              const hasAssist = Math.random() > 0.3 && assistPlayer !== randomPlayer;

              details.scorers = [
                ...(details.scorers || []),
                { team: scoringTeam, player: randomPlayer, time: details.time, assist: hasAssist ? assistPlayer : null }
              ];
              details.timeline = [
                { type: "goal", team: scoringTeam, player: randomPlayer, time: details.time, assist: hasAssist ? assistPlayer : null },
                ...(details.timeline || [])
              ];

              triggerToast(`GOAL! ${activeTeam.flag} ${activeTeam.name} ${details.homeScore}-${details.awayScore} - ${randomPlayer} (${details.time})`, "GOAL SCORED!");

              const cardElement = document.getElementById(`live-match-${match.id}`);
              if (cardElement) {
                cardElement.classList.add("goal-scored-alert");
                setTimeout(() => cardElement.classList.remove("goal-scored-alert"), 3000);
              }

            } else if (eventTypeRoll < 0.65) {
              details.stats.yellowCards[choosingHome ? 'home' : 'away'] += 1;
              details.timeline = [
                { type: "yellow", team: scoringTeam, player: randomPlayer, time: details.time },
                ...(details.timeline || [])
              ];
              triggerToast(`Yellow Card: ${activeTeam.flag} ${randomPlayer} (${details.time})`, "Match Booking");
            } else if (eventTypeRoll < 0.70) {
              details.stats.redCards[choosingHome ? 'home' : 'away'] += 1;
              details.timeline = [
                { type: "red", team: scoringTeam, player: randomPlayer, time: details.time },
                ...(details.timeline || [])
              ];
              triggerToast(`RED CARD! ${activeTeam.flag} ${randomPlayer} sent off! (${details.time})`, "Match Booking");
            } else if (eventTypeRoll < 0.85) {
              details.stats.shots[choosingHome ? 'home' : 'away'] += 1;
              details.stats.xG[choosingHome ? 'home' : 'away'] = parseFloat((details.stats.xG[choosingHome ? 'home' : 'away'] + 0.05 + Math.random() * 0.1).toFixed(2));
            } else {
              details.stats.corners[choosingHome ? 'home' : 'away'] += 1;
            }
          }

          const possessionShift = Math.floor(Math.random() * 5) - 2;
          const newHomePossession = Math.max(30, Math.min(70, details.stats.possession.home + possessionShift));
          details.stats.possession = { home: newHomePossession, away: 100 - newHomePossession };

          return { ...match, details };
        });
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const tournamentStats = useMemo(() => {
    let played = 0;
    let goals = 0;
    matches.forEach(m => {
      if (m.status === "Finished") {
        played++;
        goals += (m.details.homeScore + m.details.awayScore);
      } else if (m.status === "Live") {
        goals += (m.details.homeScore + m.details.awayScore);
      }
    });
    return {
      totalMatches: matches.length,
      playedMatches: played,
      goalsScored: goals,
      averageGoals: played > 0 ? (goals / played).toFixed(2) : "0.00"
    };
  }, [matches]);

  const filteredMatches = useMemo(() => {
    return matches.filter(match => {
      const homeName = TEAMS[match.homeTeam]?.name || match.homeTeam;
      const awayName = TEAMS[match.awayTeam]?.name || match.awayTeam;
      const stadiumName = STADIUMS[match.stadiumId]?.name || "";
      const searchLower = searchQuery.toLowerCase();

      const matchesSearch = 
        homeName.toLowerCase().includes(searchLower) ||
        awayName.toLowerCase().includes(searchLower) ||
        match.group.toLowerCase().includes(searchLower) ||
        match.round.toLowerCase().includes(searchLower) ||
        stadiumName.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      if (filterStage === "group" && !match.round.startsWith("Group Stage")) return false;
      if (filterStage === "knockout" && match.round.startsWith("Group Stage")) return false;
      if (filterStage === "daily") {
        const matchDay = new Date(match.kickoffTime).toDateString();
        const activeDay = new Date("2026-06-13T12:00:00Z").toDateString();
        if (matchDay !== activeDay) return false;
      }

      if (filterStadium !== "all" && match.stadiumId.toString() !== filterStadium) return false;
      if (filterStatus !== "all" && match.status.toLowerCase() !== filterStatus) return false;
      if (filterTeam !== "all" && match.homeTeam !== filterTeam && match.awayTeam !== filterTeam) return false;

      return true;
    });
  }, [matches, searchQuery, filterStage, filterStadium, filterTeam, filterStatus]);

  const toggleFavorite = (teamCode) => {
    setFavorites(prev => {
      if (prev.includes(teamCode)) {
        return prev.filter(c => c !== teamCode);
      } else {
        return [...prev, teamCode];
      }
    });
  };

  const toggleReminder = (matchId) => {
    setReminders(prev => {
      if (prev.includes(matchId)) {
        triggerToast("Match reminder removed", "Reminder");
        return prev.filter(id => id !== matchId);
      } else {
        triggerToast("Match reminder added! You will be notified when the match kicks off.", "Reminder Added");
        return [...prev, matchId];
      }
    });
  };

  const getGoogleCalendarUrl = (match) => {
    const home = TEAMS[match.homeTeam]?.name || match.homeTeam;
    const away = TEAMS[match.awayTeam]?.name || match.awayTeam;
    const stadium = STADIUMS[match.stadiumId];
    const locationStr = stadium ? `${stadium.name}, ${stadium.city}, ${stadium.country}` : "World Cup Stadium";
    const title = `World Cup 2026: ${home} vs ${away}`;
    
    const startTime = new Date(match.kickoffTime).toISOString().replace(/-|:|\.\d\d\d/g, "");
    const endTime = new Date(new Date(match.kickoffTime).getTime() + 2 * 60 * 60 * 1000).toISOString().replace(/-|:|\.\d\d\d/g, "");
    
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${startTime}/${endTime}&details=${encodeURIComponent(match.round + " match kickoff")}&location=${encodeURIComponent(locationStr)}`;
  };

  const shareMatch = (matchId) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?match=${matchId}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      triggerToast("Match shareable link copied to clipboard!", "Share Link");
    }).catch(() => {
      triggerToast("Could not copy link", "Error");
    });
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#0a0b0e] text-slate-100 transition-colors duration-200">
      
      {/* Toast Notifications */}
      <div className="fixed top-5 right-5 z-50 flex flex-col gap-3 max-w-sm">
        {toasts.map(toast => (
          <div key={toast.id} className="glass-panel border-l-4 border-l-[#00ff87] p-4 rounded-r-lg shadow-2xl animate-bounce flex flex-col gap-1 transition-all duration-300">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-widest text-[#00ff87]">{toast.title}</span>
              <button onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))} className="text-slate-400 hover:text-white">✕</button>
            </div>
            <p className="text-sm font-semibold text-white">{toast.message}</p>
          </div>
        ))}
      </div>

      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 glass-panel border-b md:border-b-0 md:border-r border-slate-800 flex flex-col shrink-0">
        <div className="p-6 flex items-center gap-3 border-b border-slate-800">
          <div className="bg-gradient-to-tr from-yellow-500 to-amber-700 p-2 rounded-lg text-black font-bold">
            <Icon name="trophy" className="w-6 h-6 text-black" strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="font-digital font-bold text-lg leading-tight tracking-wider text-[#d4af37]">WORLD CUP</h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Match Center 2026</p>
          </div>
        </div>

        <nav className="p-4 flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-x-visible">
          {[
            { id: "dashboard", label: t.dashboard, icon: "chartBar" },
            { id: "calendar", label: t.calendar, icon: "calendar" },
            { id: "predictions", label: t.predictions, icon: "star" }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentView(item.id);
                setSelectedMatchId(null);
                setSelectedTeamCode(null);
                setSelectedStadiumId(null);
              }}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all shrink-0 md:shrink-0 ${
                currentView === item.id && !selectedMatchId && !selectedTeamCode && !selectedStadiumId
                  ? "bg-[#d4af37]/10 text-[#d4af37] border-l-2 border-[#d4af37]"
                  : "text-slate-400 hover:bg-slate-800/40 hover:text-white"
              }`}
            >
              <Icon name={item.icon} className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Favorite Teams in Sidebar */}
        <div className="hidden md:block p-6 mt-auto border-t border-slate-800">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center justify-between">
            <span>{t.favorites}</span>
            <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded-full">{favorites.length}</span>
          </h2>
          <div className="flex flex-col gap-2 max-h-48 overflow-y-auto">
            {favorites.map(code => {
              const team = TEAMS[code];
              if (!team) return null;
              return (
                <button
                  key={code}
                  onClick={() => {
                    setSelectedTeamCode(code);
                    setSelectedMatchId(null);
                    setSelectedStadiumId(null);
                  }}
                  className="flex items-center justify-between p-2 rounded hover:bg-slate-800/50 text-left w-full"
                >
                  <span className="text-sm flex items-center gap-2">
                    <span className="text-lg">{team.flag}</span>
                    <span className="font-semibold text-slate-300 truncate">{team.name}</span>
                  </span>
                  <span className="text-xs bg-slate-800 text-slate-400 px-2 py-0.5 rounded font-mono">
                    Grp {team.group}
                  </span>
                </button>
              );
            })}
            {favorites.length === 0 && (
              <p className="text-xs text-slate-600 italic">No favorites added.</p>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        
        {/* Header */}
        <header className="glass-panel border-b border-slate-800 px-6 py-4 flex flex-col sm:flex-row gap-4 items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <span className="bg-[#00ff87]/10 text-[#00ff87] font-semibold text-xs px-2.5 py-1 rounded-full pulse-live pl-6">
              {tournamentStats.playedMatches} / {tournamentStats.totalMatches} Matches Finished
            </span>
            <span className="text-slate-500 text-xs">|</span>
            <span className="text-slate-400 text-xs font-semibold">
              ⚽ {tournamentStats.goalsScored} Goals
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Timezone Converter Dropdown */}
            <div className="flex items-center gap-2 bg-slate-800/60 border border-slate-700/60 rounded-lg px-3 py-1.5 text-xs">
              <Icon name="globe" className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="bg-transparent outline-none text-slate-200 cursor-pointer font-medium"
              >
                {TIMEZONES.map(tz => (
                  <option key={tz.value} value={tz.value} className="bg-[#12141c] text-white">
                    {tz.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Language Dropdown */}
            <div className="flex items-center gap-1.5 bg-slate-800/60 border border-slate-700/60 rounded-lg px-3 py-1.5 text-xs">
              <span className="text-slate-400 font-semibold font-digital">A/文</span>
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="bg-transparent outline-none text-slate-200 cursor-pointer font-medium"
              >
                <option value="en" className="bg-[#12141c] text-white">EN</option>
                <option value="es" className="bg-[#12141c] text-white">ES</option>
                <option value="fr" className="bg-[#12141c] text-white">FR</option>
              </select>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(prev => prev === "dark" ? "light" : "dark")}
              className="p-2 bg-slate-800/60 hover:bg-slate-700 border border-slate-700/60 rounded-lg text-slate-300 hover:text-white"
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Dynamic Views Router */}
        <div className="flex-1 p-6 overflow-y-auto">
          {(() => {
            if (selectedMatchId) return (
              <MatchCenterView 
                matchId={selectedMatchId} 
                matches={matches} 
                timezone={timezone} 
                favorites={favorites} 
                setSelectedMatchId={setSelectedMatchId} 
                setSelectedTeamCode={setSelectedTeamCode} 
                setSelectedStadiumId={setSelectedStadiumId} 
                t={t} 
              />
            );
            if (selectedTeamCode) return (
              <TeamPageView 
                teamCode={selectedTeamCode} 
                matches={matches} 
                favorites={favorites} 
                toggleFavorite={toggleFavorite} 
                setSelectedTeamCode={setSelectedTeamCode} 
                setSelectedMatchId={setSelectedMatchId} 
                t={t} 
              />
            );
            if (selectedStadiumId) return (
              <StadiumPageView 
                stadiumId={selectedStadiumId} 
                matches={matches} 
                timezone={timezone} 
                setSelectedStadiumId={setSelectedStadiumId} 
                setSelectedMatchId={setSelectedMatchId} 
                t={t} 
              />
            );

            switch (currentView) {
              case "dashboard":
                return (
                  <DashboardView 
                    matches={matches} 
                    setSelectedMatchId={setSelectedMatchId} 
                    setSelectedTeamCode={setSelectedTeamCode} 
                    tournamentStats={tournamentStats} 
                    favorites={favorites} 
                    t={t} 
                  />
                );
              case "calendar":
                return (
                  <CalendarView 
                    timezone={timezone} 
                    favorites={favorites} 
                    reminders={reminders} 
                    toggleReminder={toggleReminder} 
                    shareMatch={shareMatch} 
                    setSelectedMatchId={setSelectedMatchId} 
                    setSelectedStadiumId={setSelectedStadiumId} 
                    searchQuery={searchQuery} 
                    setSearchQuery={setSearchQuery} 
                    filterStage={filterStage} 
                    setFilterStage={setFilterStage} 
                    filterStadium={filterStadium} 
                    setFilterStadium={setFilterStadium} 
                    filterTeam={filterTeam} 
                    setFilterTeam={setFilterTeam} 
                    filterStatus={filterStatus} 
                    setFilterStatus={setFilterStatus} 
                    filteredMatches={filteredMatches} 
                    getGoogleCalendarUrl={getGoogleCalendarUrl} 
                    t={t} 
                  />
                );
              case "predictions":
                return (
                  <PredictionsView 
                    matches={matches} 
                    predictions={predictions} 
                    setPredictions={setPredictions} 
                    triggerToast={triggerToast} 
                    timezone={timezone} 
                    t={t} 
                  />
                );
              default:
                return (
                  <DashboardView 
                    matches={matches} 
                    setSelectedMatchId={setSelectedMatchId} 
                    setSelectedTeamCode={setSelectedTeamCode} 
                    tournamentStats={tournamentStats} 
                    favorites={favorites} 
                    t={t} 
                  />
                );
            }
          })()}
        </div>
      </main>
    </div>
  );
}

// --- RENDER APP ---
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
