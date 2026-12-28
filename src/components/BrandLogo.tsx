import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  badge?: string;
  inverted?: boolean;
  className?: string;
}

export const BrandLogo = ({
  size = "md",
  showText = true,
  badge,
  inverted = false,
  className,
}: BrandLogoProps) => {
  const dimensions = {
    sm: "h-8 w-8",
    md: "h-9 w-9",
    lg: "h-14 w-14",
  }[size];

  const textSize = {
    sm: "text-base",
    md: "text-xl",
    lg: "text-2xl",
  }[size];

  const bgFill = inverted ? "#FAF8F2" : "#084C35";
  const strokePrimary = inverted ? "#084C35" : "#FAF8F2";
  const accentGold = inverted ? "#C5922E" : "#E8C170";
  const rimStroke = inverted ? "#084C35" : "#FAF8F2";

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(dimensions, "shrink-0 shadow-sm rounded-[11px]")}
        aria-label="TalentPass Tp"
      >
        {/* Fundo Verde Forte Fortuna (ou Marfim invertido) */}
        <rect width="40" height="40" rx="11" fill={bgFill} />
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="10"
          stroke={rimStroke}
          strokeOpacity="0.16"
          strokeWidth="1"
        />

        {/* Monograma Editorial "T" */}
        <path
          d="M8.6 11.2H22.8"
          stroke={strokePrimary}
          strokeWidth="3.1"
          strokeLinecap="round"
        />
        <path
          d="M15.2 11.2V27.6"
          stroke={strokePrimary}
          strokeWidth="3.1"
          strokeLinecap="round"
        />

        {/* Monograma Entrelaçado "p" */}
        <path
          d="M20.8 16.2V31.2"
          stroke={strokePrimary}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M20.8 18C20.8 16.4 22.8 15.6 25.4 15.6C29.1 15.6 31.6 18 31.6 21.5C31.6 25 29.1 27.4 25.4 27.4C22.8 27.4 20.8 26.6 20.8 25.1"
          stroke={strokePrimary}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Ponto Dourado Fortuna */}
        <circle cx="29.6" cy="11.2" r="2.05" fill={accentGold} />
      </svg>

      {showText && (
        <span className="flex items-baseline gap-1.5 leading-none">
          <span
            className={cn(
              "font-display font-bold tracking-tight",
              textSize,
              inverted ? "text-white" : "text-foreground"
            )}
          >
            talentpass
          </span>
          {badge && (
            <span
              className={cn(
                "font-sans text-xs font-semibold",
                inverted ? "text-emerald-200" : "text-muted-foreground"
              )}
            >
              • {badge}
            </span>
          )}
        </span>
      )}
    </span>
  );
};

export default BrandLogo;
