import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import saladKale from '@/assets/salad-kale-caesar.jpg';
import saladGuac from '@/assets/salad-guacamole-greens.jpg';
import saladBuffalo from '@/assets/salad-buffalo-chicken.jpg';

const categories = {
  salads: [
    {
      name: 'KALE CAESAR',
      description: 'Roasted chicken, tomatoes, parmesan crisps, shaved parmesan, shredded kale, chopped romaine, lime squeeze, caesar',
      image: saladKale,
      badge: null
    },
    {
      name: 'GUACAMOLE GREENS',
      description: 'Roasted chicken, avocado, tomatoes, pickled onions, shredded cabbage, tortilla chips, spring mix, chopped romaine, lime squeeze, lime cilantro jalapeño vinaigrette',
      image: saladGuac,
      badge: null
    },
    {
      name: 'BUFFALO CHICKEN',
      description: 'Blackened chicken, pickled onions, tomatoes, raw carrots, cilantro, blue cheese, garlic breadcrumbs, shredded kale, chopped romaine, meadowfork hot sauce, caesar',
      image: saladBuffalo,
      badge: 'ONLINE ONLY'
    }
  ],
  bowls: [
    {
      name: 'HARVEST BOWL',
      description: 'Warm quinoa, roasted sweet potatoes, roasted chicken, goat cheese, apples, almonds, shredded kale, balsamic vinaigrette',
      image: saladKale,
      badge: null
    },
    {
      name: 'TERIYAKI BOWL',
      description: 'Warm rice, teriyaki chicken, cucumbers, sesame seeds, scallions, cabbage, cilantro, lime squeeze',
      image: saladGuac,
      badge: 'NEW'
    },
    {
      name: 'PESTO BOWL',
      description: 'Warm rice, grilled chicken, cherry tomatoes, mozzarella, arugula, pesto, balsamic glaze',
      image: saladBuffalo,
      badge: null
    }
  ],
  sides: [
    {
      name: 'ROASTED VEGETABLES',
      description: 'Seasonal roasted vegetables with herbs and olive oil',
      image: saladKale,
      badge: null
    },
    {
      name: 'SWEET POTATO',
      description: 'Roasted sweet potato with cinnamon and honey',
      image: saladGuac,
      badge: null
    },
    {
      name: 'GARLIC BREAD',
      description: 'House-made garlic breadcrumbs with parmesan',
      image: saladBuffalo,
      badge: null
    }
  ]
};

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState<'salads' | 'bowls' | 'sides'>('salads');

  return (
    <section className="min-h-screen bg-background py-20">
      <div className="container mx-auto px-6">
        <div className="flex justify-center gap-12 mb-16">
          <button
            onClick={() => setActiveCategory('salads')}
            className={`text-4xl font-light tracking-tight transition-colors ${
              activeCategory === 'salads' ? 'text-foreground' : 'text-muted-foreground'
            }`}
          >
            Salads
          </button>
          <button
            onClick={() => setActiveCategory('bowls')}
            className={`text-4xl font-light tracking-tight transition-colors ${
              activeCategory === 'bowls' ? 'text-foreground' : 'text-muted-foreground'
            }`}
          >
            Warm Bowls
          </button>
          <button
            onClick={() => setActiveCategory('sides')}
            className={`text-4xl font-light tracking-tight transition-colors ${
              activeCategory === 'sides' ? 'text-foreground' : 'text-muted-foreground'
            }`}
          >
            Sides
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories[activeCategory].map((item, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative mb-6 rounded-3xl overflow-hidden bg-secondary aspect-square">
                {item.badge && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-hero-lime text-foreground px-4 py-1 rounded-full text-xs tracking-wide">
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
              <h3 className="text-xl font-light tracking-wide mb-3">
                {item.name}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {item.description}
              </p>
              <a href="#" className="inline-flex items-center gap-2 text-sm hover:gap-3 transition-all">
                Order now
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
