import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import saladSpringMeadow from '@/assets/salad-spring-meadow.jpg';
import saladValleyVerde from '@/assets/salad-valley-verde.jpg';
import saladPrairieSpice from '@/assets/salad-prairie-spice.jpg';
import bowlAutumnGrain from '@/assets/bowl-autumn-grain.jpg';
import bowlSunriseRice from '@/assets/bowl-sunrise-rice.jpg';
import bowlGardenQuinoa from '@/assets/bowl-garden-quinoa.jpg';
import sideSeasonalRoots from '@/assets/side-seasonal-roots.jpg';
import sideHerbedGrains from '@/assets/side-herbed-grains.jpg';
import sideCrispyChips from '@/assets/side-crispy-chips.jpg';

const categories = {
  greens: [
    {
      name: 'SPRING MEADOW',
      description: 'Herb-crusted chicken, cherry tomatoes, aged cheddar crisps, mixed greens, arugula, lemon herb vinaigrette',
      image: saladSpringMeadow,
      badge: null
    },
    {
      name: 'VALLEY VERDE',
      description: 'Grilled chicken, fresh avocado, heirloom tomatoes, crispy tortilla strips, spring mix, butter lettuce, citrus lime dressing',
      image: saladValleyVerde,
      badge: null
    },
    {
      name: 'PRAIRIE SPICE',
      description: 'Cajun chicken, crispy onions, rainbow carrots, fresh herbs, feta crumbles, toasted seeds, mixed greens, creamy ranch',
      image: saladPrairieSpice,
      badge: 'ONLINE ONLY'
    }
  ],
  plates: [
    {
      name: 'AUTUMN GRAIN',
      description: 'Warm farro, roasted butternut squash, herb chicken, cranberries, pecans, baby spinach, maple balsamic',
      image: bowlAutumnGrain,
      badge: null
    },
    {
      name: 'SUNRISE RICE',
      description: 'Jasmine rice, citrus chicken, edamame, toasted sesame, green onions, crispy cabbage, ginger soy glaze',
      image: bowlSunriseRice,
      badge: 'NEW'
    },
    {
      name: 'GARDEN QUINOA',
      description: 'Tri-color quinoa, roasted vegetables, grilled chicken, fresh basil, pine nuts, sun-dried tomato vinaigrette',
      image: bowlGardenQuinoa,
      badge: null
    }
  ],
  extras: [
    {
      name: 'SEASONAL ROOTS',
      description: 'Daily selection of farm-fresh roasted root vegetables with herbs',
      image: sideSeasonalRoots,
      badge: null
    },
    {
      name: 'HERBED GRAINS',
      description: 'Warm ancient grains medley with fresh herbs and olive oil',
      image: sideHerbedGrains,
      badge: null
    },
    {
      name: 'CRISPY CHIPS',
      description: 'House-made vegetable chips with sea salt',
      image: sideCrispyChips,
      badge: null
    }
  ]
};

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState<'greens' | 'plates' | 'extras'>('greens');

  return (
    <section className="min-h-screen bg-background py-12 sm:py-16 md:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex justify-center gap-6 sm:gap-8 md:gap-12 mb-12 sm:mb-16 flex-wrap">
          <button
            onClick={() => setActiveCategory('greens')}
            className={`text-2xl sm:text-3xl md:text-4xl font-light tracking-tight transition-colors relative pb-2 ${
              activeCategory === 'greens' ? 'text-foreground' : 'text-muted-foreground'
            }`}
          >
            Greens
            {activeCategory === 'greens' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-foreground" />
            )}
          </button>
          <button
            onClick={() => setActiveCategory('plates')}
            className={`text-2xl sm:text-3xl md:text-4xl font-light tracking-tight transition-colors relative pb-2 ${
              activeCategory === 'plates' ? 'text-foreground' : 'text-muted-foreground'
            }`}
          >
            Grain Plates
            {activeCategory === 'plates' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-foreground" />
            )}
          </button>
          <button
            onClick={() => setActiveCategory('extras')}
            className={`text-2xl sm:text-3xl md:text-4xl font-light tracking-tight transition-colors relative pb-2 ${
              activeCategory === 'extras' ? 'text-foreground' : 'text-muted-foreground'
            }`}
          >
            Extras
            {activeCategory === 'extras' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-foreground" />
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {categories[activeCategory].map((item, index) => (
            <Link to="/order" key={index}>
              <div className="group cursor-pointer">
                <div className="relative mb-4 sm:mb-6 rounded-2xl sm:rounded-3xl overflow-hidden bg-secondary aspect-square">
                  {item.badge && (
                    <div className="absolute top-3 sm:top-4 left-3 sm:left-4 z-10">
                      <span className="bg-hero-lime text-foreground px-3 sm:px-4 py-1 rounded-full text-xs uppercase tracking-wide font-medium">
                        {item.badge}
                      </span>
                    </div>
                  )}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-lg sm:text-xl font-light tracking-wide mb-2 sm:mb-3 uppercase">
                  {item.name}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-3 sm:mb-4">
                  {item.description}
                </p>
                <span className="inline-flex items-center gap-2 text-sm hover:gap-3 transition-all">
                  Order now
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
