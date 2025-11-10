import { TeacherCard } from '../cards/TeacherCard';
import { Button } from '../ui/Button';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import imgClassCard from "figma:asset/e40f127abdd64ad8e4169c63af12a6f8cdad8cba.png";
import imgClassCard1 from "figma:asset/a5d61c379e6d7892c830ad2538a71a4700a891ea.png";
import imgClassCard2 from "figma:asset/89081511ffa1ae2059a8eb867f3525f456f4b42f.png";

export function TeachersSection() {
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation({ triggerOnce: true });
  const { elementRef: gridRef, isVisible: gridVisible } = useScrollAnimation({ triggerOnce: true, rootMargin: '0px 0px -100px 0px' });
  const { elementRef: buttonRef, isVisible: buttonVisible } = useScrollAnimation({ triggerOnce: true });

  const teachers = [
    {
      name: 'bianca melas',
      title: 'hatha instructor',
      image: imgClassCard,
    },
    {
      name: 'ashley gavin',
      title: 'chakra instructor',
      image: imgClassCard1,
    },
    {
      name: 'todd mark',
      title: 'yoga instructor',
      image: imgClassCard2,
    },
  ];

  return (
    <section className="bg-white py-12 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div 
          ref={headerRef}
          className={`text-center mb-8 lg:mb-12 scroll-fade-down ${headerVisible ? 'visible' : ''}`}
        >
          <h2 className="capitalize font-['Poppins'] font-bold text-[32px] lg:text-[40px] text-black">
            meet our teachers
          </h2>
        </div>

        {/* Teachers Grid */}
        <div 
          ref={gridRef}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-8 lg:mb-12 ${gridVisible ? 'visible' : ''}`}
        >
          {teachers.map((teacher, index) => (
            <div
              key={index}
              className={`scroll-scale ${gridVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              <TeacherCard
                name={teacher.name}
                title={teacher.title}
                image={teacher.image}
              />
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div 
          ref={buttonRef}
          className={`text-center scroll-fade-up ${buttonVisible ? 'visible' : ''}`}
        >
          <Button size="md" className="transition-all duration-300 hover:scale-105 hover:shadow-[0px_4px_12px_0px_rgba(255,111,89,0.4)]">
            view all
          </Button>
        </div>
      </div>
    </section>
  );
}
