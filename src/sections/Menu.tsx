import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '@/services/api';
import type { MenuItem } from '@/types';

const categories = [
  { id: 'al-fahm', name: 'AL FAHM', image: '/images/categories/al-fahm.jpg' },
  { id: 'mandi', name: 'MANDI', image: '/images/categories/mandi.jpg' },
  { id: 'shakes', name: 'NAHDI SPECIAL SHAKES', image: '/images/categories/shakes.jpg' },
];

const Menu = () => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [activeCategory, setActiveCategory] = useState('al-fahm');
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const items = api.getMenuItems();
    setMenuItems(items);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const getItemsByCategory = (category: string) => {
    return menuItems.filter(item => item.category === category).slice(0, 4);
  };

  return (
    <section id="menu" ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 rounded-full mb-4">
            <span className="text-amber-700 text-sm font-semibold">Food Menu</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Most Popular <span className="text-amber-600">Items</span>
          </h2>
        </div>

        {/* Category Tabs */}
        <Tabs
          defaultValue="al-fahm"
          value={activeCategory}
          onValueChange={setActiveCategory}
          className="w-full"
        >
          {/* Category Cards */}
          <TabsList className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 bg-transparent h-auto">
            {categories.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="relative h-48 rounded-2xl overflow-hidden p-0 data-[state=active]:ring-4 data-[state=active]:ring-amber-500 transition-all"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white">{category.name}</h3>
                </div>
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Menu Items Grid */}
          {categories.map((category) => (
            <TabsContent key={category.id} value={category.id} className="mt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {getItemsByCategory(category.id).map((item, index) => (
                  <div
                    key={item.id}
                    className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      {item.popular && (
                        <div className="absolute top-3 right-3 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                          <Star className="w-3 h-3 fill-current" />
                          Popular
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors">
                        {item.name}
                      </h4>
                      <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                        {item.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-bold text-amber-600">
                          ₹{item.price}
                        </span>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white"
                        >
                          Order
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link to="/menu">
            <Button
              size="lg"
              className="bg-amber-600 hover:bg-amber-700 text-white gap-2 group"
            >
              View Full Menu
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Menu;
