import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Facebook, Instagram, MapPin, ArrowRight } from 'lucide-react';
import { api } from '@/services/api';
import { toast } from 'sonner';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter your email');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await api.subscribeNewsletter(email);
      if (result.success) {
        toast.success(result.message);
        setEmail('');
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error('Failed to subscribe. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const companyLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Contact Us', path: '/contact' },
    { name: 'Services', path: '/services' },
    { name: 'Menu', path: '/menu' },
  ];

  const branches = [
    { name: 'Qatar', state: 'Qatar' },
    { name: 'Bahrain', state: 'Bahrain' },
    { name: 'UAE', state: 'UAE' },
    { name: 'Karnataka', state: 'Karnataka' },
    { name: 'Kerala', state: 'Kerala' },
    { name: 'Tamil Nadu', state: 'Tamil Nadu' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-block mb-6">
              <div className="text-3xl font-bold">
                Nahdi<span className="text-amber-500">Mandi</span>
              </div>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Experience the authentic taste of Arabian cuisine. Since 2013, 
              serving the finest Mandi and Al Fahm dishes.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/nahdikuzhimandhi"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/nahdi_mandi"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-amber-500 transition-colors flex items-center gap-2"
                  >
                    <ArrowRight className="w-4 h-4" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches */}
          <div>
            <h4 className="text-lg font-bold mb-6">Our Branches</h4>
            <ul className="space-y-3">
              {branches.map((branch) => (
                <li key={branch.name}>
                  <span className="text-gray-400 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-amber-500" />
                    {branch.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-6">Stay Updated</h4>
            <p className="text-gray-400 mb-4">
              Subscribe to our newsletter for the latest news, updates, and insights.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
              />
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-amber-600 hover:bg-amber-700 text-white whitespace-nowrap"
              >
                {isSubmitting ? '...' : 'Sign Up'}
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()}{' '}
              <Link to="/" className="text-amber-500 hover:text-amber-400">
                Nahdi Mandi
              </Link>
              , All Right Reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link to="/" className="text-gray-400 hover:text-amber-500 text-sm transition-colors">
                Home
              </Link>
              <Link to="/contact" className="text-gray-400 hover:text-amber-500 text-sm transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
