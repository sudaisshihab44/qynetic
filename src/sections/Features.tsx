import { ChefHat, Utensils, Truck, Clock } from 'lucide-react';

const features = [
  {
    id: 1,
    title: 'Expert chefs',
    description: 'All of our chefs are experienced in Arabian style food to bring the best version.',
    icon: ChefHat,
  },
  {
    id: 2,
    title: 'Quality Food',
    description: 'Our restaurant prides itself on serving quality foods crafted with fresh ingredients, ensuring every bite is a delightful experience for our customers.',
    icon: Utensils,
  },
  {
    id: 3,
    title: 'Online Order',
    description: 'Enjoy the convenience of our restaurant\'s delectable offerings delivered straight to your doorstep with our seamless online delivery service.',
    icon: Truck,
  },
  {
    id: 4,
    title: '24/7 Service',
    description: 'Experience the convenience of quality dining on your schedule with our 24/7 commitment to serving you.',
    icon: Clock,
  },
];

const Features = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className="group p-8 bg-gray-50 rounded-2xl hover:bg-amber-50 transition-all duration-300 hover:-translate-y-2"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 bg-amber-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-amber-200 transition-colors">
                <feature.icon className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
