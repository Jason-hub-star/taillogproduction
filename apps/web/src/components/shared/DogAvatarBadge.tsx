import { cn } from "@/lib/utils";

interface DogAvatarBadgeProps {
  name: string;
  imageUrl?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: "h-8 w-8 text-caption",
  md: "h-12 w-12 text-body",
  lg: "h-16 w-16 text-title-2",
} as const;

export function DogAvatarBadge({
  name,
  imageUrl,
  size = "md",
  className,
}: DogAvatarBadgeProps) {
  const initial = name.charAt(0).toUpperCase();

  return (
    <div
      className={cn(
        "relative flex items-center justify-center rounded-full bg-accent-soft font-heading font-bold text-accent-strong overflow-hidden",
        sizeMap[size],
        className,
      )}
      aria-label={`${name} 아바타`}
    >
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={name}
          className="h-full w-full object-cover"
        />
      ) : (
        <span>{initial}</span>
      )}
    </div>
  );
}
