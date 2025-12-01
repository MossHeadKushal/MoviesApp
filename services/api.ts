export const TMDB_CONFIG = {
  BASE_URL: "https://api.themoviedb.org/3",
  TOKEN: process.env.EXPO_PUBLIC_TMDB_TOKEN,
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${process.env.EXPO_PUBLIC_TMDB_TOKEN}`,
  },
};


export const fetchMovies = async ({ query }: { query: string }) => {
  const endpoint = query
    ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
    : `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;

  const response = await fetch(endpoint, {
    method: "GET",
    headers: TMDB_CONFIG.headers,
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.log("TMDB ERROR:", errorText);
    throw new Error("Failed to fetch movies");
  }

//   console.log("TOKEN:", process.env.EXPO_PUBLIC_TMDB_TOKEN);
// console.log("HEADERS:", TMDB_CONFIG.headers);


  const data = await response.json();
  return data.results;
};

// const url = 'https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc';
// const options = {
//   method: 'GET',
//   headers: {
//     accept: 'application/json',
//     Authorization: 'Bearer '
//   }
// };

// fetch(url, options)
//   .then(res => res.json())
//   .then(json => console.log(json))
//   .catch(err => console.error(err));