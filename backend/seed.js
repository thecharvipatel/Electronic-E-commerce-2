const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const Category = require('./models/Category');
const Product = require('./models/Product');
const User = require('./models/User');

// Load env from the same directory as this script
dotenv.config({ path: path.join(__dirname, '.env') });

if (!process.env.MONGODB_URI) {
    console.error('❌ MONGODB_URI is not defined in .env');
    process.exit(1);
}

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('✅ Connected to MongoDB for seeding...'))
    .catch(err => {
        console.error('❌ MongoDB Connection Error:', err);
        process.exit(1);
    });

const seedData = async () => {
    try {
        await Category.deleteMany();
        await Product.deleteMany();
        await User.deleteMany();

        console.log('🗑️  Cleared existing data');

        // Admin User
        await User.create({
            name: 'Admin User',
            email: 'admin@electro.com',
            password: 'admin123',
            isAdmin: true
        });

        const cat1 = await Category.create({ name: 'Laptops', description: 'High performance laptops' });
        const cat2 = await Category.create({ name: 'Components', description: 'PC parts and accessories' });
        const cat3 = await Category.create({ name: 'Gadgets', description: 'Modern smart devices' });
        const cat4 = await Category.create({ name: 'Phones', description: 'Latest smartphones' });

        const products = [
            {
                name: 'Gaming Pro Laptop',
                description: 'Intel i9, 32GB RAM, RTX 4080',
                price: 150000,
                category: cat1._id,
                image: 'assets/products/p1.webp',
                stock: 10
            },
            {
                name: 'Mechanical Keyboard',
                description: 'RGB Backlit, Brown Switches',
                price: 5000,
                category: cat2._id,
                image: 'assets/products/p2.webp',
                stock: 50
            },
            {
                name: 'Smart Watch X',
                description: 'OLED Display, Heart Rate Monitor',
                price: 12000,
                category: cat3._id,
                image: 'assets/products/p3.webp',
                stock: 25
            },
            {
                name: 'Samsung Galaxy A07',
                description: 'Reliable everyday phone with a large battery.',
                price: 9499,
                category: cat4._id,
                image: 'assets/products/p1.webp',
                stock: 100
            }
        ];

        await Product.insertMany(products);

        console.log('✨ Data Seeded Successfully!');
        process.exit();
    } catch (error) {
        console.error('❌ Error seeding data:', error);
        process.exit(1);
    }
};

seedData();
