import { CheckIcon } from '../icons/CheckIcon';
import { Button } from '../ui/Button';

interface PricingCardProps {
  title: string;
  price: number;
  period?: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export function PricingCard({
  title,
  price,
  period = 'per month',
  description,
  features,
  highlighted = false,
}: PricingCardProps) {
  return (
    <div
      className={`rounded-[20px] lg:rounded-[30px] p-6 lg:p-8 h-full flex flex-col transition-all duration-300 hover-lift ${
        highlighted ? 'bg-[#ff6f59] shadow-lg' : 'bg-white shadow-md hover:shadow-xl'
      }`}
    >
      {/* Header */}
      <h3
        className={`capitalize font-['Poppins'] font-medium text-[24px] lg:text-[30px] text-center mb-6 ${
          highlighted ? 'text-white' : 'text-black'
        }`}
      >
        {title}
      </h3>

      {/* Price */}
      <div className="text-center mb-6">
        <div className="flex items-end justify-center gap-2">
          <span
            className={`capitalize font-['Poppins'] font-bold text-[32px] lg:text-[40px] ${
              highlighted ? 'text-white' : 'text-[#ff6f59]'
            }`}
          >
            ${price}
          </span>
          <span
            className={`font-['Poppins'] lowercase text-[14px] lg:text-[16px] pb-2 ${
              highlighted ? 'text-white' : 'text-black'
            }`}
          >
            /{period}
          </span>
        </div>
      </div>

      {/* Description */}
      <p
        className={`font-['Poppins'] text-[14px] lg:text-[16px] leading-[1.485] text-center mb-8 ${
          highlighted ? 'text-white' : 'text-black'
        }`}
      >
        {description}
      </p>

      {/* Features */}
      <div className="space-y-3 lg:space-y-4 mb-8 flex-grow">
        {features.map((feature, index) => (
          <div key={index} className="flex items-start gap-3">
            <CheckIcon
              className="size-[18px] lg:size-[21px] flex-shrink-0 mt-0.5"
              color={highlighted ? 'white' : 'black'}
            />
            <span
              className={`font-['Poppins'] text-[14px] lg:text-[16px] leading-[1.485] ${
                highlighted ? 'text-white' : 'text-black'
              }`}
            >
              {feature}
            </span>
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <Button
        variant={highlighted ? 'white' : 'primary'}
        className="w-full"
        size="md"
      >
        buy now
      </Button>
    </div>
  );
}
