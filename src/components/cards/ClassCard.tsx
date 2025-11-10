import { PlayIcon } from '../icons/PlayIcon';

interface ClassCardProps {
  title: string;
  image: string;
  onPlay?: () => void;
}

export function ClassCard({ title, image, onPlay }: ClassCardProps) {
  return (
    <div className="relative group cursor-pointer transition-transform duration-300 hover:scale-[1.02]">
      <div className="h-[300px] sm:h-[400px] lg:h-[445px] rounded-[20px] lg:rounded-[30px] overflow-hidden shadow-[0px_4px_8px_0px_rgba(0,0,0,0.2)] group-hover:shadow-[0px_8px_16px_0px_rgba(0,0,0,0.3)] transition-shadow duration-300">
        <img
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          src={image}
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
      </div>
      
      {/* Play Button */}
      <div 
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 group-hover:scale-125 group-hover:opacity-90 z-10"
        onClick={onPlay}
      >
        <PlayIcon className="size-[40px] sm:size-[48px] drop-shadow-lg" />
      </div>
      
      {/* Title */}
      <h3 className="absolute bottom-6 lg:bottom-8 left-1/2 transform -translate-x-1/2 capitalize font-['Poppins'] font-bold text-[20px] lg:text-[25px] text-white text-center whitespace-nowrap transition-all duration-300 group-hover:scale-105 drop-shadow-lg">
        {title}
      </h3>
    </div>
  );
}
