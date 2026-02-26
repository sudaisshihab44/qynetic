export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: 'al-fahm' | 'mandi' | 'shakes' | 'shawaya';
  image: string;
  popular?: boolean;
}

export interface Branch {
  id: number;
  name: string;
  address: string;
  phone: string[];
  email: string;
  mapLink: string;
  state: string;
  country: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  subscribedAt: string;
}

export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}
