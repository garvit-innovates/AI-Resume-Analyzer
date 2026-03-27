const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const databaseUri = process.env.DB_URI || process.env.MONGO_URI;

    if (!databaseUri) {
      throw new Error("Missing DB_URI environment variable.");
    }

    await mongoose.connect(databaseUri);
    console.log("MongoDB Connected");
  } catch (error) {
    console.log("DB Error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
