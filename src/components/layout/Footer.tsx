import { LocationIcon, PhoneIcon, EmailIcon } from '../icons/ContactIcons';

export function Footer() {
  const quickLinks = [
    { name: 'princing', highlight: true },
    { name: 'courses' },
    { name: 'fAQ' },
  ];

  const rightLinks = [
    { name: 'become instructor' },
    { name: 'contact us' },
    { name: 'privacy policy' },
  ];

  return (
    <footer className="bg-[#313131] py-12 lg:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* About Column */}
          <div className="space-y-6">
            <h3 className="capitalize font-['Poppins'] font-bold text-[28px] lg:text-[40px] text-white">
              yogify.
            </h3>
            <p className="capitalize font-['Poppins'] text-[16px] lg:text-[20px] text-white leading-[1.695]">
              Far far away, behind the word mountains, far from countries Vokalia and Consonantia, there live the blind texts. Separated they.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-6">
            <h3 className="capitalize font-['Poppins'] font-bold text-[28px] lg:text-[40px] text-white">
              quick links
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-3">
                {quickLinks.map((link) => (
                  <p
                    key={link.name}
                    className={`capitalize font-['Poppins'] font-medium text-[16px] lg:text-[20px] leading-[1.275] ${
                      link.highlight ? 'text-[#ff6f59]' : 'text-white'
                    }`}
                  >
                    {link.name}
                  </p>
                ))}
              </div>
              <div className="space-y-3">
                {rightLinks.map((link) => (
                  <p
                    key={link.name}
                    className="capitalize font-['Poppins'] font-medium text-[16px] lg:text-[20px] leading-[1.275] text-white"
                  >
                    {link.name}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Info Column */}
          <div className="space-y-6">
            <h3 className="capitalize font-['Poppins'] font-bold text-[28px] lg:text-[40px] text-white">
              contact info
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <LocationIcon />
                <p className="capitalize font-['Poppins'] font-medium text-[16px] lg:text-[20px] leading-[1.275] text-white">
                  King Street, 5th Avenue, New York
                </p>
              </div>
              <div className="flex items-center gap-4">
                <PhoneIcon />
                <p className="capitalize font-['Poppins'] font-medium text-[16px] lg:text-[20px] leading-[1.275] text-white">
                  08168106501
                </p>
              </div>
              <div className="flex items-center gap-4">
                <EmailIcon />
                <p className="font-['Poppins'] font-medium text-[16px] lg:text-[20px] leading-[1.275] text-white">
                  yogify@gmail.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
