const connectDB = require("./db");
const Listing = require("./models/Listing");

const seedData = async () => {
  try {
    await connectDB();

    // Clear old data
    await Listing.deleteMany();

    // Insert new sample listings
    await Listing.insertMany([
      {
        name: "Fresh Tomatoes",
        category: "Vegetables",
        quantity: 50,
        expiryDate: new Date("2025-09-25"),
        location: { city: "Bangalore", coordinates: [12.97, 77.59] },
        createdAt: new Date(),
      },
      {
        name: "Milk Packets",
        category: "Dairy",
        quantity: 30,
        expiryDate: new Date("2025-09-22"),
        location: { city: "Tumkur", coordinates: [13.34, 77.1] },
        createdAt: new Date(),
      },
      {
        name: "Apples",
        category: "Fruits",
        quantity: 40,
        expiryDate: new Date("2025-09-26"),
        location: { city: "Mysore", coordinates: [12.3, 76.65] },
        createdAt: new Date(),
      },
      {
        name: "Cabbage",
        category: "Vegetables",
        quantity: 20,
        expiryDate: new Date("2025-09-24"),
        location: { city: "Bangalore", coordinates: [12.97, 77.59] },
        createdAt: new Date(),
      },
      {
        name: "Curd Packets",
        category: "Dairy",
        quantity: 10,
        expiryDate: new Date("2025-09-21"),
        location: { city: "Tumkur", coordinates: [13.34, 77.1] },
        createdAt: new Date(),
      },
    ]);

    console.log("🌱 Database seeded successfully!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding error:", err.message);
    process.exit(1);
  }
};

seedData();
