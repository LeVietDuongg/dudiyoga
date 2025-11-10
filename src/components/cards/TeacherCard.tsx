interface TeacherCardProps {
  name: string;
  title: string;
  image: string;
}

export function TeacherCard({ name, title, image }: TeacherCardProps) {
  return (
    <div className="group">
      <div className="relative h-[350px] sm:h-[400px] lg:h-[445px] rounded-[10px] overflow-hidden mb-4">
        <img
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          src={image}
        />
      </div>
      <div className="text-center space-y-1">
        <h3 className="capitalize font-['Poppins'] font-bold text-[20px] lg:text-[25px] text-black">
          {name}
        </h3>
        <p className="capitalize font-['Roboto'] font-light text-[16px] lg:text-[20px] text-black">
          {title}
        </p>
      </div>
    </div>
  );
}
