const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

dotenv.config();

const products = [
  {
    name: 'Apple Watch Ultra 2',
    image: 'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?q=80&w=1000&auto=format&fit=crop',
    description: 'The most rugged and capable Apple Watch. Designed for endurance, exploration, and adventure.',
    brand: 'Apple',
    category: 'Smart Watches',
    price: 799.99,
    countInStock: 5,
  },
  {
    name: 'Galaxy Watch 6 Pro',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop',
    description: 'Advanced sleep coaching, personalized heart rate zones, and a stunning AMOLED display.',
    brand: 'Samsung',
    category: 'Smart Watches',
    price: 349.99,
    countInStock: 12,
  },
  {
    name: 'Sony WF-1000XM5 Earbuds',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=1000&auto=format&fit=crop',
    description: 'The best noise cancelling earbuds on the market with crystal clear call quality.',
    brand: 'Sony',
    category: 'Earbuds',
    price: 299.99,
    countInStock: 20,
  },
  {
    name: 'AirPods Pro 2',
    image: 'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?q=80&w=1000&auto=format&fit=crop',
    description: 'Rebuilt from the sound up. Active Noise Cancellation and Transparency mode.',
    brand: 'Apple',
    category: 'Earbuds',
    price: 249.99,
    countInStock: 25,
  },
  {
    name: 'Bose QuietComfort Headphones',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=1000&auto=format&fit=crop',
    description: 'Iconic quiet. Comfort that lasts. Sound that sets you free.',
    brand: 'Bose',
    category: 'Headphones',
    price: 349.00,
    countInStock: 8,
  },
  {
    name: 'Logitech G733 Wireless',
    image: 'https://images.unsplash.com/photo-1612444530582-fc66183b16f7?q=80&w=1000&auto=format&fit=crop',
    description: 'Lightweight, wireless, and designed for comfort. DTS Headphone:X 2.0 surround sound.',
    brand: 'Logitech',
    category: 'Headphones',
    price: 129.99,
    countInStock: 15,
  }
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    const createdProducts = await Product.insertMany(products);

    const adminUser = {
      name: 'Admin User',
      email: 'admin@123',
      password: 'admin123',
      role: 'admin',
    };

    await User.create(adminUser);

    console.log('Data Seeded!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

seedData();
