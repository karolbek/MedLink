import { Star, StarHalf } from 'lucide-react';

interface RatingStarsProps {
  rating: number;
  size?: number;
  showValue?: boolean;
}

export default function RatingStars({ rating, size = 16, showValue = true }: RatingStarsProps) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.25 && rating - full < 0.85;

  return (
    <span className="inline-flex items-center gap-1">
      <span className="inline-flex text-amber-400">
        {Array.from({ length: full }).map((_, i) => (
          <Star key={i} size={size} fill="currentColor" strokeWidth={0} />
        ))}
        {half && <StarHalf size={size} fill="currentColor" strokeWidth={0} />}
        {Array.from({ length: 5 - full - (half ? 1 : 0) }).map((_, i) => (
          <Star key={`e-${i}`} size={size} className="text-slate-200" fill="currentColor" strokeWidth={0} />
        ))}
      </span>
      {showValue && <span className="text-sm font-semibold text-slate-700">{rating.toFixed(1)}</span>}
    </span>
  );
}
