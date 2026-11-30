export type SpotifyMediaType = "playlist" | "track";

export interface SpotifyEmbed {
  type: SpotifyMediaType;
  id: string;
}

const spotifyIdPattern = /^[A-Za-z0-9]{22}$/;

export function getSpotifyEmbed(value: string): SpotifyEmbed | null {
  const input = value.trim();

  // A bare ID keeps the original playlist-only behaviour.
  if (spotifyIdPattern.test(input)) {
    return { type: "playlist", id: input };
  }

  const uriMatch = input.match(/^spotify:(playlist|track):([A-Za-z0-9]{22})$/);
  if (uriMatch) {
    return { type: uriMatch[1] as SpotifyMediaType, id: uriMatch[2] };
  }

  try {
    const url = new URL(input);
    const match = url.pathname.match(/(?:^|\/)(playlist|track)\/([A-Za-z0-9]{22})(?:\/|$)/);

    if (
      (url.hostname === "open.spotify.com" || url.hostname === "play.spotify.com") &&
      match
    ) {
      return { type: match[1] as SpotifyMediaType, id: match[2] };
    }
  } catch {
    return null;
  }

  return null;
}

export function getSpotifyPlaylistId(value: string): string | null {
  const embed = getSpotifyEmbed(value);
  return embed?.type === "playlist" ? embed.id : null;
}
