import { ReactNode } from "react";

interface CategoryCardProps {
  icon: ReactNode;
  label: string;
  count: number;
}

const CategoryCard = ({ icon, label, count }: CategoryCardProps) => {
  return (
    <button className="group flex flex-col items-center gap-3 rounded-xl border border-border bg-secondary/50 p-6 transition-all duration-300 hover:border-primary/40 hover:bg-secondary hover:glow-gold">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
        {icon}
      </div>
      <span className="font-display text-sm font-semibold text-foreground">{label}</span>
      <span className="text-xs text-muted-foreground">{count} reviews</span>
    </button>
  );
};

export default CategoryCard;
