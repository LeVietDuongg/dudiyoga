import imgEllipse9 from "../../imports/Yoga2.tsx";

interface BlogCardProps {
  title: string;
  category: string;
  excerpt: string;
  image?: string;
  author: {
    name: string;
    avatar: string;
  };
  date: string;
}

export function BlogCard({ title, category, excerpt, image, author, date }: BlogCardProps) {
  return (
    <div className="group transition-all duration-300 hover-lift cursor-pointer">
      {/* Image - Only render if provided */}
      {image && (
        <div className="h-[200px] sm:h-[250px] lg:h-[278px] rounded-t-[10px] overflow-hidden mb-0 relative">
          <img
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            src={image}
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        </div>
      )}

      {/* Content */}
      <div className={`bg-white ${image ? 'rounded-b-[10px]' : 'rounded-[10px]'} shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] p-4 group-hover:shadow-[0px_8px_16px_0px_rgba(0,0,0,0.3)] transition-shadow duration-300`}>
        {/* Category */}
        <span className="capitalize font-['Poppins'] font-medium text-[10px] text-[#524f4f]">
          {category}
        </span>

        {/* Title */}
        <h3 className="capitalize font-['Poppins'] font-medium text-[16px] lg:text-[18px] text-[#ff6f59] my-2 line-clamp-2 transition-colors duration-300 group-hover:text-[#ff8c69]">
          {title}
        </h3>

        {/* Excerpt */}
        <p className="font-['Poppins'] text-[10px] text-[#524f4f] leading-[1.545] line-clamp-3 mb-4">
          {excerpt}
        </p>

        {/* Author Info */}
        <div className="flex items-center gap-3">
          <div className="size-[36px] rounded-full overflow-hidden flex-shrink-0">
            <img
              alt={author.name}
              className="w-full h-full object-cover"
              src={author.avatar}
            />
          </div>
          <div>
            <p className="capitalize font-['Poppins'] font-medium text-[8px] text-black">
              {author.name}
            </p>
            <p className="capitalize font-['Poppins'] font-medium text-[6px] text-[#524f4f]">
              {date}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
