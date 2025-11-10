import { ClassCard } from '../cards/ClassCard';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import imgClassCard3 from "figma:asset/6b39e18cf17c184f4189a64cb9d86a5487a548a5.png";
import imgClassCard4 from "figma:asset/0e36f0366a7d8f4a44c7e09c8b3c4337f507a09f.png";
import imgClassCard5 from "figma:asset/a82aeef9d89816fb2bdb6b0b2a35374b145c2674.png";

export function ClassesSection() {
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation({ triggerOnce: true });
  const { elementRef: gridRef, isVisible: gridVisible } = useScrollAnimation({ triggerOnce: true, rootMargin: '0px 0px -100px 0px' });

  const classes = [
    {
      title: 'vinyaso flow',
      image: imgClassCard3,
    },
    {
      title: 'hatha yoga',
      image: imgClassCard4,
    },
    {
      title: 'chakras',
      image: imgClassCard5,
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
            classes we offer
          </h2>
        </div>

        {/* Classes Grid */}
        <div 
          ref={gridRef}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 ${gridVisible ? 'visible' : ''}`}
        >
          {classes.map((classItem, index) => (
            <div
              key={index}
              className={`scroll-scale ${gridVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              <ClassCard
                title={classItem.title}
                image={classItem.image}
                onPlay={() => console.log(`Playing ${classItem.title}`)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
