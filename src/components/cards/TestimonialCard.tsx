import { StarIcon } from '../icons/StarIcon';

interface TestimonialCardProps {
  quote: string;
  author: {
    name: string;
    image: string;
  };
  rating: number;
}

export function TestimonialCard({ quote, author, rating }: TestimonialCardProps) {
  return (
    <div className="relative px-4 lg:px-0">
      {/* Quote Marks */}
      <div className="absolute -top-8 left-4 lg:left-8 font-['Poppins'] text-[#dedede] text-[100px] lg:text-[200px] leading-none">
        ❝
      </div>
      <div className="absolute -bottom-4 right-4 lg:right-8 font-['Poppins'] text-[#dedede] text-[100px] lg:text-[200px] leading-none rotate-180">
        ❝
      </div>

      {/* Card Content */}
      <div className="bg-white rounded-[20px] lg:rounded-[30px] p-6 lg:p-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-8">
          {/* Author Image */}
          <div className="flex-shrink-0">
            <div className="size-[120px] lg:size-[189px] rounded-full overflow-hidden">
              <img
                alt={author.name}
                className="w-full h-full object-cover"
                src={author.image}
              />
            </div>
          </div>

          {/* Quote & Info */}
          <div className="flex-grow text-center lg:text-left">
            <p className="font-['Poppins'] text-[16px] lg:text-[20px] text-[#484646] leading-[1.425] mb-6">
              {quote}
            </p>

            {/* Rating */}
            <div className="flex justify-center lg:justify-start gap-1 mb-2">
              {[...Array(5)].map((_, index) => (
                <StarIcon key={index} filled={index < rating} />
              ))}
            </div>

            {/* Author Name */}
            <p className="font-['Poppins'] font-bold text-[14px] lg:text-[16px] text-black">
              {author.name}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
