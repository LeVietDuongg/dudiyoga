import svgPaths from "../../imports/svg-l45nzmcjn3";

interface PlayIconProps {
  className?: string;
}

export function PlayIcon({ className = "size-[48px]" }: PlayIconProps) {
  return (
    <div className={className}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
        <g>
          <g clipPath="url(#clip0_play)">
            <path d={svgPaths.p2f6ff500} fill="white" />
          </g>
          <circle cx="24" cy="24" fill="white" fillOpacity="0.23" r="24" />
        </g>
        <defs>
          <clipPath id="clip0_play">
            <rect fill="white" height="26.25" transform="translate(10.5 10.5)" width="26.25" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}
