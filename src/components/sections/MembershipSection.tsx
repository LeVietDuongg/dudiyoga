import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import imgYoga from "figma:asset/043da9938f6da3156d3a1c1e78397648c7f2cb18.png";
import imgDocumentary from "figma:asset/5449347d8fb3c63ffac263f058186939e9a45d38.png";
import imgDesktop from "figma:asset/81ca1147099874cc02f2cc763491784daf0b9ccf.png";

export function MembershipSection() {
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation({ triggerOnce: true });
  const { elementRef: gridRef, isVisible: gridVisible } = useScrollAnimation({ triggerOnce: true, rootMargin: '0px 0px -100px 0px' });

  const benefits = [
    {
      icon: imgYoga,
      title: 'Expert teachers',
      description: 'Experience the depth of knowledge from experts across all areas of yoga.',
    },
    {
      icon: imgDocumentary,
      title: 'Expert teachers',
      description: 'Experience the depth of knowledge from experts across all areas of yoga.',
    },
    {
      icon: imgDesktop,
      title: 'Expert teachers',
      description: 'Experience the depth of knowledge from experts across all areas of yoga.',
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
          <h2 className="capitalize font-['Poppins'] font-bold text-[32px] lg:text-[40px] text-[#171616] mb-4">
            membership benefits
          </h2>
          <p className="capitalize font-['Poppins'] text-[14px] lg:text-[16px] text-black">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit.
          </p>
        </div>

        {/* Benefits Grid */}
        <div 
          ref={gridRef}
          className={`grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 ${gridVisible ? 'visible' : ''}`}
        >
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className={`text-center space-y-4 scroll-scale ${gridVisible ? 'visible' : ''} transition-transform duration-300 hover:scale-105`}
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              {/* Icon */}
              <div className="flex justify-center mb-4">
                <div className="relative animate-float" style={{ animationDelay: `${index * 0.3}s` }}>
                  <div className="size-[68px] rounded-full bg-[#0F0F0F]/16 absolute top-3 left-0" />
                  <img
                    src={benefit.icon}
                    alt={benefit.title}
                    className="size-[70px] relative z-10"
                  />
                </div>
              </div>
              
              {/* Title */}
              <h3 className="capitalize font-['Poppins'] font-semibold text-[24px] lg:text-[30px] text-black">
                {benefit.title}
              </h3>
              
              {/* Description */}
              <p className="capitalize font-['Poppins'] text-[16px] lg:text-[20px] text-black leading-[1.275]">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
