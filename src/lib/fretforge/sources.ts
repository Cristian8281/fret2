export function sourceLinks(title: string, artist: string) {
  const q = encodeURIComponent(`${title} ${artist}`);
  const raw = `${title} ${artist}`;
  return {
    youtube: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${raw} official`)}`,
    spotify: `https://open.spotify.com/search/${q}`,
    apple: `https://music.apple.com/us/search?term=${q}`,
    bandcamp: `https://bandcamp.com/search?q=${q}`,
    soundcloud: `https://soundcloud.com/search?q=${q}`,
    ultimateGuitar: `https://www.ultimate-guitar.com/search.php?search_type=title&value=${q}`,
    songsterr: `https://www.songsterr.com/?pattern=${q}`,
  };
}

export const LISTEN_PLACES = [
  { id: "youtube", label: "YouTube" },
  { id: "spotify", label: "Spotify" },
  { id: "apple", label: "Apple Music" },
  { id: "bandcamp", label: "Bandcamp" },
  { id: "soundcloud", label: "SoundCloud" },
] as const;
