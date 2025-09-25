export interface MenuItem {
  id: string;
  name: string;
  price: number;
  calories: number;
  category: 'lunch' | 'desserts' | 'drinks';
  vendor: string;
  isVeg: boolean;
  spiceLevel?: 'Low' | 'Medium' | 'High';
  tags: string[];
  image: string;
  description: string;
  ingredients?: string[];
  allergens?: string[];
  rating: number;
  reviewCount: number;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  menuItemId: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Order {
  id: string;
  studentId: string;
  studentName: string;
  items: Array<{
    id: string;
    name: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  status: 'Queued' | 'Preparing' | 'Ready' | 'Completed';
  timestamp: string;
  eta: string;
  queueNumber: number;
}

// Mock Users
export const mockUsers = {
  students: [
    { id: 'S101', name: 'Asha Kumar', email: 'asha@student.com', type: 'student' as const, balance: 500 },
    { id: 'S102', name: 'Rohit Rao', email: 'rohit@student.com', type: 'student' as const, balance: 300 }
  ],
  vendors: [
    { id: 'V101', name: 'Lunch Vendor', email: 'lunch@canteen.com', type: 'vendor' as const, vendorCategory: 'lunch' as const },
    { id: 'V102', name: 'Dessert Vendor', email: 'dessert@canteen.com', type: 'vendor' as const, vendorCategory: 'desserts' as const },
    { id: 'V103', name: 'Drinks Vendor', email: 'drinks@canteen.com', type: 'vendor' as const, vendorCategory: 'drinks' as const }
  ]
};

// Exact Mock Menu as specified
export const mockMenuItems: MenuItem[] = [
  // LUNCH
  {
    id: 'L001',
    name: 'Biryani',
    price: 120,
    calories: 650,
    category: 'lunch',
    vendor: 'Lunch Vendor',
    isVeg: false,
    spiceLevel: 'Medium',
    tags: ['Non-Veg', 'Spicy', 'High-Cal'],
    image: '@/assets/biryani.jpg',
    description: 'Hyderabadi style biryani',
    ingredients: ['Basmati Rice', 'Chicken', 'Onions', 'Spices', 'Yogurt'],
    allergens: ['Dairy'],
    rating: 4.5,
    reviewCount: 128
  },
  {
    id: 'L002',
    name: 'Pizza (Veg)',
    price: 150,
    calories: 550,
    category: 'lunch',
    vendor: 'Lunch Vendor',
    isVeg: true,
    spiceLevel: 'Low',
    tags: ['Veg', 'Medium-Cal'],
    image: '@/assets/pizza.jpg',
    description: 'Cheese burst veg pizza',
    ingredients: ['Pizza Dough', 'Cheese', 'Tomatoes', 'Bell Peppers', 'Onions'],
    allergens: ['Gluten', 'Dairy'],
    rating: 4.2,
    reviewCount: 95
  },
  {
    id: 'L003',
    name: 'Shawarma',
    price: 110,
    calories: 480,
    category: 'lunch',
    vendor: 'Lunch Vendor',
    isVeg: false,
    spiceLevel: 'Medium',
    tags: ['Non-Veg', 'Medium-Cal'],
    image: '@/assets/shawarma.jpg',
    description: 'Middle Eastern style chicken shawarma',
    ingredients: ['Chicken', 'Pita Bread', 'Garlic Sauce', 'Vegetables'],
    allergens: ['Gluten'],
    rating: 4.3,
    reviewCount: 76
  },
  {
    id: 'L004',
    name: 'Tiffin (Mixed)',
    price: 90,
    calories: 420,
    category: 'lunch',
    vendor: 'Lunch Vendor',
    isVeg: true,
    spiceLevel: 'Low',
    tags: ['Veg', 'Low-Cal'],
    image: '@/assets/tiffin.jpg',
    description: 'Traditional mixed vegetable tiffin',
    ingredients: ['Rice', 'Dal', 'Mixed Vegetables', 'Roti'],
    rating: 4.0,
    reviewCount: 64
  },
  // DESSERTS
  {
    id: 'D001',
    name: 'Gulab Jamun',
    price: 40,
    calories: 220,
    category: 'desserts',
    vendor: 'Dessert Vendor',
    isVeg: true,
    tags: ['Dessert', 'High-Cal'],
    image: '@/assets/gulab.jpg',
    description: 'Traditional Indian sweet in sugar syrup',
    ingredients: ['Milk Solids', 'Sugar Syrup', 'Cardamom'],
    allergens: ['Dairy'],
    rating: 4.6,
    reviewCount: 142
  },
  {
    id: 'D002',
    name: 'Brownie',
    price: 60,
    calories: 300,
    category: 'desserts',
    vendor: 'Dessert Vendor',
    isVeg: true,
    tags: ['Dessert', 'High-Cal'],
    image: '@/assets/brownie.jpg',
    description: 'Rich chocolate fudge brownie',
    ingredients: ['Chocolate', 'Flour', 'Butter', 'Sugar', 'Eggs'],
    allergens: ['Gluten', 'Dairy', 'Eggs'],
    rating: 4.4,
    reviewCount: 89
  },
  {
    id: 'D003',
    name: 'Ice Cream Sundae',
    price: 70,
    calories: 280,
    category: 'desserts',
    vendor: 'Dessert Vendor',
    isVeg: true,
    tags: ['Dessert', 'Cold'],
    image: '@/assets/icecream.jpg',
    description: 'Vanilla ice cream with chocolate sauce',
    ingredients: ['Ice Cream', 'Chocolate Sauce', 'Nuts', 'Cherry'],
    allergens: ['Dairy', 'Nuts'],
    rating: 4.3,
    reviewCount: 67
  },
  // DRINKS & JUICES
  {
    id: 'DR001',
    name: 'Coffee',
    price: 30,
    calories: 5,
    category: 'drinks',
    vendor: 'Drinks Vendor',
    isVeg: true,
    tags: ['Drink', 'Hot'],
    image: '@/assets/coffee.jpg',
    description: 'Fresh brewed coffee',
    ingredients: ['Coffee Beans', 'Water'],
    rating: 4.1,
    reviewCount: 203
  },
  {
    id: 'DR002',
    name: 'Cold Coffee',
    price: 50,
    calories: 120,
    category: 'drinks',
    vendor: 'Drinks Vendor',
    isVeg: true,
    tags: ['Drink', 'Cold'],
    image: '@/assets/coldcoffee.jpg',
    description: 'Iced coffee with milk',
    ingredients: ['Coffee', 'Milk', 'Sugar', 'Ice'],
    allergens: ['Dairy'],
    rating: 4.4,
    reviewCount: 156
  },
  {
    id: 'DR003',
    name: 'Fresh Orange Juice',
    price: 60,
    calories: 90,
    category: 'drinks',
    vendor: 'Drinks Vendor',
    isVeg: true,
    tags: ['Drink', 'Healthy'],
    image: '@/assets/juice.jpg',
    description: 'Freshly squeezed orange juice',
    ingredients: ['Fresh Oranges'],
    rating: 4.2,
    reviewCount: 78
  },
  {
    id: 'DR004',
    name: 'Soda',
    price: 25,
    calories: 150,
    category: 'drinks',
    vendor: 'Drinks Vendor',
    isVeg: true,
    tags: ['Drink', 'Cold'],
    image: '@/assets/soda.jpg',
    description: 'Chilled carbonated soft drink',
    ingredients: ['Carbonated Water', 'Sugar', 'Flavoring'],
    rating: 3.8,
    reviewCount: 45
  }
];

// Combo Offers
export const mockCombos = [
  {
    id: 'C001',
    name: 'Biryani + Cold Coffee',
    items: ['L001', 'DR002'],
    originalPrice: 170,
    discountedPrice: 155,
    discount: 5
  },
  {
    id: 'C002',
    name: 'Pizza + Gulab Jamun',
    items: ['L002', 'D001'],
    originalPrice: 190,
    discountedPrice: 195,
    discount: 8
  }
];

// Sample Reviews
export const mockReviews: Review[] = [
  {
    id: 'R001',
    userId: 'S101',
    userName: 'Asha Kumar',
    menuItemId: 'L001',
    rating: 5,
    comment: 'Amazing biryani! Perfectly cooked and very flavorful.',
    date: '2024-01-15'
  },
  {
    id: 'R002',
    userId: 'S102',
    userName: 'Rohit Rao',
    menuItemId: 'L001',
    rating: 4,
    comment: 'Good taste but a bit too spicy for me.',
    date: '2024-01-14'
  },
  {
    id: 'R003',
    userId: 'S101',
    userName: 'Asha Kumar',
    menuItemId: 'D001',
    rating: 5,
    comment: 'Best gulab jamun in campus!',
    date: '2024-01-13'
  }
];

// Sample Orders
export const mockOrders: Order[] = [
  {
    id: '#101',
    studentId: 'S101',
    studentName: 'Asha Kumar',
    items: [
      { id: 'L001', name: 'Biryani', quantity: 1, price: 120 }
    ],
    total: 102, // With FIRST10 discount
    status: 'Ready',
    timestamp: '2024-01-15T12:30:00Z',
    eta: '15 mins',
    queueNumber: 1
  },
  {
    id: '#102',
    studentId: 'S102',
    studentName: 'Rohit Rao',
    items: [
      { id: 'L002', name: 'Pizza (Veg)', quantity: 1, price: 150 },
      { id: 'DR002', name: 'Cold Coffee', quantity: 1, price: 50 }
    ],
    total: 170, // With combo discount
    status: 'Preparing',
    timestamp: '2024-01-15T12:45:00Z',
    eta: '20 mins',
    queueNumber: 2
  }
];

// First 10 Orders Tracking
export let firstOrdersCount = 3; // Simulate that 3 orders have been placed

export const incrementFirstOrdersCount = () => {
  if (firstOrdersCount < 10) {
    firstOrdersCount++;
  }
};

export const getFirstOrderDiscount = () => {
  return firstOrdersCount < 10 ? 15 : 0; // 15% discount for first 10 orders
};