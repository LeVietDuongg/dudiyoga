import { Button } from '../ui/Button';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import imgRectangle7 from "figma:asset/25196df996ff8c4f29d4f51e89b7fd0056657587.png";

export function AboutSection() {
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation({ triggerOnce: true });
  const { elementRef: imageRef, isVisible: imageVisible } = useScrollAnimation({ triggerOnce: true, rootMargin: '0px 0px -50px 0px' });
  const { elementRef: contentRef, isVisible: contentVisible } = useScrollAnimation({ triggerOnce: true, rootMargin: '0px 0px -50px 0px' });

  return (
    <section className="bg-white py-12 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div 
          ref={headerRef}
          className={`text-center mb-8 lg:mb-12 scroll-fade-down ${headerVisible ? 'visible' : ''}`}
        >
          <h2 className="capitalize font-['Poppins'] font-bold text-[32px] lg:text-[40px] text-black">
            about us
          </h2>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image */}
          <div 
            ref={imageRef}
            className={`order-2 lg:order-1 scroll-fade-left ${imageVisible ? 'visible' : ''}`}
          >
            <div className="h-[300px] sm:h-[400px] lg:h-[443px] rounded-[20px] lg:rounded-[30px] overflow-hidden transition-transform duration-300 hover:scale-105">
              <img
                alt="About Yogify"
                className="w-full h-full object-cover"
                src={imgRectangle7}
              />
            </div>
          </div>

          {/* Text Content */}
          <div 
            ref={contentRef}
            className={`order-1 lg:order-2 space-y-6 scroll-fade-right ${contentVisible ? 'visible' : ''}`}
          >
            <h3 className="capitalize font-['Poppins'] font-bold text-[24px] lg:text-[30px] text-black">
              Welcome to yogify
            </h3>
            <p className="capitalize font-['Poppins'] text-[16px] lg:text-[20px] text-black leading-[1.705]">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quas est pariatur eius sit odio, voluptatum delectus ratione. Exercitationem, eum sit! Lorem ipsum dolor, sit amet consectetur adipisicing elit. Iure illo enim ad cupiditate accusantium consequuntur cumque provident nulla,
            </p>
            <div className="pt-4">
              <Button size="md" className="transition-all duration-300 hover:scale-105 hover:shadow-[0px_4px_12px_0px_rgba(255,111,89,0.4)]">
                learn more
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
