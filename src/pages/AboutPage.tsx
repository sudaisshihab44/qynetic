import { useEffect, useRef, useState } from 'react';
import { Award, Users, Calendar, ChefHat, Utensils, Heart } from 'lucide-react';

const milestones = [
  { year: '2013', event: 'Nahdi Mandi founded in Kerala' },
  { year: '2016', event: 'Expanded to 3 locations' },
  { year: '2019', event: 'Opened first international branch' },
  { year: '2022', event: 'Launched online delivery service' },
  { year: '2024', event: '15+ branches across India & GCC' },
];

const values = [
  {
    icon: ChefHat,
    title: 'Authentic Recipes',
    description: 'Traditional Arabian recipes passed down through generations',
  },
  {
    icon: Utensils,
    title: 'Quality Ingredients',
    description: 'Only the freshest and finest ingredients in every dish',
  },
  {
    icon: Heart,
    title: 'Made with Love',
    description: 'Every dish is prepared with passion and care',
  },
];

const stats = [
  { icon: Calendar, value: '10+', label: 'Years of Excellence' },
  { icon: Users, value: '50K+', label: 'Happy Customers' },
  { icon: Award, value: '15+', label: 'Branches Worldwide' },
];

const AboutPage = () => {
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
            src="/images/about-header.jpg"
            alt="About Nahdi Mandi"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-600/20 border border-amber-500/30 rounded-full mb-4">
              <span className="text-amber-400 text-sm font-medium">About Us</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our Story
            </h1>
            <p className="text-gray-300 text-lg">
              Discover the journey of Nahdi Mandi, from a small restaurant in Kerala to a 
              renowned name in Arabian cuisine across India and the GCC.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section ref={sectionRef} className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
            {/* Image */}
            <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
              <div className="relative">
                <div className="rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="/images/about-story.jpg"
                    alt="Our Story"
                    className="w-full h-[500px] object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-amber-600 text-white p-8 rounded-2xl">
                  <div className="text-4xl font-bold">Since</div>
                  <div className="text-2xl">2013</div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                The Nahdi Mandi <span className="text-amber-600">Journey</span>
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Since its inception in 2013, Nahdi Mandi has swiftly risen to prominence as a 
                  leading Mandi Restaurant, specializing in Authentic Arabian cuisine in the 
                  vibrant state of Kerala, India.
                </p>
                <p>
                  Our remarkable journey is a testament to our unwavering determination, boundless 
                  passion, and distinctive culinary expertise that sets us apart from the rest.
                </p>
                <p>
                  What started as a small family restaurant has now grown into a beloved brand 
                  with multiple branches across India and the GCC countries. Our commitment to 
                  authenticity and quality has earned us the trust and loyalty of thousands of 
                  customers.
                </p>
                <p>
                  Indulge in the finest dining experience as Nahdi Mandi invites you to savor 
                  the essence of Arabian cuisine, where passion meets precision, and each dish 
                  is a masterpiece in itself.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-gray-50 rounded-xl">
                    <stat.icon className="w-8 h-8 text-amber-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-sm text-gray-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Our Values */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Our <span className="text-amber-600">Values</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                At Nahdi Mandi, we believe in serving more than just food. We serve experiences, 
                memories, and the rich heritage of Arabian cuisine.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="p-8 bg-gray-50 rounded-2xl text-center hover:bg-amber-50 transition-colors"
                >
                  <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-8 h-8 text-amber-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Our <span className="text-amber-600">Journey</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                From humble beginnings to becoming a household name in Arabian cuisine.
              </p>
            </div>
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-amber-200 hidden md:block" />
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div
                    key={index}
                    className={`flex flex-col md:flex-row items-center gap-8 ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    <div className="flex-1 text-center md:text-right">
                      <div className={`inline-block p-6 bg-white rounded-2xl shadow-lg ${index % 2 === 0 ? 'md:ml-auto' : 'md:mr-auto'}`}>
                        <div className="text-2xl font-bold text-amber-600 mb-2">{milestone.year}</div>
                        <div className="text-gray-700">{milestone.event}</div>
                      </div>
                    </div>
                    <div className="w-4 h-4 bg-amber-600 rounded-full border-4 border-white shadow-lg z-10 hidden md:block" />
                    <div className="flex-1" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
