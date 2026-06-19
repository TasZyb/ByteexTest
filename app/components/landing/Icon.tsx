type IconProps = {
  alt: string;
  className?: string;
  name:
    | "arrow"
    | "car"
    | "cart"
    | "cloud"
    | "def"
    | "leaf"
    | "lightning"
    | "next"
    | "prev"
    | "star"
    | "sun_moon"
    | "water"
    | "wave";
};

export function Icon({ alt, className, name }: IconProps) {
  return (
    <img
      alt={alt}
      className={className}
      src={`/icons/${name}.svg`}
    />
  );
}
