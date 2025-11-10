import { BlogCard } from '../cards/BlogCard';
import { Button } from '../ui/Button';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import imgRectangle14 from "figma:asset/9b68fde21a91b00ac1fb40c2ec56010280650bc5.png";
import imgRectangle16 from "figma:asset/04b061580e7a662bdf657511b62743695c27041a.png";
import imgRectangle15 from "figma:asset/1834a69812d44f1179497e56ed45259bb77d6ec1.png";
import imgEllipse9 from "figma:asset/f1039ac1c8de006df6ee8c35527bf3ca0061654f.png";

export function BlogSection() {
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation({ triggerOnce: true });
  const { elementRef: gridRef, isVisible: gridVisible } = useScrollAnimation({ triggerOnce: true, rootMargin: '0px 0px -100px 0px' });
  const { elementRef: buttonRef, isVisible: buttonVisible } = useScrollAnimation({ triggerOnce: true });

  const blogs = [
    {
      title: '3 balancing poses for winter',
      category: 'yoga',
      excerpt: 'I neglect my talents Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts...',
      image: imgRectangle14,
      author: {
        name: 'lawrence stixx',
        avatar: imgEllipse9,
      },
      date: 'nov 10, 2022',
    },
    {
      title: '3 balancing poses for winter',
      category: 'yoga',
      excerpt: 'I neglect my talents Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts...',
      image: imgRectangle16,
      author: {
        name: 'lawrence stixx',
        avatar: imgEllipse9,
      },
      date: 'nov 10, 2022',
    },
    {
      title: '3 balancing poses for winter',
      category: 'yoga',
      excerpt: 'I neglect my talents Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts...',
      image: imgRectangle15,
      author: {
        name: 'lawrence stixx',
        avatar: imgEllipse9,
      },
      date: 'nov 10, 2022',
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
            latest post & articles
          </h2>
        </div>

        {/* Blog Grid */}
        <div 
          ref={gridRef}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-8 lg:mb-12 ${gridVisible ? 'visible' : ''}`}
        >
          {blogs.map((blog, index) => (
            <div
              key={index}
              className={`scroll-scale ${gridVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              <BlogCard {...blog} />
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div 
          ref={buttonRef}
          className={`text-center scroll-fade-up ${buttonVisible ? 'visible' : ''}`}
        >
          <Button size="md" className="transition-all duration-300 hover:scale-105 hover:shadow-[0px_4px_12px_0px_rgba(255,111,89,0.4)]">
            read more
          </Button>
        </div>
      </div>
    </section>
  );
}
