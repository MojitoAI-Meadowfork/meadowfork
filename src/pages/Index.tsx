import Header from '@/components/Header';
import HeroCarousel from '@/components/HeroCarousel';
import MenuSection from '@/components/MenuSection';
import WorkSection from '@/components/WorkSection';
import LabSection from '@/components/LabSection';
import NewsletterSection from '@/components/NewsletterSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="w-full">
      <Header />
      <main className="pt-16">
        <HeroCarousel />
        <MenuSection />
        <WorkSection />
        <LabSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
