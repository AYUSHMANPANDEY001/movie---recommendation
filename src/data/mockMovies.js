/**
 * Mock movie data for CineMatch — Movie Recommendation System.
 * Contains 20 movies with comprehensive metadata including
 * poster URLs (from TMDb-style placeholders), ratings, genres,
 * descriptions, cast, and release years.
 */

export const genres = [
  'All',
  'Action',
  'Sci-Fi',
  'Drama',
  'Comedy',
  'Thriller',
  'Horror',
  'Animation',
  'Romance',
  'Adventure',
  'Fantasy',
];

export const mockMovies = [
  {
    id: 1,
    title: 'Blade Runner 2049',
    poster: 'https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg',
    rating: 8.0,
    genre: ['Sci-Fi', 'Drama', 'Thriller'],
    year: 2017,
    description:
      'Young Blade Runner K\'s discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard, who has been missing for thirty years.',
    cast: ['Ryan Gosling', 'Harrison Ford', 'Ana de Armas', 'Jared Leto'],
    director: 'Denis Villeneuve',
    runtime: '2h 44m',
    trending: true,
  },
  {
    id: 2,
    title: 'The Dark Knight',
    poster: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911BTUgMe1H3PJj.jpg',
    rating: 9.0,
    genre: ['Action', 'Drama', 'Thriller'],
    year: 2008,
    description:
      'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart', 'Michael Caine'],
    director: 'Christopher Nolan',
    runtime: '2h 32m',
    trending: true,
  },
  {
    id: 3,
    title: 'Inception',
    poster: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg',
    rating: 8.8,
    genre: ['Sci-Fi', 'Action', 'Thriller'],
    year: 2010,
    description:
      'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    cast: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Elliot Page', 'Tom Hardy'],
    director: 'Christopher Nolan',
    runtime: '2h 28m',
    trending: true,
  },
  {
    id: 4,
    title: 'Parasite',
    poster: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
    rating: 8.5,
    genre: ['Drama', 'Thriller', 'Comedy'],
    year: 2019,
    description:
      'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
    cast: ['Song Kang-ho', 'Lee Sun-kyun', 'Cho Yeo-jeong', 'Choi Woo-shik'],
    director: 'Bong Joon-ho',
    runtime: '2h 12m',
    trending: true,
  },
  {
    id: 5,
    title: 'Interstellar',
    poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    rating: 8.7,
    genre: ['Sci-Fi', 'Drama', 'Adventure'],
    year: 2014,
    description:
      'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    cast: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain', 'Michael Caine'],
    director: 'Christopher Nolan',
    runtime: '2h 49m',
    trending: true,
  },
  {
    id: 6,
    title: 'Spider-Man: Across the Spider-Verse',
    poster: 'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg',
    rating: 8.7,
    genre: ['Animation', 'Action', 'Adventure'],
    year: 2023,
    description:
      'Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.',
    cast: ['Shameik Moore', 'Hailee Steinfeld', 'Oscar Isaac', 'Jake Johnson'],
    director: 'Joaquim Dos Santos',
    runtime: '2h 20m',
    trending: true,
  },
  {
    id: 7,
    title: 'The Shawshank Redemption',
    poster: 'https://image.tmdb.org/t/p/w500/9cjIGRQL8ousYMh6K0HALA5sx5y.jpg',
    rating: 9.3,
    genre: ['Drama'],
    year: 1994,
    description:
      'Over the course of several years, two convicts form a friendship, seeking consolation and, eventually, redemption through basic compassion.',
    cast: ['Tim Robbins', 'Morgan Freeman', 'Bob Gunton', 'William Sadler'],
    director: 'Frank Darabont',
    runtime: '2h 22m',
    trending: false,
  },
  {
    id: 8,
    title: 'Dune: Part Two',
    poster: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
    rating: 8.5,
    genre: ['Sci-Fi', 'Adventure', 'Drama'],
    year: 2024,
    description:
      'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
    cast: ['Timothée Chalamet', 'Zendaya', 'Austin Butler', 'Florence Pugh'],
    director: 'Denis Villeneuve',
    runtime: '2h 46m',
    trending: true,
  },
  {
    id: 9,
    title: 'Everything Everywhere All at Once',
    poster: 'https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg',
    rating: 8.0,
    genre: ['Action', 'Comedy', 'Sci-Fi'],
    year: 2022,
    description:
      'An aging Chinese immigrant is swept up in an insane adventure, where she alone can save the world by exploring other universes connecting with the lives she could have led.',
    cast: ['Michelle Yeoh', 'Stephanie Hsu', 'Ke Huy Quan', 'Jamie Lee Curtis'],
    director: 'Daniel Kwan',
    runtime: '2h 19m',
    trending: true,
  },
  {
    id: 10,
    title: 'The Grand Budapest Hotel',
    poster: 'https://image.tmdb.org/t/p/w500/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg',
    rating: 8.1,
    genre: ['Comedy', 'Drama', 'Adventure'],
    year: 2014,
    description:
      'A writer encounters the owner of an aging high-class hotel, who tells him of his early years serving as a lobby boy in the hotel\'s golden years.',
    cast: ['Ralph Fiennes', 'F. Murray Abraham', 'Tony Revolori', 'Saoirse Ronan'],
    director: 'Wes Anderson',
    runtime: '1h 40m',
    trending: false,
  },
  {
    id: 11,
    title: 'Get Out',
    poster: 'https://image.tmdb.org/t/p/w500/tFXcEccSQMf3zy7uCiqQhn5II3p.jpg',
    rating: 7.7,
    genre: ['Horror', 'Thriller'],
    year: 2017,
    description:
      'A young African-American visits his white girlfriend\'s parents for the weekend, where his simmering uneasiness about their reception of him eventually reaches a boiling point.',
    cast: ['Daniel Kaluuya', 'Allison Williams', 'Bradley Whitford', 'Catherine Keener'],
    director: 'Jordan Peele',
    runtime: '1h 44m',
    trending: false,
  },
  {
    id: 12,
    title: 'La La Land',
    poster: 'https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg',
    rating: 8.0,
    genre: ['Romance', 'Drama', 'Comedy'],
    year: 2016,
    description:
      'While navigating their careers in Los Angeles, a pianist and an actress fall in love while attempting to reconcile their aspirations for the future.',
    cast: ['Ryan Gosling', 'Emma Stone', 'John Legend', 'Rosemarie DeWitt'],
    director: 'Damien Chazelle',
    runtime: '2h 8m',
    trending: false,
  },
  {
    id: 13,
    title: 'Mad Max: Fury Road',
    poster: 'https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg',
    rating: 8.1,
    genre: ['Action', 'Adventure', 'Sci-Fi'],
    year: 2015,
    description:
      'In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search for her homeland with the aid of a group of female prisoners, a psychotic worshiper, and a drifter named Max.',
    cast: ['Tom Hardy', 'Charlize Theron', 'Nicholas Hoult', 'Hugh Keays-Byrne'],
    director: 'George Miller',
    runtime: '2h',
    trending: false,
  },
  {
    id: 14,
    title: 'Spirited Away',
    poster: 'https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg',
    rating: 8.6,
    genre: ['Animation', 'Fantasy', 'Adventure'],
    year: 2001,
    description:
      'During her family\'s move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts.',
    cast: ['Rumi Hiiragi', 'Miyu Irino', 'Mari Natsuki', 'Takashi Naitō'],
    director: 'Hayao Miyazaki',
    runtime: '2h 5m',
    trending: false,
  },
  {
    id: 15,
    title: 'The Silence of the Lambs',
    poster: 'https://image.tmdb.org/t/p/w500/uS9m8OBk1RVfUPbegaPKgoiKkGP.jpg',
    rating: 8.6,
    genre: ['Thriller', 'Horror', 'Drama'],
    year: 1991,
    description:
      'A young F.B.I. cadet must receive the help of an incarcerated and manipulative cannibal killer to help catch another serial killer.',
    cast: ['Jodie Foster', 'Anthony Hopkins', 'Scott Glenn', 'Ted Levine'],
    director: 'Jonathan Demme',
    runtime: '1h 58m',
    trending: false,
  },
  {
    id: 16,
    title: 'Oppenheimer',
    poster: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
    rating: 8.3,
    genre: ['Drama', 'Thriller'],
    year: 2023,
    description:
      'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.',
    cast: ['Cillian Murphy', 'Emily Blunt', 'Matt Damon', 'Robert Downey Jr.'],
    director: 'Christopher Nolan',
    runtime: '3h',
    trending: true,
  },
  {
    id: 17,
    title: 'Your Name',
    poster: 'https://image.tmdb.org/t/p/w500/q719jXXEhI1zeyKtia1BdKIzW17.jpg',
    rating: 8.4,
    genre: ['Animation', 'Romance', 'Fantasy'],
    year: 2016,
    description:
      'Two strangers find themselves linked in a bizarre way. When a connection forms, will distance be the only thing to keep them apart?',
    cast: ['Ryûnosuke Kamiki', 'Mone Kamishiraishi', 'Ryō Narita'],
    director: 'Makoto Shinkai',
    runtime: '1h 46m',
    trending: false,
  },
  {
    id: 18,
    title: 'The Matrix',
    poster: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
    rating: 8.7,
    genre: ['Sci-Fi', 'Action'],
    year: 1999,
    description:
      'When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth — the life he knows is the elaborate deception of an evil cyber-intelligence.',
    cast: ['Keanu Reeves', 'Laurence Fishburne', 'Carrie-Anne Moss', 'Hugo Weaving'],
    director: 'The Wachowskis',
    runtime: '2h 16m',
    trending: false,
  },
  {
    id: 19,
    title: 'Whiplash',
    poster: 'https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedos.jpg',
    rating: 8.5,
    genre: ['Drama'],
    year: 2014,
    description:
      'A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by an instructor who will stop at nothing to realize a student\'s potential.',
    cast: ['Miles Teller', 'J.K. Simmons', 'Melissa Benoist', 'Paul Reiser'],
    director: 'Damien Chazelle',
    runtime: '1h 47m',
    trending: false,
  },
  {
    id: 20,
    title: 'Joker',
    poster: 'https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg',
    rating: 8.4,
    genre: ['Drama', 'Thriller'],
    year: 2019,
    description:
      'During the 1980s, a failed stand-up comedian is driven insane and turns to a life of crime and chaos in Gotham City while becoming an infamous criminal figure.',
    cast: ['Joaquin Phoenix', 'Robert De Niro', 'Zazie Beetz', 'Frances Conroy'],
    director: 'Todd Phillips',
    runtime: '2h 2m',
    trending: false,
  },
];

/**
 * Simulates an API call to fetch movies.
 * In production, this would be replaced with actual API calls.
 * @param {number} delay - Simulated network delay in ms
 * @returns {Promise<Array>} Array of movie objects
 */
export const fetchMovies = (delay = 800) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve([...mockMovies]), delay);
  });
};

/**
 * Simulates fetching recommended movies based on a selected movie.
 * Matches movies that share at least one genre with the selected movie.
 * @param {object} movie - The selected movie object
 * @param {number} delay - Simulated network delay in ms
 * @returns {Promise<Array>} Array of recommended movie objects
 */
export const fetchRecommendations = (movie, delay = 600) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const recommendations = mockMovies.filter(
        (m) =>
          m.id !== movie.id &&
          m.genre.some((g) => movie.genre.includes(g))
      );
      // Shuffle and return top 8
      const shuffled = recommendations.sort(() => 0.5 - Math.random());
      resolve(shuffled.slice(0, 8));
    }, delay);
  });
};
