import mongoose from "mongoose";
import dotenv from "dotenv";
import Doctor from "./models/doctorSchema";

dotenv.config();

const seedDoctors = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "");

    await Doctor.deleteMany(); // optional: clear old data

    await Doctor.insertMany([
      {
        name: "Dr. Anjali Mehra",
        specialization: "Dermatologist",
        location: "Pune",
        experience: 8,
        rating: 4.5,
        fees: 700,
        available: true,
      },
      {
        name: "Dr. Ravi Kumar",
        specialization: "Cardiologist",
        location: "Delhi",
        experience: 12,
        rating: 4.8,
        fees: 1000,
        available: true,
      },
      {
        name: "Dr. Sneha Shah",
        specialization: "Dermatologist",
        location: "Pune",
        experience: 5,
        rating: 4.2,
        fees: 600,
        available: true,
      }
    ]);

    console.log("Doctor data seeded");
    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
};

seedDoctors();
