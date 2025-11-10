import svgPaths from "../../imports/svg-l45nzmcjn3";

interface StarIconProps {
  filled?: boolean;
  className?: string;
}

export function StarIcon({ filled = true, className = "size-[24px]" }: StarIconProps) {
  return (
    <div className={className}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g>
          <path d={svgPaths.p27d1c840} fill={filled ? "#FF6F59" : "#D9D9D9"} />
        </g>
      </svg>
    </div>
  );
}
