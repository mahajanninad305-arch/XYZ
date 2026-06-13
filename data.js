// FIFA World Cup 2026 Match Center Database

const STADIUMS = {
  1: {
    name: "MetLife Stadium",
    city: "East Rutherford (New York/New Jersey)",
    country: "USA",
    capacity: 82500,
    timezone: "America/New_York",
    image: "https://images.unsplash.com/photo-1566577134770-3d85bb3a9cc4?auto=format&fit=crop&w=800&q=80",
    mapsUrl: "https://maps.google.com/?q=MetLife+Stadium",
    weather: { temp: 24, condition: "Partly Cloudy", wind: 12, humidity: 60 }
  },
  2: {
    name: "Estadio Azteca",
    city: "Mexico City",
    country: "Mexico",
    capacity: 87523,
    timezone: "America/Mexico_City",
    image: "https://images.unsplash.com/photo-1518063319789-7217e6706b04?auto=format&fit=crop&w=800&q=80",
    mapsUrl: "https://maps.google.com/?q=Estadio+Azteca",
    weather: { temp: 21, condition: "Sunny", wind: 8, humidity: 40 }
  },
  3: {
    name: "SoFi Stadium",
    city: "Los Angeles",
    country: "USA",
    capacity: 70240,
    timezone: "America/Los_Angeles",
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80",
    mapsUrl: "https://maps.google.com/?q=SoFi+Stadium",
    weather: { temp: 22, condition: "Clear Sky", wind: 10, humidity: 55 }
  },
  4: {
    name: "BC Place",
    city: "Vancouver",
    country: "Canada",
    capacity: 54500,
    timezone: "America/Vancouver",
    image: "https://images.unsplash.com/photo-1485311511121-17076f4094e8?auto=format&fit=crop&w=800&q=80",
    mapsUrl: "https://maps.google.com/?q=BC+Place",
    weather: { temp: 18, condition: "Light Rain", wind: 15, humidity: 80 }
  },
  5: {
    name: "Hard Rock Stadium",
    city: "Miami",
    country: "USA",
    capacity: 64767,
    timezone: "America/New_York",
    image: "https://images.unsplash.com/photo-1551816258-f1f313b2fb5a?auto=format&fit=crop&w=800&q=80",
    mapsUrl: "https://maps.google.com/?q=Hard+Rock+Stadium",
    weather: { temp: 29, condition: "Humid & Sunny", wind: 14, humidity: 75 }
  },
  6: {
    name: "Estadio BBVA",
    city: "Monterrey",
    country: "Mexico",
    capacity: 53500,
    timezone: "America/Monterrey",
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80",
    mapsUrl: "https://maps.google.com/?q=Estadio+BBVA",
    weather: { temp: 28, condition: "Hot & Clear", wind: 5, humidity: 45 }
  },
  7: {
    name: "BMO Field",
    city: "Toronto",
    country: "Canada",
    capacity: 30000,
    timezone: "America/Toronto",
    image: "https://images.unsplash.com/photo-1540747737956-3787293ac267?auto=format&fit=crop&w=800&q=80",
    mapsUrl: "https://maps.google.com/?q=BMO+Field",
    weather: { temp: 20, condition: "Breezy", wind: 18, humidity: 62 }
  },
  8: {
    name: "AT&T Stadium",
    city: "Dallas",
    country: "USA",
    capacity: 80000,
    timezone: "America/Chicago",
    image: "https://images.unsplash.com/photo-1477840149577-34d454514a05?auto=format&fit=crop&w=800&q=80",
    mapsUrl: "https://maps.google.com/?q=AT%26T+Stadium",
    weather: { temp: 26, condition: "Indoor (Climate Controlled)", wind: 0, humidity: 50 }
  }
};

const TEAMS = {
  USA: {
    name: "United States",
    code: "USA",
    flag: "🇺🇸",
    group: "A",
    coach: "Mauricio Pochettino",
    ranking: 16,
    stats: { played: 3, won: 2, drawn: 1, lost: 0, gf: 6, ga: 2, gd: 4, pts: 7 },
    squad: [
      { name: "Matt Turner", number: 1, position: "GK", age: 31, club: "Crystal Palace", rating: 7.2 },
      { name: "Antonee Robinson", number: 5, position: "DF", age: 28, club: "Fulham", rating: 7.8 },
      { name: "Chris Richards", number: 4, position: "DF", age: 26, club: "Crystal Palace", rating: 7.0 },
      { name: "Tim Ream", number: 13, position: "DF", age: 38, club: "Charlotte FC", rating: 6.9 },
      { name: "Sergiño Dest", number: 2, position: "DF", age: 25, club: "PSV Eindhoven", rating: 7.3 },
      { name: "Tyler Adams", number: 4, position: "MF", age: 27, club: "Bournemouth", rating: 7.4 },
      { name: "Weston McKennie", number: 8, position: "MF", age: 27, club: "Juventus", rating: 7.6 },
      { name: "Yunus Musah", number: 6, position: "MF", age: 23, club: "AC Milan", rating: 7.1 },
      { name: "Christian Pulisic", number: 10, position: "FW", age: 27, club: "AC Milan", rating: 8.5, goals: 3, assists: 2 },
      { name: "Timothy Weah", number: 21, position: "FW", age: 26, club: "Juventus", rating: 7.2, goals: 1 },
      { name: "Folarin Balogun", number: 20, position: "FW", age: 24, club: "Monaco", rating: 7.5, goals: 2 }
    ]
  },
  MEX: {
    name: "Mexico",
    code: "MEX",
    flag: "🇲🇽",
    group: "A",
    coach: "Javier Aguirre",
    ranking: 15,
    stats: { played: 3, won: 1, drawn: 1, lost: 1, gf: 4, ga: 4, gd: 0, pts: 4 },
    squad: [
      { name: "Guillermo Ochoa", number: 13, position: "GK", age: 40, club: "AVS", rating: 7.0 },
      { name: "César Montes", number: 3, position: "DF", age: 29, club: "Lokomotiv Moscow", rating: 7.1 },
      { name: "Johan Vásquez", number: 5, position: "DF", age: 27, club: "Genoa", rating: 7.3 },
      { name: "Jorge Sánchez", number: 19, position: "DF", age: 28, club: "Cruz Azul", rating: 6.8 },
      { name: "Edson Álvarez", number: 4, position: "MF", age: 28, club: "West Ham", rating: 8.0 },
      { name: "Luis Chávez", number: 24, position: "MF", age: 30, club: "Dynamo Moscow", rating: 7.5, goals: 1 },
      { name: "Orbelín Pineda", number: 17, position: "MF", age: 30, club: "AEK Athens", rating: 7.2 },
      { name: "Santiago Giménez", number: 11, position: "FW", age: 25, club: "Feyenoord", rating: 8.1, goals: 2 },
      { name: "Hirving Lozano", number: 22, position: "FW", age: 30, club: "San Diego FC", rating: 7.7, goals: 1 },
      { name: "César Huerta", number: 21, position: "FW", age: 25, club: "Pumas", rating: 7.0 }
    ]
  },
  CAN: {
    name: "Canada",
    code: "CAN",
    flag: "🇨🇦",
    group: "A",
    coach: "Jesse Marsch",
    ranking: 35,
    stats: { played: 3, won: 1, drawn: 0, lost: 2, gf: 3, ga: 5, gd: -2, pts: 3 },
    squad: [
      { name: "Maxime Crépeau", number: 16, position: "GK", age: 31, club: "Portland Timbers", rating: 7.1 },
      { name: "Alphonso Davies", number: 19, position: "DF", age: 25, club: "Bayern Munich", rating: 8.4, goals: 1, assists: 1 },
      { name: "Alistair Johnston", number: 2, position: "DF", age: 27, club: "Celtic", rating: 7.2 },
      { name: "Moïse Bombito", number: 15, position: "DF", age: 26, club: "Nice", rating: 7.4 },
      { name: "Stephen Eustáquio", number: 7, position: "MF", age: 29, club: "FC Porto", rating: 7.9 },
      { name: "Ismaël Koné", number: 8, position: "MF", age: 23, club: "Marseille", rating: 7.3 },
      { name: "Jonathan David", number: 10, position: "FW", age: 26, club: "Lille", rating: 8.2, goals: 2 },
      { name: "Cyle Larin", number: 9, position: "FW", age: 31, club: "Mallorca", rating: 7.0 },
      { name: "Jacob Shaffelburg", number: 14, position: "FW", age: 26, club: "Nashville SC", rating: 7.3 }
    ]
  },
  ARG: {
    name: "Argentina",
    code: "ARG",
    flag: "🇦🇷",
    group: "B",
    coach: "Lionel Scaloni",
    ranking: 1,
    stats: { played: 3, won: 3, drawn: 0, lost: 0, gf: 8, ga: 1, gd: 7, pts: 9 },
    squad: [
      { name: "Emiliano Martínez", number: 23, position: "GK", age: 33, club: "Aston Villa", rating: 7.9 },
      { name: "Cristian Romero", number: 13, position: "DF", age: 28, club: "Tottenham", rating: 8.0 },
      { name: "Lisandro Martínez", number: 25, position: "DF", age: 28, club: "Manchester United", rating: 7.8 },
      { name: "Nahuel Molina", number: 26, position: "DF", age: 28, club: "Atletico Madrid", rating: 7.2 },
      { name: "Nicolas Tagliafico", number: 3, position: "DF", age: 33, club: "Lyon", rating: 7.3 },
      { name: "Rodrigo De Paul", number: 7, position: "MF", age: 32, club: "Atletico Madrid", rating: 7.7 },
      { name: "Alexis Mac Allister", number: 20, position: "MF", age: 27, club: "Liverpool", rating: 8.1, goals: 1 },
      { name: "Enzo Fernández", number: 24, position: "MF", age: 25, club: "Chelsea", rating: 7.9, assists: 2 },
      { name: "Lionel Messi", number: 10, position: "FW", age: 38, club: "Inter Miami", rating: 9.2, goals: 4, assists: 3 },
      { name: "Lautaro Martínez", number: 22, position: "FW", age: 28, club: "Inter Milan", rating: 8.3, goals: 3 },
      { name: "Julián Álvarez", number: 9, position: "FW", age: 26, club: "Atletico Madrid", rating: 8.0, goals: 1 }
    ]
  },
  FRA: {
    name: "France",
    code: "FRA",
    flag: "🇫🇷",
    group: "B",
    coach: "Didier Deschamps",
    ranking: 2,
    stats: { played: 3, won: 2, drawn: 1, lost: 0, gf: 7, ga: 2, gd: 5, pts: 7 },
    squad: [
      { name: "Mike Maignan", number: 16, position: "GK", age: 30, club: "AC Milan", rating: 7.8 },
      { name: "William Saliba", number: 4, position: "DF", age: 25, club: "Arsenal", rating: 8.2 },
      { name: "Dayot Upamecano", number: 15, position: "DF", age: 27, club: "Bayern Munich", rating: 7.4 },
      { name: "Jules Koundé", number: 5, position: "DF", age: 27, club: "Barcelona", rating: 7.6 },
      { name: "Theo Hernández", number: 22, position: "DF", age: 28, club: "AC Milan", rating: 7.9, assists: 1 },
      { name: "Aurélien Tchouaméni", number: 8, position: "MF", age: 26, club: "Real Madrid", rating: 7.8 },
      { name: "Eduardo Camavinga", number: 6, position: "MF", age: 23, club: "Real Madrid", rating: 7.7 },
      { name: "Antoine Griezmann", number: 7, position: "MF", age: 35, club: "Atletico Madrid", rating: 8.3, assists: 3 },
      { name: "Kylian Mbappé", number: 10, position: "FW", age: 27, club: "Real Madrid", rating: 9.0, goals: 5, assists: 1 },
      { name: "Ousmane Dembélé", number: 11, position: "FW", age: 29, club: "PSG", rating: 7.8, goals: 1 },
      { name: "Marcus Thuram", number: 15, position: "FW", age: 28, club: "Inter Milan", rating: 7.6, goals: 1 }
    ]
  },
  BRA: {
    name: "Brazil",
    code: "BRA",
    flag: "🇧🇷",
    group: "C",
    coach: "Dorival Júnior",
    ranking: 5,
    stats: { played: 3, won: 2, drawn: 0, lost: 1, gf: 6, ga: 3, gd: 3, pts: 6 },
    squad: [
      { name: "Alisson Becker", number: 1, position: "GK", age: 33, club: "Liverpool", rating: 7.6 },
      { name: "Marquinhos", number: 4, position: "DF", age: 32, club: "PSG", rating: 7.5 },
      { name: "Gabriel Magalhães", number: 14, position: "DF", age: 28, club: "Arsenal", rating: 7.7 },
      { name: "Danilo", number: 2, position: "DF", age: 34, club: "Juventus", rating: 7.0 },
      { name: "Bruno Guimarães", number: 5, position: "MF", age: 28, club: "Newcastle", rating: 7.9 },
      { name: "Lucas Paquetá", number: 8, position: "MF", age: 28, club: "West Ham", rating: 7.6, assists: 2 },
      { name: "Rodrygo Goes", number: 10, position: "FW", age: 25, club: "Real Madrid", rating: 8.2, goals: 2 },
      { name: "Vinícius Júnior", number: 7, position: "FW", age: 25, club: "Real Madrid", rating: 8.8, goals: 3, assists: 1 },
      { name: "Raphinha", number: 11, position: "FW", age: 29, club: "Barcelona", rating: 8.1, goals: 1 },
      { name: "Endrick", number: 9, position: "FW", age: 19, club: "Real Madrid", rating: 7.4 }
    ]
  },
  ENG: {
    name: "England",
    code: "ENG",
    flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    group: "C",
    coach: "Thomas Tuchel",
    ranking: 4,
    stats: { played: 3, won: 2, drawn: 1, lost: 0, gf: 5, ga: 1, gd: 4, pts: 7 },
    squad: [
      { name: "Jordan Pickford", number: 1, position: "GK", age: 32, club: "Everton", rating: 7.3 },
      { name: "John Stones", number: 5, position: "DF", age: 32, club: "Manchester City", rating: 7.6 },
      { name: "Marc Guéhi", number: 6, position: "DF", age: 25, club: "Crystal Palace", rating: 7.5 },
      { name: "Kyle Walker", number: 2, position: "DF", age: 36, club: "Manchester City", rating: 7.2 },
      { name: "Declan Rice", number: 4, position: "MF", age: 27, club: "Arsenal", rating: 8.0 },
      { name: "Jude Bellingham", number: 10, position: "MF", age: 22, club: "Real Madrid", rating: 8.8, goals: 2, assists: 1 },
      { name: "Phil Foden", number: 11, position: "MF", age: 26, club: "Manchester City", rating: 7.9, assists: 2 },
      { name: "Cole Palmer", number: 24, position: "MF", age: 24, club: "Chelsea", rating: 8.4, goals: 1 },
      { name: "Bukayo Saka", number: 7, position: "FW", age: 24, club: "Arsenal", rating: 8.3, goals: 1, assists: 1 },
      { name: "Harry Kane", number: 9, position: "FW", age: 32, club: "Bayern Munich", rating: 8.6, goals: 3 }
    ]
  },
  GER: {
    name: "Germany",
    code: "GER",
    flag: "🇩🇪",
    group: "D",
    coach: "Julian Nagelsmann",
    ranking: 11,
    stats: { played: 3, won: 2, drawn: 1, lost: 0, gf: 6, ga: 2, gd: 4, pts: 7 },
    squad: [
      { name: "Marc-André ter Stegen", number: 1, position: "GK", age: 34, club: "Barcelona", rating: 7.5 },
      { name: "Antonio Rüdiger", number: 2, position: "DF", age: 33, club: "Real Madrid", rating: 7.9 },
      { name: "Jonathan Tah", number: 4, position: "DF", age: 30, club: "Bayer Leverkusen", rating: 7.4 },
      { name: "Joshua Kimmich", number: 6, position: "DF", age: 31, club: "Bayern Munich", rating: 8.2 },
      { name: "Robert Andrich", number: 23, position: "MF", age: 31, club: "Bayer Leverkusen", rating: 7.2 },
      { name: "Pascal Groß", number: 5, position: "MF", age: 34, club: "Borussia Dortmund", rating: 7.3 },
      { name: "Florian Wirtz", number: 17, position: "MF", age: 23, club: "Bayer Leverkusen", rating: 8.7, goals: 2, assists: 2 },
      { name: "Jamal Musiala", number: 10, position: "MF", age: 23, club: "Bayern Munich", rating: 8.9, goals: 3, assists: 1 },
      { name: "Kai Havertz", number: 7, position: "FW", age: 27, club: "Arsenal", rating: 8.1, goals: 1 },
      { name: "Niclas Füllkrug", number: 9, position: "FW", age: 33, club: "West Ham", rating: 7.5, goals: 2 }
    ]
  },
  ESP: {
    name: "Spain",
    code: "ESP",
    flag: "🇪🇸",
    group: "D",
    coach: "Luis de la Fuente",
    ranking: 3,
    stats: { played: 3, won: 2, drawn: 1, lost: 0, gf: 7, ga: 2, gd: 5, pts: 7 },
    squad: [
      { name: "Unai Simón", number: 23, position: "GK", age: 28, club: "Athletic Bilbao", rating: 7.5 },
      { name: "Robin Le Normand", number: 3, position: "DF", age: 29, club: "Atletico Madrid", rating: 7.3 },
      { name: "Aymeric Laporte", number: 14, position: "DF", age: 32, club: "Al-Nassr", rating: 7.4 },
      { name: "Dani Carvajal", number: 2, position: "DF", age: 34, club: "Real Madrid", rating: 7.8 },
      { name: "Marc Cucurella", number: 24, position: "DF", age: 27, club: "Chelsea", rating: 7.5 },
      { name: "Rodri Hernández", number: 16, position: "MF", age: 29, club: "Manchester City", rating: 8.8, goals: 1 },
      { name: "Fabián Ruiz", number: 8, position: "MF", age: 30, club: "PSG", rating: 7.9, goals: 1, assists: 1 },
      { name: "Pedri González", number: 20, position: "MF", age: 23, club: "Barcelona", rating: 8.2 },
      { name: "Lamine Yamal", number: 19, position: "FW", age: 18, club: "Barcelona", rating: 9.1, goals: 2, assists: 4 },
      { name: "Nico Williams", number: 17, position: "FW", age: 23, club: "Athletic Bilbao", rating: 8.4, goals: 2, assists: 1 },
      { name: "Alvaro Morata", number: 7, position: "FW", age: 33, club: "AC Milan", rating: 7.6, goals: 1 }
    ]
  },
  ITA: {
    name: "Italy",
    code: "ITA",
    flag: "🇮🇹",
    group: "E",
    coach: "Luciano Spalletti",
    ranking: 9,
    stats: { played: 3, won: 1, drawn: 2, lost: 0, gf: 3, ga: 2, gd: 1, pts: 5 },
    squad: [
      { name: "Gianluigi Donnarumma", number: 1, position: "GK", age: 27, club: "PSG", rating: 8.1 },
      { name: "Alessandro Bastoni", number: 23, position: "DF", age: 27, club: "Inter Milan", rating: 7.8 },
      { name: "Riccardo Calafiori", number: 5, position: "DF", age: 24, club: "Arsenal", rating: 7.9 },
      { name: "Giovanni Di Lorenzo", number: 2, position: "DF", age: 32, club: "Napoli", rating: 7.0 },
      { name: "Federico Dimarco", number: 3, position: "DF", age: 28, club: "Inter Milan", rating: 7.7, assists: 1 },
      { name: "Nicolò Barella", number: 18, position: "MF", age: 29, club: "Inter Milan", rating: 8.0, goals: 1 },
      { name: "Davide Frattesi", number: 7, position: "MF", age: 26, club: "Inter Milan", rating: 7.3 },
      { name: "Jorginho", number: 8, position: "MF", age: 34, club: "Arsenal", rating: 7.1 },
      { name: "Federico Chiesa", number: 14, position: "FW", age: 28, club: "Liverpool", rating: 7.5 },
      { name: "Gianluca Scamacca", number: 9, position: "FW", age: 27, club: "Atalanta", rating: 7.4, goals: 1 }
    ]
  },
  POR: {
    name: "Portugal",
    code: "POR",
    flag: "🇵🇹",
    group: "E",
    coach: "Roberto Martínez",
    ranking: 8,
    stats: { played: 3, won: 2, drawn: 1, lost: 0, gf: 6, ga: 2, gd: 4, pts: 7 },
    squad: [
      { name: "Diogo Costa", number: 22, position: "GK", age: 26, club: "FC Porto", rating: 7.7 },
      { name: "Rúben Dias", number: 4, position: "DF", age: 29, club: "Manchester City", rating: 7.9 },
      { name: "Gonçalo Inácio", number: 14, position: "DF", age: 24, club: "Sporting CP", rating: 7.2 },
      { name: "João Cancelo", number: 2, position: "DF", age: 32, club: "Al-Hilal", rating: 7.5 },
      { name: "Nuno Mendes", number: 19, position: "DF", age: 23, club: "PSG", rating: 7.8, assists: 1 },
      { name: "João Palhinha", number: 6, position: "MF", age: 30, club: "Bayern Munich", rating: 7.6 },
      { name: "Vitinha", number: 23, position: "MF", age: 26, club: "PSG", rating: 8.1 },
      { name: "Bruno Fernandes", number: 8, position: "MF", age: 31, club: "Manchester United", rating: 8.5, goals: 2, assists: 2 },
      { name: "Bernardo Silva", number: 10, position: "FW", age: 31, club: "Manchester City", rating: 8.0, goals: 1 },
      { name: "Rafael Leão", number: 17, position: "FW", age: 26, club: "AC Milan", rating: 8.3, goals: 1, assists: 1 },
      { name: "Cristiano Ronaldo", number: 7, position: "FW", age: 41, club: "Al-Nassr", rating: 8.2, goals: 2 }
    ]
  },
  MAR: {
    name: "Morocco",
    code: "MAR",
    flag: "🇲🇦",
    group: "F",
    coach: "Walid Regragui",
    ranking: 13,
    stats: { played: 3, won: 2, drawn: 0, lost: 1, gf: 4, ga: 2, gd: 2, pts: 6 },
    squad: [
      { name: "Yassine Bounou", number: 1, position: "GK", age: 35, club: "Al-Hilal", rating: 7.9 },
      { name: "Achraf Hakimi", number: 2, position: "DF", age: 27, club: "PSG", rating: 8.3, goals: 1, assists: 1 },
      { name: "Nayef Aguerd", number: 5, position: "DF", age: 30, club: "Real Sociedad", rating: 7.4 },
      { name: "Romain Saïss", number: 6, position: "DF", age: 36, club: "Al-Shabab", rating: 7.1 },
      { name: "Sofyan Amrabat", number: 4, position: "MF", age: 29, club: "Fenerbahçe", rating: 7.8 },
      { name: "Azzedine Ounahi", number: 8, position: "MF", age: 26, club: "Panathinaikos", rating: 7.5 },
      { name: "Hakim Ziyech", number: 7, position: "FW", age: 33, club: "Galatasaray", rating: 7.6, goals: 1 },
      { name: "Brahim Díaz", number: 10, position: "FW", age: 26, club: "Real Madrid", rating: 8.2, goals: 2 },
      { name: "Youssef En-Nesyri", number: 19, position: "FW", age: 29, club: "Fenerbahçe", rating: 7.5 }
    ]
  },
  JPN: {
    name: "Japan",
    code: "JPN",
    flag: "🇯🇵",
    group: "F",
    coach: "Hajime Moriyasu",
    ranking: 18,
    stats: { played: 3, won: 2, drawn: 0, lost: 1, gf: 5, ga: 3, gd: 2, pts: 6 },
    squad: [
      { name: "Zion Suzuki", number: 1, position: "GK", age: 23, club: "Parma", rating: 7.2 },
      { name: "Ko Itakura", number: 4, position: "DF", age: 29, club: "Borussia M'gladbach", rating: 7.4 },
      { name: "Takehiro Tomiyasu", number: 22, position: "DF", age: 27, club: "Arsenal", rating: 7.6 },
      { name: "Wataru Endo", number: 6, position: "MF", age: 33, club: "Liverpool", rating: 7.8 },
      { name: "Hidemasa Morita", number: 5, position: "MF", age: 31, club: "Sporting CP", rating: 7.5 },
      { name: "Takefusa Kubo", number: 20, position: "FW", age: 25, club: "Real Sociedad", rating: 8.2, goals: 1, assists: 2 },
      { name: "Kaoru Mitoma", number: 7, position: "FW", age: 29, club: "Brighton", rating: 8.4, goals: 2, assists: 1 },
      { name: "Ritsu Doan", number: 8, position: "FW", age: 27, club: "Freiburg", rating: 7.3 },
      { name: "Ayase Ueda", number: 9, position: "FW", age: 27, club: "Feyenoord", rating: 7.6, goals: 2 }
    ]
  }
};

const NEWS = [
  {
    id: 1,
    title: "Official Schedule Released: MetLife Stadium to Host 2026 World Cup Final",
    summary: "FIFA has announced that the final of the 2026 World Cup, spanning three North American nations, will take place at MetLife Stadium in East Rutherford, New Jersey.",
    date: "June 12, 2026",
    image: "https://images.unsplash.com/photo-1566577134770-3d85bb3a9cc4?auto=format&fit=crop&w=800&q=80",
    readTime: "4 min read"
  },
  {
    id: 2,
    title: "Lionel Messi Declares Fitness Ahead of Opening Fixture at Hard Rock Stadium",
    summary: "Argentina's captain confirmed in a press conference that he is in peak physical condition and ready to lead the defending champions in their quest for back-to-back stars.",
    date: "June 13, 2026",
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80",
    readTime: "3 min read"
  },
  {
    id: 3,
    title: "Pochettino Promises Dynamic Football from USA Squad",
    summary: "USMNT coach Mauricio Pochettino outlined his tactical plan for the group stage, promising aggressive pressing and fast-paced attacking play in front of their home crowd.",
    date: "June 13, 2026",
    image: "https://images.unsplash.com/photo-1551816258-f1f313b2fb5a?auto=format&fit=crop&w=800&q=80",
    readTime: "5 min read"
  },
  {
    id: 4,
    title: "Stadium Spotlight: Estadio Azteca Undergoes Landmark Modernization",
    summary: "A look inside the legendary venue in Mexico City which will make history by hosting opening matches in three separate World Cups (1970, 1986, and 2026).",
    date: "June 11, 2026",
    image: "https://images.unsplash.com/photo-1518063319789-7217e6706b04?auto=format&fit=crop&w=800&q=80",
    readTime: "6 min read"
  }
];

const BROADCASTERS = {
  USA: [
    { name: "FOX Sports", type: "TV Broadcast (English)", logo: "📺" },
    { name: "Telemundo", type: "TV Broadcast (Spanish)", logo: "📺" },
    { name: "Peacock", type: "Streaming Platform", logo: "💻" },
    { name: "FuboTV", type: "Streaming Platform", logo: "💻" }
  ],
  CAN: [
    { name: "TSN", type: "TV Broadcast / Streaming", logo: "📺" },
    { name: "RDS", type: "TV Broadcast (French)", logo: "📺" },
    { name: "CTV Sports", type: "TV Broadcast", logo: "📺" }
  ],
  MEX: [
    { name: "Televisa / TUDN", type: "TV Broadcast / Streaming", logo: "📺" },
    { name: "TV Azteca", type: "TV Broadcast", logo: "📺" },
    { name: "ViX", type: "Streaming Platform", logo: "💻" }
  ],
  GBR: [
    { name: "BBC iPlayer", type: "Free Streaming", logo: "💻" },
    { name: "ITVX", type: "Free Streaming", logo: "💻" },
    { name: "BBC One / ITV 1", type: "TV Broadcast", logo: "📺" }
  ],
  ESP: [
    { name: "RTVE", type: "TV Broadcast (Free)", logo: "📺" },
    { name: "RTVE Play", type: "Streaming (Free)", logo: "💻" }
  ],
  ARG: [
    { name: "TyC Sports", type: "TV Broadcast / Streaming", logo: "📺" },
    { name: "Telefe / TV Pública", type: "TV Broadcast", logo: "📺" }
  ],
  OTHERS: [
    { name: "FIFA+", type: "Official Global Stream", logo: "⚽" },
    { name: "BeIN Sports", type: "Global Broadcaster", logo: "📺" }
  ]
};

const INITIAL_LEADERBOARD = {
  scorers: [
    { name: "Kylian Mbappé", team: "FRA", flag: "🇫🇷", goals: 5, matches: 3 },
    { name: "Lionel Messi", team: "ARG", flag: "🇦🇷", goals: 4, matches: 3 },
    { name: "Harry Kane", team: "ENG", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", goals: 3, matches: 3 },
    { name: "Christian Pulisic", team: "USA", flag: "🇺🇸", goals: 3, matches: 3 },
    { name: "Cristiano Ronaldo", team: "POR", flag: "🇵🇹", goals: 2, matches: 3 },
    { name: "Jonathan David", team: "CAN", flag: "🇨🇦", goals: 2, matches: 3 },
    { name: "Lamine Yamal", team: "ESP", flag: "🇪🇸", goals: 2, matches: 3 }
  ],
  assists: [
    { name: "Lamine Yamal", team: "ESP", flag: "🇪🇸", assists: 4, matches: 3 },
    { name: "Lionel Messi", team: "ARG", flag: "🇦🇷", assists: 3, matches: 3 },
    { name: "Antoine Griezmann", team: "FRA", flag: "🇫🇷", assists: 3, matches: 3 },
    { name: "Bruno Fernandes", team: "POR", flag: "🇵🇹", assists: 2, matches: 3 },
    { name: "Christian Pulisic", team: "USA", flag: "🇺🇸", assists: 2, matches: 3 }
  ],
  cleanSheets: [
    { name: "Emiliano Martínez", team: "ARG", flag: "🇦🇷", sheets: 2, matches: 3 },
    { name: "William Saliba", team: "FRA", flag: "🇫🇷", sheets: 2, matches: 3 },
    { name: "Jordan Pickford", team: "ENG", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", sheets: 2, matches: 3 },
    { name: "Gianluigi Donnarumma", team: "ITA", flag: "🇮🇹", sheets: 1, matches: 3 },
    { name: "Matt Turner", team: "USA", flag: "🇺🇸", sheets: 1, matches: 3 }
  ]
};

// Fixtures schedule of 2026 World Cup matches.
// Stadium timezone kickoff time is calculated, and standard ISO UTC string is used.
// Statuses: 'Finished', 'Live', 'Upcoming'
const INITIAL_MATCHES = [
  {
    id: 101,
    homeTeam: "USA",
    awayTeam: "MEX",
    kickoffTime: "2026-06-15T23:00:00Z", // 7:00 PM New York Time
    stadiumId: 1,
    status: "Finished",
    round: "Group Stage (Group A)",
    group: "A",
    details: {
      homeScore: 2,
      awayScore: 1,
      scorers: [
        { team: "USA", player: "C. Pulisic", time: "18'", assist: "W. McKennie" },
        { team: "USA", player: "F. Balogun", time: "55'", assist: "C. Pulisic" },
        { team: "MEX", player: "S. Giménez", time: "78'", assist: "L. Chávez" }
      ],
      stats: {
        possession: { home: 54, away: 46 },
        xG: { home: 1.84, away: 1.12 },
        shots: { home: 14, away: 10 },
        shotsOnTarget: { home: 6, away: 3 },
        corners: { home: 5, away: 4 },
        fouls: { home: 12, away: 16 },
        yellowCards: { home: 1, away: 3 },
        redCards: { home: 0, away: 0 },
        passAccuracy: { home: 86, away: 81 }
      },
      manOfTheMatch: {
        name: "Christian Pulisic",
        team: "USA",
        flag: "🇺🇸",
        rating: 8.8,
        stats: "1 Goal, 1 Assist, 4 Key Passes, 85% Pass Accuracy",
        reason: "Led the American offense with a phenomenal display on the wing, scoring the opening goal and providing a perfect cross for Balogun's second-half winner.",
        image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=400&h=400&q=80"
      }
    }
  },
  {
    id: 102,
    homeTeam: "ARG",
    awayTeam: "FRA",
    kickoffTime: "2026-06-16T18:00:00Z", // 2:00 PM Dallas Time
    stadiumId: 8,
    status: "Finished",
    round: "Group Stage (Group B)",
    group: "B",
    details: {
      homeScore: 3,
      awayScore: 3,
      penaltyResult: "Argentina won 4-2 on penalties",
      scorers: [
        { team: "ARG", player: "L. Messi", time: "23' (P)", assist: null },
        { team: "ARG", player: "L. Martínez", time: "36'", assist: "E. Fernández" },
        { team: "FRA", player: "K. Mbappé", time: "80' (P)", assist: null },
        { team: "FRA", player: "K. Mbappé", time: "81'", assist: "A. Griezmann" },
        { team: "ARG", player: "L. Messi", time: "108'", assist: null },
        { team: "FRA", player: "K. Mbappé", time: "118' (P)", assist: null }
      ],
      stats: {
        possession: { home: 48, away: 52 },
        xG: { home: 2.75, away: 3.10 },
        shots: { home: 18, away: 21 },
        shotsOnTarget: { home: 9, away: 10 },
        corners: { home: 6, away: 8 },
        fouls: { home: 14, away: 15 },
        yellowCards: { home: 3, away: 2 },
        redCards: { home: 0, away: 0 },
        passAccuracy: { home: 84, away: 85 }
      },
      manOfTheMatch: {
        name: "Kylian Mbappé",
        team: "FRA",
        flag: "🇫🇷",
        rating: 9.6,
        stats: "3 Goals, 7 Shots On Target, 5 Dribbles Completed",
        reason: "Scored a stunning hat-trick to rescue France twice in the match, converting high-pressure penalties and scoring a sublime volley.",
        image: "https://images.unsplash.com/photo-1540747737956-3787293ac267?auto=format&fit=crop&w=400&h=400&q=80"
      }
    }
  },
  {
    id: 103,
    homeTeam: "CAN",
    awayTeam: "BRA",
    kickoffTime: "2026-06-14T02:00:00Z", // 7:00 PM Vancouver Time (June 13 Local)
    stadiumId: 4,
    status: "Live", // Simulator will drive this in real-time
    round: "Group Stage (Group C)",
    group: "C",
    details: {
      homeScore: 1,
      awayScore: 2,
      time: "65'",
      timeline: [
        { type: "goal", team: "BRA", player: "Vinícius Júnior", time: "12'", assist: "Lucas Paquetá" },
        { type: "goal", team: "CAN", player: "J. David", time: "38'", assist: "A. Davies" },
        { type: "goal", team: "BRA", player: "Rodrygo", time: "55'", assist: "Vinícius Júnior" },
        { type: "yellow", team: "CAN", player: "S. Eustáquio", time: "60'" }
      ],
      stats: {
        possession: { home: 42, away: 58 },
        xG: { home: 0.85, away: 1.45 },
        shots: { home: 6, away: 12 },
        shotsOnTarget: { home: 2, away: 6 },
        corners: { home: 3, away: 7 },
        fouls: { home: 9, away: 6 },
        yellowCards: { home: 1, away: 0 },
        redCards: { home: 0, away: 0 }
      }
    }
  },
  {
    id: 104,
    homeTeam: "ESP",
    awayTeam: "GER",
    kickoffTime: "2026-06-13T19:00:00Z", // Currently running Live Match (adjust to user's close timing)
    stadiumId: 2,
    status: "Live",
    round: "Group Stage (Group D)",
    group: "D",
    details: {
      homeScore: 0,
      awayScore: 0,
      time: "24'",
      timeline: [
        { type: "yellow", team: "GER", player: "A. Rüdiger", time: "15'" }
      ],
      stats: {
        possession: { home: 60, away: 40 },
        xG: { home: 0.22, away: 0.15 },
        shots: { home: 3, away: 1 },
        shotsOnTarget: { home: 1, away: 0 },
        corners: { home: 2, away: 0 },
        fouls: { home: 3, away: 5 },
        yellowCards: { home: 0, away: 1 },
        redCards: { home: 0, away: 0 }
      }
    }
  },
  {
    id: 105,
    homeTeam: "ENG",
    awayTeam: "ITA",
    kickoffTime: "2026-06-14T15:00:00Z",
    stadiumId: 3,
    status: "Upcoming",
    round: "Group Stage (Group C)",
    group: "C",
    details: null
  },
  {
    id: 106,
    homeTeam: "POR",
    awayTeam: "MAR",
    kickoffTime: "2026-06-14T20:00:00Z",
    stadiumId: 5,
    status: "Upcoming",
    round: "Group Stage (Group E)",
    group: "E",
    details: null
  },
  {
    id: 107,
    homeTeam: "JPN",
    awayTeam: "USA",
    kickoffTime: "2026-06-15T01:00:00Z",
    stadiumId: 6,
    status: "Upcoming",
    round: "Group Stage (Group A)",
    group: "A",
    details: null
  },
  {
    id: 108,
    homeTeam: "FRA",
    awayTeam: "MEX",
    kickoffTime: "2026-06-15T18:00:00Z",
    stadiumId: 7,
    status: "Upcoming",
    round: "Group Stage (Group B)",
    group: "B",
    details: null
  },
  {
    id: 109,
    homeTeam: "ARG",
    awayTeam: "CAN",
    kickoffTime: "2026-06-16T22:00:00Z",
    stadiumId: 1,
    status: "Upcoming",
    round: "Group Stage (Group B)",
    group: "B",
    details: null
  },
  {
    id: 110,
    homeTeam: "BRA",
    awayTeam: "ESP",
    kickoffTime: "2026-06-17T17:00:00Z",
    stadiumId: 2,
    status: "Upcoming",
    round: "Group Stage (Group C)",
    group: "C",
    details: null
  },
  {
    id: 111,
    homeTeam: "GER",
    awayTeam: "ITA",
    kickoffTime: "2026-06-17T21:00:00Z",
    stadiumId: 3,
    status: "Upcoming",
    round: "Group Stage (Group D)",
    group: "D",
    details: null
  },
  {
    id: 112,
    homeTeam: "POR",
    awayTeam: "JPN",
    kickoffTime: "2026-06-18T00:00:00Z",
    stadiumId: 4,
    status: "Upcoming",
    round: "Group Stage (Group E)",
    group: "E",
    details: null
  },
  {
    id: 201,
    homeTeam: "TBD Group A 1st",
    awayTeam: "TBD Group B 2nd",
    kickoffTime: "2026-06-25T18:00:00Z",
    stadiumId: 1,
    status: "Upcoming",
    round: "Round of 32",
    group: "Knockout Stage",
    details: null
  },
  {
    id: 202,
    homeTeam: "TBD Group C 1st",
    awayTeam: "TBD Group D 2nd",
    kickoffTime: "2026-06-26T21:00:00Z",
    stadiumId: 8,
    status: "Upcoming",
    round: "Round of 32",
    group: "Knockout Stage",
    details: null
  },
  {
    id: 301,
    homeTeam: "TBD Quarterfinalist 1",
    awayTeam: "TBD Quarterfinalist 2",
    kickoffTime: "2026-07-02T19:00:00Z",
    stadiumId: 3,
    status: "Upcoming",
    round: "Quarterfinals",
    group: "Knockout Stage",
    details: null
  },
  {
    id: 401,
    homeTeam: "TBD Semifinalist 1",
    awayTeam: "TBD Semifinalist 2",
    kickoffTime: "2026-07-08T20:00:00Z",
    stadiumId: 8,
    status: "Upcoming",
    round: "Semifinals",
    group: "Knockout Stage",
    details: null
  },
  {
    id: 501,
    homeTeam: "TBD Finalist 1",
    awayTeam: "TBD Finalist 2",
    kickoffTime: "2026-07-19T19:00:00Z",
    stadiumId: 1,
    status: "Upcoming",
    round: "World Cup Final",
    group: "Knockout Stage",
    details: null
  }
];
