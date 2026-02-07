interface TeamLogoProps {
  teamCode: string;
  size?: number;
  className?: string;
}

export function TeamLogo({ teamCode, size = 48, className = "" }: TeamLogoProps) {
  const code = teamCode?.toUpperCase() || "";
  const src = `/logos/${code}.svg`;

  return (
    <img
      src={src}
      alt={code}
      width={size}
      height={size}
      className={className}
      data-testid={`img-logo-${code}`}
      onError={(e) => {
        const target = e.currentTarget;
        target.style.display = "none";
        const parent = target.parentElement;
        if (parent && !parent.querySelector(".logo-fallback")) {
          const fallback = document.createElement("div");
          fallback.className = "logo-fallback flex items-center justify-center bg-gray-200 rounded-full text-xs font-bold text-gray-500";
          fallback.style.width = `${size}px`;
          fallback.style.height = `${size}px`;
          fallback.textContent = code.slice(0, 3);
          parent.appendChild(fallback);
        }
      }}
    />
  );
}
