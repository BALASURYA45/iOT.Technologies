import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  href?: string;
}

export function BrandLogo({
  variant = "light",
  size = "md",
  href = "/",
}: BrandLogoProps) {
  const isDarkBg = variant === "dark";

  const iconSizes = {
    sm: "h-10 w-10",
    md: "h-12 w-12",
    lg: "h-14 w-14",
  };

  const titleSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  const logoSrc = isDarkBg
    ? "/brand/indotamil-emblem-sm.png"
    : "/brand/indotamil-emblem-light-sm.png";

  const content = (
    <span className="inline-flex items-center gap-3 group select-none">
      <span
        className={`relative shrink-0 ${iconSizes[size]} flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.04]`}
      >
        <Image
          src={logoSrc}
          alt="indO.Tamil Technologies Official Logo"
          width={64}
          height={64}
          className="h-full w-full object-contain"
          priority
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-tight ${titleSizes[size]} ${
            isDarkBg ? "text-white" : "text-[#071B5E]"
          }`}
        >
          indO<span className="text-[#FF8500]">.</span>Tamil
        </span>
        <span
          className={`text-[10px] font-semibold uppercase tracking-[0.22em] mt-1 ${
            isDarkBg ? "text-slate-300" : "text-slate-500"
          }`}
        >
          Technologies
        </span>
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="inline-flex items-center focus-visible:rounded-lg"
      aria-label="indO.Tamil Technologies Home"
    >
      {content}
    </Link>
  );
}
