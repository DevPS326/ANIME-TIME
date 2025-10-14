import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";
import { Link } from "react-router-dom";

interface AnimeCardProps {
  id: number;
  title: string;
  image: string;
  score: number;
  episodes?: number;
  status?: string;
}

const AnimeCard = ({ id, title, image, score, episodes, status }: AnimeCardProps) => {
  return (
    <Link to={`/anime/${id}`}>
      <Card className="group relative overflow-hidden bg-card border-border transition-all duration-300 hover:scale-105 hover:shadow-glow-primary cursor-pointer">
        <div className="aspect-[2/3] relative overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <div className="absolute top-2 right-2 flex items-center gap-1 bg-background/90 backdrop-blur-sm px-2 py-1 rounded-md">
            <Star className="h-3 w-3 fill-accent text-accent" />
            <span className="text-xs font-semibold">{score?.toFixed(1) || "N/A"}</span>
          </div>
        </div>
        
        <div className="p-3">
          <h3 className="font-semibold text-sm line-clamp-2 mb-1 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            {episodes && <span>{episodes} eps</span>}
            {status && <span className="capitalize">{status}</span>}
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default AnimeCard;
