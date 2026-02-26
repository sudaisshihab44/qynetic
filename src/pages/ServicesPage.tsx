import { useEffect, useRef, useState } from 'react';
import { ChefHat, Utensils, Truck, Clock, Flame, Infinity } from 'lucide-react';

const mainServices = [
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

const specialFeatures = [
  {
    id: 1,
    title: 'Authentic Taste',
    description: 'The meat is slow cooked, which makes the meat extremely tender and delicious, and served over aromatic mandi rice.',
    icon: Flame,
  },
  {
    id: 2,
    title: 'Unlimited Rice',
    description: 'Order your mandi and we serve you unlimited rice without charging anything extra.',
    icon: Infinity,
  },
];

const ServicesPage = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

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

  return (
    <main className="pt-20">
      {/* Page Header */}
      <section className="relative py-20 bg-gray-900">
        <div className="absolute inset-0 opacity-30">
          <img
            src="/images/services-header.jpg"
            alt="Our Services"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-600/20 border border-amber-500/30 rounded-full mb-4">
              <span className="text-amber-400 text-sm font-medium">Services</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              What We Offer
            </h1>
            <p className="text-gray-300 text-lg">
              Experience the best of Arabian cuisine with our premium services designed 
              to make every dining experience memorable.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section ref={sectionRef} className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-amber-600">Services</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We take pride in offering exceptional services that make every visit to 
              Nahdi Mandi a delightful experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {mainServices.map((service, index) => (
              <div
                key={service.id}
                className={`flex gap-6 p-8 bg-gray-50 rounded-2xl hover:bg-amber-50 transition-all duration-300 hover:-translate-y-1 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <service.icon className="w-8 h-8 text-amber-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Special Features */}
          <div>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Special <span className="text-amber-600">Features</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                What makes Nahdi Mandi stand out from the rest.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {specialFeatures.map((feature, index) => (
                <div
                  key={feature.id}
                  className={`relative overflow-hidden rounded-2xl ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${(index + 4) * 100}ms` }}
                >
                  <div className="absolute inset-0">
                    <img
                      src={index === 0 ? '/images/authentic-taste.jpg' : '/images/unlimited-rice.jpg'}
                      alt={feature.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/30" />
                  </div>
                  <div className="relative p-10 min-h-[300px] flex flex-col justify-end">
                    <div className="w-14 h-14 bg-amber-600 rounded-xl flex items-center justify-center mb-4">
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-amber-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Experience Nahdi Mandi?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Visit any of our branches or order online to enjoy the authentic taste of 
            Arabian cuisine.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:+918589864864"
              className="px-8 py-4 bg-white text-amber-600 font-semibold rounded-full hover:bg-gray-100 transition-colors"
            >
              Call Now
            </a>
            <a
              href="/menu"
              className="px-8 py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white/10 transition-colors"
            >
              View Menu
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ServicesPage;
