import { Button } from '../ui/Button';

export function Header() {
  const navItems = [
    { name: 'home', active: true },
    { name: 'classes', active: false },
    { name: 'about', active: false },
    { name: 'membership', active: false },
    { name: 'contact', active: false },
  ];

  return (
    <header className="bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.35)] sticky top-0 z-50 animate-fade-in-down">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[80px] lg:h-[125px]">
          {/* Logo */}
          <div className="flex-shrink-0 transition-transform duration-300 hover:scale-105">
            <h1 className="capitalize font-['Poppins'] font-bold text-[#ff6f59] text-[24px] lg:text-[30px] cursor-pointer">
              DUDI YOGA
            </h1>
          </div>

          {/* Navigation - Hidden on mobile */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-12">
            {navItems.map((item, index) => (
              <a
                key={item.name}
                href={`#${item.name}`}
                className={`capitalize font-['Poppins'] text-[20px] xl:text-[25px] transition-all duration-300 relative group ${
                  item.active
                    ? 'font-bold text-[#ff6f59]'
                    : 'font-medium text-black hover:text-[#ff6f59]'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {item.name}
                {!item.active && (
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#ff6f59] transition-all duration-300 group-hover:w-full" />
                )}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="flex-shrink-0">
            <Button 
              size="sm" 
              className="text-[18px] lg:text-[25px] px-6 lg:px-8 transition-all duration-300 hover:scale-105 hover:shadow-[0px_4px_12px_0px_rgba(255,111,89,0.4)]"
            >
              sign in
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
