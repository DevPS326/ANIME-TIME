import fetch from 'node-fetch';

const JIKAN_API_BASE = 'https://api.jikan.moe/v4';

interface JikanAnime {
  mal_id: number;
  title: string;
  images: {
    jpg?: { image_url: string };
    webp?: { image_url: string };
  };
  duration?: string;
  type?: string;
  score?: number;
  episodes?: number;
}

interface JikanResponse {
  data: JikanAnime[];
}

export const searchAnime = async (query: string) => {
  const response = await fetch(`${JIKAN_API_BASE}/anime?q=${encodeURIComponent(query)}&limit=20`);
  const data = await response.json() as JikanResponse;
  
  // Transform the data to match the expected format
  return {
    animes: data.data?.map((anime: JikanAnime) => ({
      id: anime.mal_id.toString(),
      name: anime.title,
      poster: anime.images?.jpg?.image_url || anime.images?.webp?.image_url || '',
      duration: anime.duration || 'Unknown',
      type: anime.type || 'Unknown',
      rating: anime.score?.toString() || 'N/A',
      episodes: {
        sub: anime.episodes || 0,
        dub: 0
      }
    })) || []
  };
};

interface JikanAnimeDetail {
  mal_id: number;
  title: string;
  images: {
    jpg?: { image_url: string };
    webp?: { image_url: string };
  };
  duration?: string;
  type?: string;
  score?: number;
  episodes?: number;
  synopsis?: string;
  genres?: Array<{ name: string }>;
  studios?: Array<{ name: string }>;
  year?: number;
}

interface JikanDetailResponse {
  data: JikanAnimeDetail;
}

export const getAnimeDetails = async (id: string) => {
  const response = await fetch(`${JIKAN_API_BASE}/anime/${id}`);
  const data = await response.json() as JikanDetailResponse;
  
  // Transform the data to match the expected format
  return {
    anime: {
      id: data.data?.mal_id?.toString() || id,
      name: data.data?.title || 'Unknown',
      poster: data.data?.images?.jpg?.image_url || data.data?.images?.webp?.image_url || '',
      duration: data.data?.duration || 'Unknown',
      type: data.data?.type || 'Unknown',
      rating: data.data?.score?.toString() || 'N/A',
      episodes: {
        sub: data.data?.episodes || 0,
        dub: 0
      },
      synopsis: data.data?.synopsis || '',
      genres: data.data?.genres?.map((g) => g.name) || [],
      studios: data.data?.studios?.map((s) => s.name) || [],
      year: data.data?.year || null
    }
  };
};

export const getAnimeEpisodes = async (id: string) => {
  // Jikan API doesn't provide episode details, so we'll return a placeholder
  return {
    episodes: []
  };
};
