import dotenv from "dotenv";
import Product from "../models/Product.js";
import connectDB from "../config/db.js";

dotenv.config();

const products = [
  {
    productId: "PRD101",
    name: "Oreo Biscuit",
    price: 20,
    expiryDate: "2026-08-12",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=80",
    stock: 50,
  },
  {
    productId: "PRD102",
    name: "Organic Honey",
    price: 245,
    expiryDate: "2026-11-20",
    image: "https://images.unsplash.com/photo-1587049352851-8d4e89133924?auto=format&fit=crop&w=900&q=80",
    stock: 18,
  },
  {
    productId: "PRD103",
    name: "Arabica Coffee",
    price: 399,
    expiryDate: "2026-06-18",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=80",
    stock: 0,
  },
];

const seedProducts = async () => {
  await connectDB();
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log("Sample products seeded successfully");
  process.exit(0);
};

seedProducts().catch((error) => {
  console.error("Seeding failed:", error);
  process.exit(1);
});
