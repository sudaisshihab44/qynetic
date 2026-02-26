import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Phone, Mail, ExternalLink, Send, User, MessageSquare, Tag } from 'lucide-react';
import { api } from '@/services/api';
import type { Branch } from '@/types';
import { toast } from 'sonner';

const contactInfo = [
  {
    title: 'Booking',
    email: 'nahdimandhi@gmail.com',
    icon: Mail,
  },
  {
    title: 'General',
    email: 'nahdimandhi@gmail.com',
    icon: Mail,
  },
  {
    title: 'Technical',
    email: 'nahdimandhi@gmail.com',
    icon: Mail,
  },
];

const branches: Branch[] = [
  {
    id: 1,
    name: 'Perinthalmanna Branch',
    address: '2nd floor Tharayil tower, Near post office, Pattambi road, Perinthalmanna 679322',
    phone: ['+91 8589864864'],
    email: 'nahdimandhi@gmail.com',
    mapLink: 'https://g.co/kgs/xUkBKcM',
    state: 'Kerala',
    country: 'India',
  },
  {
    id: 2,
    name: 'Bengaluru Branch',
    address: '2J7M+RQV, Nehru Rd, Heerti Layout, Kammanahalli, Bengaluru, Karnataka 560084',
    phone: ['+91 95629 77775', '+91 95268 77775'],
    email: 'nahdimandhi@gmail.com',
    mapLink: 'https://g.co/kgs/xUkBKcM',
    state: 'Karnataka',
    country: 'India',
  },
  {
    id: 3,
    name: 'Coimbatore Branch',
    address: 'Mahalakshmi Nagar, 209/1, Palakkad - Coimbatore Rd, Pulakadu, Kuniyamuthur, Coimbatore, Tamil Nadu 641008',
    phone: ['+91 9656584000'],
    email: 'nahdikuzhimandi2022@gmail.com',
    mapLink: 'https://maps.app.goo.gl/FVBiFE6Ax6iikteeA',
    state: 'Tamil Nadu',
    country: 'India',
  },
  {
    id: 4,
    name: 'Club Shawaya Restaurant',
    address: 'Chirackal Building, Seaport - Airport Rd, Thrikkakara, Edappally, Kochi, Kerala 682021',
    phone: ['097443 00021'],
    email: 'nahdimandhi@gmail.com',
    mapLink: 'https://share.google/ZsJsUDkQJt4KOwoDB',
    state: 'Kerala',
    country: 'India',
  },
  {
    id: 5,
    name: 'Nahdi Mandi Kannur',
    address: 'Thazhe Chovva, Bypass Road, Elayavoor, Kerala 670018',
    phone: ['096057 77781'],
    email: 'nahdimandhi@gmail.com',
    mapLink: 'https://share.google/DlF38WO5yMgbcK1iF',
    state: 'Kerala',
    country: 'India',
  },
];

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await api.submitContact(formData);
      if (result.success) {
        toast.success(result.message);
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="pt-20">
      {/* Page Header */}
      <section className="relative py-20 bg-gray-900">
        <div className="absolute inset-0 opacity-30">
          <img
            src="/images/contact-header.jpg"
            alt="Contact Us"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-600/20 border border-amber-500/30 rounded-full mb-4">
              <span className="text-amber-400 text-sm font-medium">Contact Us</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Get in Touch
            </h1>
            <p className="text-gray-300 text-lg">
              Have a question or feedback? We'd love to hear from you. Reach out to us 
              and we'll get back to you as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Contact For Any Query
              </h2>
              <p className="text-gray-600 mb-8">
                Fill out the form below and we'll get back to you shortly.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <User className="w-4 h-4 text-amber-600" />
                      Your Name
                    </label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Mail className="w-4 h-4 text-amber-600" />
                      Your Email
                    </label>
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="h-12"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Tag className="w-4 h-4 text-amber-600" />
                    Subject
                  </label>
                  <Input
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="How can we help?"
                    className="h-12"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-amber-600" />
                    Message
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message..."
                    rows={6}
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-12 bg-amber-600 hover:bg-amber-700 text-white gap-2"
                >
                  {isSubmitting ? (
                    'Sending...'
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Contact Information
              </h2>

              <div className="space-y-6 mb-10">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                    <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                      <info.icon className="w-6 h-6 text-amber-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">{info.title}</div>
                      <a
                        href={`mailto:${info.email}`}
                        className="text-gray-900 font-medium hover:text-amber-600 transition-colors"
                      >
                        {info.email}
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Contact */}
              <div className="p-6 bg-amber-600 rounded-2xl text-white">
                <h3 className="text-xl font-bold mb-4">Need Immediate Assistance?</h3>
                <p className="text-white/90 mb-6">
                  Call us directly for reservations, orders, or any urgent queries.
                </p>
                <a
                  href="tel:+918589864864"
                  className="flex items-center gap-3 text-2xl font-bold hover:text-amber-200 transition-colors"
                >
                  <Phone className="w-6 h-6" />
                  +91 85898 64864
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Branches Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-amber-600">Branches</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Visit any of our branches across India for an authentic Arabian dining experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {branches.map((branch) => (
              <div
                key={branch.id}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{branch.name}</h3>
                    <p className="text-sm text-amber-600">{branch.state}</p>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {branch.address}
                </p>

                <div className="space-y-2 mb-4">
                  {branch.phone.map((phone, idx) => (
                    <a
                      key={idx}
                      href={`tel:${phone.replace(/\s/g, '')}`}
                      className="flex items-center gap-2 text-sm text-gray-700 hover:text-amber-600 transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      {phone}
                    </a>
                  ))}
                </div>

                <a
                  href={branch.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-medium text-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  Find us on Google
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default ContactPage;
