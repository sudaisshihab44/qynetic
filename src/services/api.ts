import type { MenuItem, Branch, ContactMessage, NewsletterSubscriber } from '@/types';

// Mock Database using localStorage
const DB_KEYS = {
  menuItems: 'nahdi_menu_items',
  branches: 'nahdi_branches',
  contacts: 'nahdi_contacts',
  subscribers: 'nahdi_subscribers',
};

// Initialize default data
const initializeData = () => {
  // Menu Items
  if (!localStorage.getItem(DB_KEYS.menuItems)) {
    const defaultMenuItems: MenuItem[] = [
      {
        id: 1,
        name: 'Peri Peri Al Fahm',
        description: 'Spicy grilled chicken marinated in peri peri sauce',
        price: 349,
        category: 'al-fahm',
        image: '/images/menu/peri-peri-al-fahm.jpg',
        popular: true,
      },
      {
        id: 2,
        name: 'Classic Al Fahm',
        description: 'Traditional Arabian grilled chicken with special spices',
        price: 329,
        category: 'al-fahm',
        image: '/images/menu/al-fahm.jpg',
        popular: true,
      },
      {
        id: 3,
        name: 'Green Chilli Al Fahm',
        description: 'Grilled chicken with green chilli marinade',
        price: 359,
        category: 'al-fahm',
        image: '/images/menu/green-chilli-al-fahm.jpg',
      },
      {
        id: 4,
        name: 'Chicken Mandi',
        description: 'Traditional Yemeni rice dish with tender chicken',
        price: 299,
        category: 'mandi',
        image: '/images/menu/chicken-mandi.jpg',
        popular: true,
      },
      {
        id: 5,
        name: 'Mutton Mandi',
        description: 'Aromatic rice with slow-cooked mutton',
        price: 449,
        category: 'mandi',
        image: '/images/menu/mutton-mandi.jpg',
        popular: true,
      },
      {
        id: 6,
        name: 'Fish Mandi',
        description: 'Fresh fish served over fragrant mandi rice',
        price: 399,
        category: 'mandi',
        image: '/images/menu/fish-mandi.jpg',
      },
      {
        id: 7,
        name: 'Special Shawaya',
        description: 'Whole rotisserie chicken with Arabic spices',
        price: 379,
        category: 'shawaya',
        image: '/images/menu/shawaya.jpg',
        popular: true,
      },
      {
        id: 8,
        name: 'Turkish Al Fahm',
        description: 'Turkish-style grilled chicken with herbs',
        price: 369,
        category: 'al-fahm',
        image: '/images/menu/turkish-al-fahm.jpg',
      },
      {
        id: 9,
        name: 'Honey Chilli Al Fahm',
        description: 'Sweet and spicy grilled chicken',
        price: 379,
        category: 'al-fahm',
        image: '/images/menu/honey-chilli-al-fahm.jpg',
      },
      {
        id: 10,
        name: 'Nahdi Special Shake',
        description: 'Creamy milkshake with secret ingredients',
        price: 149,
        category: 'shakes',
        image: '/images/menu/special-shake.jpg',
        popular: true,
      },
      {
        id: 11,
        name: 'Mango Shake',
        description: 'Fresh mango milkshake',
        price: 129,
        category: 'shakes',
        image: '/images/menu/mango-shake.jpg',
      },
      {
        id: 12,
        name: 'Chocolate Shake',
        description: 'Rich chocolate milkshake',
        price: 139,
        category: 'shakes',
        image: '/images/menu/chocolate-shake.jpg',
      },
    ];
    localStorage.setItem(DB_KEYS.menuItems, JSON.stringify(defaultMenuItems));
  }

  // Branches
  if (!localStorage.getItem(DB_KEYS.branches)) {
    const defaultBranches: Branch[] = [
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
    localStorage.setItem(DB_KEYS.branches, JSON.stringify(defaultBranches));
  }

  // Initialize empty arrays for contacts and subscribers
  if (!localStorage.getItem(DB_KEYS.contacts)) {
    localStorage.setItem(DB_KEYS.contacts, JSON.stringify([]));
  }
  if (!localStorage.getItem(DB_KEYS.subscribers)) {
    localStorage.setItem(DB_KEYS.subscribers, JSON.stringify([]));
  }
};

// API Functions
export const api = {
  // Menu Items
  getMenuItems: (): MenuItem[] => {
    initializeData();
    return JSON.parse(localStorage.getItem(DB_KEYS.menuItems) || '[]');
  },

  getMenuItemsByCategory: (category: string): MenuItem[] => {
    const items = api.getMenuItems();
    return items.filter(item => item.category === category);
  },

  getPopularItems: (): MenuItem[] => {
    const items = api.getMenuItems();
    return items.filter(item => item.popular);
  },

  // Branches
  getBranches: (): Branch[] => {
    initializeData();
    return JSON.parse(localStorage.getItem(DB_KEYS.branches) || '[]');
  },

  getBranchesByState: (state: string): Branch[] => {
    const branches = api.getBranches();
    return branches.filter(branch => branch.state.toLowerCase() === state.toLowerCase());
  },

  // Contact Form
  submitContact: (data: Omit<ContactMessage, 'id' | 'createdAt'>): Promise<{ success: boolean; message: string }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const contacts: ContactMessage[] = JSON.parse(localStorage.getItem(DB_KEYS.contacts) || '[]');
        const newContact: ContactMessage = {
          ...data,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        };
        contacts.push(newContact);
        localStorage.setItem(DB_KEYS.contacts, JSON.stringify(contacts));
        resolve({ success: true, message: 'Message sent successfully!' });
      }, 500);
    });
  },

  // Newsletter
  subscribeNewsletter: (email: string): Promise<{ success: boolean; message: string }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const subscribers: NewsletterSubscriber[] = JSON.parse(localStorage.getItem(DB_KEYS.subscribers) || '[]');
        
        if (subscribers.some(sub => sub.email === email)) {
          resolve({ success: false, message: 'Email already subscribed!' });
          return;
        }

        const newSubscriber: NewsletterSubscriber = {
          id: Date.now().toString(),
          email,
          subscribedAt: new Date().toISOString(),
        };
        subscribers.push(newSubscriber);
        localStorage.setItem(DB_KEYS.subscribers, JSON.stringify(subscribers));
        resolve({ success: true, message: 'Subscribed successfully!' });
      }, 500);
    });
  },

  // Admin functions (for future use)
  getAllContacts: (): ContactMessage[] => {
    return JSON.parse(localStorage.getItem(DB_KEYS.contacts) || '[]');
  },

  getAllSubscribers: (): NewsletterSubscriber[] => {
    return JSON.parse(localStorage.getItem(DB_KEYS.subscribers) || '[]');
  },
};

export default api;
