const mongoose = require("mongoose");
const Product = require("./models/Product");

const products = [
  {
    id: 1,
    name: "Apple MacBook Air M3",
    category: "Laptops",
    price: 89999,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600",
    description:
      "Experience powerful performance and a sleek, lightweight design with the Apple MacBook Air M3. Perfect for work, study and everyday creativity.",
  },
  {
    id: 2,
    name: "Sony Wireless Headphones",
    category: "Audio",
    price: 12499,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    description:
      "Enjoy your favourite music with comfortable wireless listening and rich sound quality.",
  },
  {
    id: 3,
    name: "Premium Smartphone",
    category: "Mobiles",
    price: 54999,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
    description:
      "A stylish smartphone designed for everyday communication, entertainment and photography.",
  },
  {
    id: 4,
    name: "Smart Watch",
    category: "Accessories",
    price: 8999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    description:
      "Keep track of your daily activities and stay connected with this modern smartwatch.",
  },
  {
    id: 5,
    name: "Dell XPS 13",
    category: "Laptops",
    price: 109999,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
    description:
      "A premium laptop with a modern design, excellent portability and performance for productivity.",
  },
  {
    id: 6,
    name: "iPhone 15",
    category: "Mobiles",
    price: 59999,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600",
    description:
      "Discover a premium smartphone experience with elegant design and impressive photography.",
  },
  {
    id: 7,
    name: "Samsung Galaxy S24",
    category: "Mobiles",
    price: 64999,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600",
    description:
      "A modern smartphone designed for entertainment, photography and everyday productivity.",
  },
  {
    id: 8,
    name: "JBL Bluetooth Speaker",
    category: "Audio",
    price: 9999,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
    description:
      "Bring your music anywhere with a portable Bluetooth speaker designed for enjoyable listening.",
  },
  {
    id: 9,
    name: "Sony WH-1000XM5",
    category: "Audio",
    price: 29999,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600",
    description:
      "Enjoy an immersive listening experience with premium wireless headphones designed for comfort.",
  },
  {
    id: 10,
    name: "Logitech MX Master 3S",
    category: "Accessories",
    price: 8999,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600",
    description:
      "A stylish wireless mouse designed to make everyday computer work more comfortable and productive.",
  },
  {
    id: 11,
    name: "iPad Air",
    category: "Accessories",
    price: 59999,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600",
    description:
      "A versatile tablet for entertainment, creativity, reading and everyday productivity.",
  },
  {
    id: 12,
    name: "AirPods Pro",
    category: "Audio",
    price: 24999,
    image: "https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=600",
    description:
      "Enjoy convenient wireless listening with a compact design made for music, calls and everyday use.",
  },
];

async function seedProducts() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/techcart");

    for (const product of products) {
      await Product.findOneAndUpdate({ id: product.id }, product, {
        upsert: true,
        new: true,
        runValidators: true,
      });
    }

    console.log("All 12 TechCart products saved successfully!");
  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedProducts();
