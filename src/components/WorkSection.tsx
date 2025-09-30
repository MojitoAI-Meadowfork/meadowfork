import vegetablesShelves from '@/assets/vegetables-shelves.jpg';

const WorkSection = () => {
  return (
    <section className="min-h-screen bg-secondary flex items-center py-12 sm:py-16 md:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          <div>
            <p className="text-xs sm:text-sm tracking-widest mb-4 sm:mb-6 uppercase">
              MEADOWFORK FOR WORK
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-8 sm:mb-12 leading-tight">
              All the ways we keep your workplace working
            </h2>
            
            <div className="space-y-6 sm:space-y-8">
              <div>
                <h3 className="text-lg sm:text-xl font-medium mb-2 underline decoration-1 underline-offset-4">
                  Catering
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                  For the little things and the big milestones alike, we're here to bring the plant party
                </p>
              </div>
              
              <div>
                <h3 className="text-lg sm:text-xl font-medium mb-2 underline decoration-1 underline-offset-4">
                  Outpost
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                  A daily batch delivery right to your office to keep your team firing on all cylinders.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg sm:text-xl font-medium mb-2 underline decoration-1 underline-offset-4">
                  Still WFH?
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                  Learn about our meadowfork credits program so your teams can fuel up with subsidized meals, wherever they are.
                </p>
              </div>
            </div>
          </div>
          
          <div className="rounded-2xl sm:rounded-3xl overflow-hidden mt-8 lg:mt-0">
            <img
              src={vegetablesShelves}
              alt="Fresh vegetables on shelves"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
