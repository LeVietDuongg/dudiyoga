import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { MembershipSection } from './components/sections/MembershipSection';
import { ClassesSection } from './components/sections/ClassesSection';
import { AboutSection } from './components/sections/AboutSection';
import { TeachersSection } from './components/sections/TeachersSection';
import { PricingSection } from './components/sections/PricingSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { BlogSection } from './components/sections/BlogSection';
import { NewsletterSection } from './components/sections/NewsletterSection';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <MembershipSection />
        <ClassesSection />
        <AboutSection />
        <TeachersSection />
        <PricingSection />
        <TestimonialsSection />
        <BlogSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}
