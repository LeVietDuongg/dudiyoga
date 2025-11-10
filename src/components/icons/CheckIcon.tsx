import svgPaths from "../../imports/svg-l45nzmcjn3";

interface CheckIconProps {
  className?: string;
  color?: string;
}

export function CheckIcon({ className = "size-[21px]", color = "black" }: CheckIconProps) {
  return (
    <div className={className}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 21">
        <g>
          <path d={svgPaths.pb1b8540} fill={color} />
        </g>
      </svg>
    </div>
  );
}
