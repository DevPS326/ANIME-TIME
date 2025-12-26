import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AnimeCard from "@/components/AnimeCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";

interface Anime {
  id: string;
  name: string;
  poster: string;
  duration: string;
  type: string;
  rating: string;
  episodes: {
    sub: number;
    dub: number;
  };
}

const fetchTopAnime = async (): Promise<Anime[]> => {
  const response = await fetch("http://localhost:3001/api/anime/search?query=");
  if (!response.ok) throw new Error("Failed to fetch anime");
  const data = await response.json();
  return data.animes;
};

const searchAnime = async (query: string): Promise<Anime[]> => {
  if (!query) return [];
  const response = await fetch(`http://localhost:3001/api/anime/search?query=${encodeURIComponent(query)}`);
  if (!response.ok) throw new Error("Failed to search anime");
  const data = await response.json();
  return data.animes;
};

const Index = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
  const { toast } = useToast();

  const { data: topAnime, isLoading: isLoadingTop } = useQuery({
    queryKey: ["topAnime"],
    queryFn: fetchTopAnime,
    staleTime: 1000 * 60 * 5,
  });

  const { data: searchResults, isLoading: isSearching } = useQuery({
    queryKey: ["searchAnime", searchQuery],
    queryFn: () => searchAnime(searchQuery),
    enabled: searchQuery.length > 0,
    staleTime: 1000 * 60 * 5,
  });

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setSearchParams({ search: query });
  };

  const displayAnime = searchQuery ? searchResults : topAnime;
  const isLoading = searchQuery ? isSearching : isLoadingTop;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-4 flex justify-center">
        <img src="/favicon.ico" alt="AnimeTime Logo" className="h-36 w-36" />
      </div>
      <Navbar onSearch={handleSearch} />
      
      {!searchQuery && <Hero />}
      
      <main className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">
            {searchQuery ? `Search Results for "${searchQuery}"` : "Top Anime"}
          </h2>
          <p className="text-muted-foreground">
            {searchQuery ? "Find your next favorite" : "Most popular anime of all time"}
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="aspect-[2/3] w-full rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            ))}
          </div>
        ) : displayAnime && displayAnime.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 animate-fade-in">
            {displayAnime.map((anime) => (
              <AnimeCard
                key={anime.id}
                id={anime.id}
                title={anime.name}
                image={anime.poster}
                score={0} // The new API does not provide a score
                episodes={anime.episodes.sub}
                status={anime.type}
                year={0} // The new API does not provide a year
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No anime found. Try a different search.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
