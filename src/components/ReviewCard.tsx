import { Star } from "lucide-react";

interface ReviewCardProps {
  title: string;
  category: string;
  rating: number;
  image: string;
  excerpt: string;
  badge?: string;
}

const ReviewCard = ({ title, category, rating, image, excerpt, badge }: ReviewCardProps) => {
  return (
    <article className="group gradient-card overflow-hidden rounded-lg border border-border transition-all duration-300 hover:border-primary/30 hover:glow-gold">
      <div className="relative aspect-video overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {badge && (
          <span className="absolute left-3 top-3 gradient-gold rounded-full px-3 py-1 text-xs font-semibold text-primary-foreground">
            {badge}
          </span>
        )}
        <span className="absolute right-3 top-3 rounded-full bg-background/80 px-2 py-1 text-xs font-medium text-primary backdrop-blur-sm">
          {category}
        </span>
      </div>
      <div className="p-4">
        <div className="mb-2 flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-3.5 w-3.5 ${
                i < rating ? "fill-primary text-primary" : "text-muted"
              }`}
            />
          ))}
          <span className="ml-1 text-xs text-muted-foreground">{rating}/5</span>
        </div>
        <h3 className="mb-2 font-display text-sm font-semibold leading-tight text-foreground transition-colors group-hover:text-primary">
          {title}
        </h3>
        <p className="text-xs leading-relaxed text-muted-foreground line-clamp-2">
          {excerpt}
        </p>
        <button className="mt-3 text-xs font-semibold text-primary transition-colors hover:text-gold-light">
          Leia mais →
        </button>
      </div>
    </article>
  );
};

export default ReviewCard;
