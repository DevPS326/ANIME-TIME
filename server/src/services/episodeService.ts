import fetch from 'node-fetch';

const API_BASE = process.env.ANIWATCH_API_BASE || 'http://localhost:4000';

const serverWhitelist = ['hd-1', 'hd-2', 'stream-1']; // Example whitelist

export const getEpisodeServers = async (episodeId: string) => {
  const response = await fetch(`${API_BASE}/api/v2/hianime/episode/servers?episodeId=${episodeId}`);
  return response.json();
};

export const getEpisodeSource = async (episodeId: string, server: string, category: string = 'sub') => {
  if (!serverWhitelist.includes(server)) {
    throw new Error('Invalid server');
  }

  const response = await fetch(`${API_BASE}/api/v2/hianime/episode/sources?episodeId=${episodeId}&server=${server}&category=${category}`);
  const data = await response.json() as any;

  const playbackUrl = `/api/proxy/hls?u=${Buffer.from(data.sources[0].url).toString('base64')}`;
  const subtitles = data.subtitles.map((sub: any) => ({
    lang: sub.lang,
    url: `/api/proxy/sub?u=${Buffer.from(sub.url).toString('base64')}`
  }));

  // Store headers for proxying
  // This is a simplified example. In a real application, you would use a more robust caching mechanism.
  (global as any).proxyHeaders = data.headers;

  return { playbackUrl, subtitles };
};
