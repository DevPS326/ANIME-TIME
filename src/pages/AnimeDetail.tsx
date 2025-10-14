import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Star, Calendar, Tv, Users, Play, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";

interface AnimeDetail {
  mal_id: number;
  title: string;
  title_english?: string;
  images: {
    jpg: {
      large_image_url: string;
    };
  };
  score: number;
  synopsis: string;
  episodes?: number;
  status: string;
  aired: {
    string: string;
  };
  genres: Array<{ name: string }>;
  studios: Array<{ name: string }>;
  rating?: string;
  year?: number;
}

interface Episode {
  mal_id: number;
  title: string;
  episode: string;
  url: string;
}

const fetchAnimeDetail = async (id: string): Promise<AnimeDetail> => {
  const response = await fetch(`https://api.jikan.moe/v4/anime/${id}`);
  if (!response.ok) throw new Error("Failed to fetch anime details");
  const data = await response.json();
  return data.data;
};

const fetchAnimeEpisodes = async (id: string): Promise<Episode[]> => {
  const response = await fetch(`https://api.jikan.moe/v4/anime/${id}/episodes`);
  if (!response.ok) return [];
  const data = await response.json();
  return data.data || [];
};

const getHiAnimeUrl = (title: string, malId: number, episode?: number) => {
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const baseUrl = `https://hianime.to/watch/${slug}-${malId}`;
  if (episode) {
    return `${baseUrl}?ep=${episode}`;
  }
  return baseUrl;
};

const AnimeDetail = () => {
  const { id } = useParams<{ id: string }>();
  
  const { data: anime, isLoading } = useQuery({
    queryKey: ["anime", id],
    queryFn: () => fetchAnimeDetail(id!),
    enabled: !!id,
  });

  const { data: episodes = [] } = useQuery({
    queryKey: ["episodes", id],
    queryFn: () => fetchAnimeEpisodes(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar onSearch={() => {}} />
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-8 w-32 mb-8" />
          <div className="grid md:grid-cols-3 gap-8">
            <Skeleton className="aspect-[2/3] rounded-lg" />
            <div className="md:col-span-2 space-y-4">
              <Skeleton className="h-12 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-32 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!anime) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar onSearch={() => {}} />
      
      <div className="relative">
        {/* Background Banner */}
        <div className="absolute inset-0 h-96 overflow-hidden">
          <img
            src={anime.images.jpg.large_image_url}
            alt=""
            className="w-full h-full object-cover blur-3xl opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
        </div>

        {/* Content */}
        <div className="relative container mx-auto px-4 py-8">
          <Link to="/">
            <Button variant="ghost" className="mb-6 hover:bg-muted">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Browse
            </Button>
          </Link>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Poster */}
            <div className="animate-fade-in">
              <img
                src={anime.images.jpg.large_image_url}
                alt={anime.title}
                className="w-full rounded-lg shadow-2xl shadow-primary/20"
              />
            </div>

            {/* Details */}
            <div className="md:col-span-2 space-y-6 animate-slide-up">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-2">
                  {anime.title}
                </h1>
                {anime.title_english && anime.title_english !== anime.title && (
                  <p className="text-xl text-muted-foreground mb-4">{anime.title_english}</p>
                )}
                
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <div className="flex items-center gap-2 bg-muted px-4 py-2 rounded-lg">
                    <Star className="h-5 w-5 fill-accent text-accent" />
                    <span className="text-xl font-bold">{anime.score?.toFixed(2) || "N/A"}</span>
                  </div>
                  {anime.episodes && (
                    <Badge variant="secondary" className="text-sm px-3 py-1">
                      <Tv className="h-4 w-4 mr-1" />
                      {anime.episodes} Episodes
                    </Badge>
                  )}
                  <Badge variant="secondary" className="text-sm px-3 py-1 capitalize">
                    {anime.status}
                  </Badge>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {anime.genres.map((genre) => (
                    <Badge key={genre.name} className="bg-primary/20 text-primary border-primary/30">
                      {genre.name}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h2 className="text-xl font-semibold mb-2">Synopsis</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {anime.synopsis || "No synopsis available."}
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 pt-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-5 w-5" />
                    <div>
                      <p className="text-xs text-muted-foreground">Aired</p>
                      <p className="font-medium text-foreground">{anime.aired.string}</p>
                    </div>
                  </div>
                  {anime.studios.length > 0 && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="h-5 w-5" />
                      <div>
                        <p className="text-xs text-muted-foreground">Studio</p>
                        <p className="font-medium text-foreground">{anime.studios[0].name}</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-4 flex gap-3">
                  <Button 
                    size="lg" 
                    className="bg-gradient-hero text-primary-foreground shadow-glow-primary hover:shadow-glow-accent transition-shadow"
                    onClick={() => window.open(getHiAnimeUrl(anime.title, anime.mal_id), '_blank')}
                  >
                    <Play className="mr-2 h-5 w-5" />
                    Watch on HiAnime
                  </Button>
                  <Button size="lg" variant="outline">
                    Add to Watchlist
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Episodes Section */}
          {episodes.length > 0 && (
            <div className="mt-12 animate-slide-up">
              <h2 className="text-2xl font-bold mb-4">Episodes</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {episodes.slice(0, 50).map((episode) => (
                  <Card
                    key={episode.mal_id}
                    className="p-4 hover:bg-accent/20 cursor-pointer transition-all hover:scale-105 group"
                    onClick={() => window.open(getHiAnimeUrl(anime.title, anime.mal_id, parseInt(episode.episode)), '_blank')}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">EP {episode.episode}</span>
                      <ExternalLink className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">{episode.title}</p>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AnimeDetail;
