export function getSpotifyPlaylistId(value: string): string | null {
  const input = value.trim();

  if (/^[A-Za-z0-9]{22}$/.test(input)) {
    return input;
  }

  if (input.startsWith("spotify:playlist:")) {
    const id = input.slice("spotify:playlist:".length);
    return /^[A-Za-z0-9]{22}$/.test(id) ? id : null;
  }

  try {
    const url = new URL(input);
    const match = url.pathname.match(/(?:^|\/)playlist\/([A-Za-z0-9]{22})(?:\/|$)/);

    if (
      (url.hostname === "open.spotify.com" || url.hostname === "play.spotify.com") &&
      match
    ) {
      return match[1];
    }
  } catch {
    return null;
  }

  return null;
}
