export interface SpotifyPlaylist {
  title: string;
  description?: string;
  /** Полная ссылка Spotify, spotify:playlist:ID / spotify:track:ID или чистый ID плейлиста. */
  url: string;
}

// Публичные треки для демонстрации. Замените их на свои треки или плейлисты.
export const playlists: SpotifyPlaylist[] = [
  {
    title: "To Forever - Moonbeam Remix",
    description: "Откуда тут трахающиеся бегемоты",
    url: "https://open.spotify.com/track/1PpKg6ab9MJQP1kGZtNMTH?si=e207583a90f04904",
  },
  {
    title: "Stab The Voice - Snow Strippers",
    description: "Embrace Western Сivilization #ONZE",
    url: "https://open.spotify.com/track/1kQbwHWgUJcrL8qV9ZVLzP?si=ea6938c7259349fe",
  },
  {
    title: "Skullcrush - SALEM",
    description: "А ты разбила папину машину",
    url: "https://open.spotify.com/track/4WiRI2Xp9Fq7zjM1buFC3k?si=6626ef5ae4904a7a",
  },
];
