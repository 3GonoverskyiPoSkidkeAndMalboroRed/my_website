export interface SpotifyPlaylist {
  title: string;
  description?: string;
  /** Полная ссылка Spotify, spotify:playlist:ID или ID плейлиста. */
  url: string;
}

export const playlists: SpotifyPlaylist[] = [
  // Добавьте свои плейлисты. Официальный embed работает без API-ключа.
  // {
  //   title: "RUNNERS CLUB",
  //   description: "Музыка для длинных забегов.",
  //   url: "https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M",
  // },
];
