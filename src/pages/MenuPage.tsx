import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Star, ShoppingCart } from 'lucide-react';
import { api } from '@/services/api';
import type { MenuItem } from '@/types';
import { toast } from 'sonner';

const categories = [
  { id: 'all', name: 'All Items' },
  { id: 'al-fahm', name: 'Al Fahm' },
  { id: 'mandi', name: 'Mandi' },
  { id: 'shawaya', name: 'Shawaya' },
  { id: 'shakes', name: 'Special Shakes' },
];

const MenuPage = () => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [cart, setCart] = useState<{ item: MenuItem; quantity: number }[]>([]);

  useEffect(() => {
    const items = api.getMenuItems();
    setMenuItems(items);
  }, []);

  const getFilteredItems = () => {
    if (activeCategory === 'all') {
      return menuItems;
    }
    return menuItems.filter(item => item.category === activeCategory);
  };

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(cartItem => cartItem.item.id === item.id);
      if (existing) {
        return prev.map(cartItem =>
          cartItem.item.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    toast.success(`${item.name} added to cart!`);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <main className="pt-20">
      {/* Page Header */}
      <section className="relative py-20 bg-gray-900">
        <div className="absolute inset-0 opacity-30">
          <img
            src="/images/menu-header.jpg"
            alt="Our Menu"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-600/20 border border-amber-500/30 rounded-full mb-4">
                <span className="text-amber-400 text-sm font-medium">Our Menu</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Delicious Dishes
              </h1>
              <p className="text-gray-300 text-lg">
                Explore our wide range of authentic Arabian dishes, crafted with love 
                and the finest ingredients.
              </p>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
              <ShoppingCart className="w-6 h-6 text-amber-400" />
              <span className="text-white font-semibold">{getTotalItems()} items</span>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Content */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          {/* Category Tabs */}
          <Tabs
            defaultValue="all"
            value={activeCategory}
            onValueChange={setActiveCategory}
            className="w-full"
          >
            <TabsList className="flex flex-wrap justify-center gap-2 mb-12 bg-transparent h-auto">
              {categories.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="px-6 py-3 rounded-full bg-white text-gray-700 data-[state=active]:bg-amber-600 data-[state=active]:text-white shadow-sm hover:shadow-md transition-all"
                >
                  {category.name}
                </TabsTrigger>
              ))}
            </TabsList>

            {/* Menu Grid */}
            <TabsContent value={activeCategory} className="mt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {getFilteredItems().map((item) => (
                  <div
                    key={item.id}
                    className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                  >
                    {/* Image */}
                    <div className="relative h-56 overflow-hidden">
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
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="text-lg font-bold text-gray-900 group-hover:text-amber-600 transition-colors">
                          {item.name}
                        </h4>
                      </div>
                      <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                        {item.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-amber-600">
                          ₹{item.price}
                        </span>
                        <Button
                          onClick={() => addToCart(item)}
                          size="sm"
                          className="bg-amber-600 hover:bg-amber-700 text-white gap-2"
                        >
                          <ShoppingCart className="w-4 h-4" />
                          Add
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Empty State */}
          {getFilteredItems().length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🍽️</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No items found</h3>
              <p className="text-gray-600">Please check back later for new additions.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default MenuPage;
