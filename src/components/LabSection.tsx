import { ArrowRight } from 'lucide-react';
import kitchenPrep from '@/assets/kitchen-prep.jpg';

const LabSection = () => {
  return (
    <section className="min-h-screen bg-secondary flex items-center">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm tracking-widest mb-6 uppercase">
              IN THE LAB
            </p>
            <h2 className="text-6xl font-light tracking-tight mb-12 leading-tight">
              Step inside the meadowfork kitchen
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-12">
              Head over to TikTok for an exclusive tutorial—how to make our famed cashew dressing.
            </p>
            
            <a 
              href="#" 
              className="inline-flex items-center gap-3 text-base hover:gap-4 transition-all group"
            >
              <svg 
                className="w-6 h-6" 
                viewBox="0 0 24 24" 
                fill="currentColor"
              >
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
              </svg>
              <span className="tracking-wide">FOLLOW ALONG</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
          
          <div className="rounded-3xl overflow-hidden aspect-[4/3]">
            <img
              src={kitchenPrep}
              alt="Kitchen preparation"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LabSection;
