import { PricingCard } from '../cards/PricingCard';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export function PricingSection() {
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation({ triggerOnce: true });
  const { elementRef: gridRef, isVisible: gridVisible } = useScrollAnimation({ triggerOnce: true, rootMargin: '0px 0px -100px 0px' });

  const pricingPlans = [
    {
      title: 'standard',
      price: 30,
      description: 'This pack contains all the basic things which makes your workfolow easier!',
      features: [
        'Try free for 7 days',
        'Unlimited articles and podcasts',
        'Unlimited access to yoga classes',
        'Discount on select trainings',
      ],
      highlighted: false,
    },
    {
      title: 'professional',
      price: 120,
      description: 'This pack contains all the basic things which makes your workfolow easier!',
      features: [
        'Try free for 7 days',
        'Unlimited articles and podcasts',
        'Unlimited access to yoga classes',
        'Discount on select trainings',
      ],
      highlighted: true,
    },
    {
      title: 'private',
      price: 250,
      description: 'This pack contains all the basic things which makes your workfolow easier!',
      features: [
        'Try free for 7 days',
        'Unlimited articles and podcasts',
        'Unlimited access to yoga classes',
        'Discount on select trainings',
      ],
      highlighted: false,
    },
  ];

  return (
    <section className="bg-[#f0f0f0] py-12 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div 
          ref={headerRef}
          className={`text-center mb-8 lg:mb-12 scroll-fade-down ${headerVisible ? 'visible' : ''}`}
        >
          <h2 className="capitalize font-['Poppins'] font-bold text-[32px] lg:text-[40px] text-black">
            pricing plan
          </h2>
        </div>

        {/* Pricing Grid */}
        <div 
          ref={gridRef}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 ${gridVisible ? 'visible' : ''}`}
        >
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`scroll-scale ${gridVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              <PricingCard
                title={plan.title}
                price={plan.price}
                description={plan.description}
                features={plan.features}
                highlighted={plan.highlighted}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
