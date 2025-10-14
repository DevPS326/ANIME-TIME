import { Button } from "@/components/ui/button";
import { Play, TrendingUp } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero opacity-20" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTIiIGhlaWdodD0iNTIiIHZpZXdCb3g9IjAgMCA1MiA1MiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiNhYWEiIGQ9Ik0yNiAzNmM1LjUyMyAwIDEwLTQuNDc3IDEwLTEwUzMxLjUyMyAxNiAyNiAxNnMtMTAgNC40NzctMTAgMTBzNC40NzcgMTAgMTAgMTB6TTI2IDQyYzguMjg0IDAgMTUtNi43MTYgMTUtMTVTMzQuMjg0IDEyIDI2IDEyIDEwIDE4LjcxNiAxMCAyN3M2LjcxNiAxNSAxNSAxNXoiIG9wYWNpdHk9Ii4wNSIvPjwvZz48L3N2Zz4=')] opacity-50" />
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="max-w-3xl mx-auto animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent">
            Discover Your Next
            <br />
            Anime Adventure
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Explore thousands of anime, track your watchlist, and join a vibrant community of fans
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow-primary">
              <Play className="mr-2 h-5 w-5" />
              Start Watching
            </Button>
            <Button size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10">
              <TrendingUp className="mr-2 h-5 w-5" />
              Trending Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
